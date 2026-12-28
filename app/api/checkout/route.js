import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/* ---------- Configuration ---------- */

const SAFEPAY_URL = "https://sandbox.api.getsafepay.com";

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !secret) {
    throw new Error("Supabase configuration is missing.");
  }

  return createClient(url, secret, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

function getSiteUrl() {
  return new URL(process.env.SITE_URL || "http://localhost:3000").origin;
}

function errorResponse(message, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/* ---------- Safepay API ---------- */

async function safepayRequest(path, method, body) {
  const secret = process.env.SAFEPAY_SECRET_KEY;

  if (!secret) {
    throw new Error("Safepay secret key is missing.");
  }

  const response = await fetch(`${SAFEPAY_URL}${path}`, {
    method,

    headers: {
      "Content-Type": "application/json",
      "X-SFPY-MERCHANT-SECRET": secret,
    },

    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),

    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.data) {
    console.error("Safepay API request failed:", response.status);

    throw new Error(`Safepay request failed (${response.status}).`);
  }

  return result.data;
}

/* ---------- Authentication ---------- */

async function getAuthenticatedUser(request, admin) {
  const authorization = request.headers.get("authorization") || "";

  if (!authorization.startsWith("Bearer ")) {
    return null;
  }

  const token = authorization.slice(7);

  const {
    data: { user },
    error,
  } = await admin.auth.getUser(token);

  if (error || !user) {
    return null;
  }

  return user;
}

/* ---------- Create payment tracker ---------- */

async function createPaymentTracker(paisa) {
  const publicKey = process.env.SAFEPAY_PUBLIC_KEY;

  if (!publicKey) {
    throw new Error("Safepay public key is missing.");
  }

  const result = await safepayRequest("/order/payments/v3/", "POST", {
    merchant_api_key: publicKey,
    intent: "CYBERSOURCE",
    mode: "payment",
    entry_mode: "raw",
    currency: "PKR",
    amount: paisa,
  });

  const tracker = result?.tracker ?? result;

  if (!tracker?.token) {
    throw new Error("Payment tracker was not created.");
  }

  return tracker;
}

/* ---------- Create checkout passport ---------- */

async function createPassport() {
  const result = await safepayRequest("/client/passport/v1/token", "POST", {});

  const token = typeof result === "string" ? result : result?.token;

  if (!token) {
    throw new Error("Checkout passport was not created.");
  }

  return token;
}

/* ---------- Start checkout ---------- */

export async function POST(request) {
  let stage = "Configuration";

  try {
    const admin = getAdminClient();

    stage = "Authentication";

    const user = await getAuthenticatedUser(request, admin);

    if (!user) {
      return errorResponse("Please log in to continue.", 401);
    }

    stage = "Booking validation";

    const body = await request.json().catch(() => null);
    if (
      !body ||
      !/^[1-9]\d*$/.test(String(body.eventId)) ||
      !Number.isInteger(body.quantity)
    )
      return errorResponse("Invalid booking request.");

    const eventId = Number(body.eventId);
    const quantity = Number(body.quantity);

    const name = typeof body.name === "string" ? body.name.trim() : "";

    const email = typeof body.email === "string" ? body.email.trim() : "";

    const phone =
      typeof body.phone === "string" ? body.phone.replace(/[\s()-]/g, "") : "";

    if (!Number.isSafeInteger(eventId) || eventId < 1) {
      return errorResponse("Invalid event.");
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return errorResponse("Please select between 1 and 10 tickets.");
    }

    if (name.length < 2 || name.length > 100) {
      return errorResponse("Please enter a valid full name.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return errorResponse("Please enter a valid email address.");
    }

    if (!/^\+?[0-9]{10,15}$/.test(phone)) {
      return errorResponse("Please enter a valid phone number.");
    }

    /* Retrieve actual event price */

    stage = "Event lookup";

    async function checkEvent() {
      const { data: event, error } = await admin
        .from("events")
        .select("id,title,price,event_date,event_time,location,venue,capacity")
        .eq("id", eventId)
        .maybeSingle();
      if (error) throw error;
      if (!event)
        return { failure: errorResponse("This event is unavailable.", 404) };
      const start = Date.parse(
        event.event_date + "T" + event.event_time + "+05:00",
      );
      if (!(start > Date.now()))
        return {
          failure: errorResponse("Booking has closed for this event.", 409),
        };
      const price = Number(event.price);
      const unit = Math.round(price * 100);
      const paisa = unit * quantity;
      if (!Number.isSafeInteger(paisa) || unit <= 0 || unit / 100 !== price)
        return {
          failure: errorResponse(
            "This ticket price is unavailable for Safepay checkout.",
            422,
          ),
        };
      const current = JSON.stringify([
        event.id,
        event.title,
        event.event_date,
        event.event_time,
        event.venue,
        event.location,
        price,
      ]);
      if (body.expectedEvent !== current)
        return {
          failure: errorResponse(
            "Event details changed. Review the latest booking summary before continuing.",
            409,
          ),
        };
      if (event.capacity != null) {
        let booked = 0;
        for (let offset = 0; ;) {
          const { data: rows, error: err } = await admin
            .from("bookings")
            .select("quantity,status")
            .eq("event_id", event.id)
            .order("id")
            .range(offset, offset + 499);
          if (err) throw err;
          if (!rows.length) break;
          for (const row of rows)
            if (row.status !== "cancelled") booked += Number(row.quantity);
          offset += rows.length;
        }
        if (booked + quantity > Number(event.capacity))
          return {
            failure: errorResponse(
              "Not enough tickets remain. Choose fewer tickets or another event.",
              409,
            ),
          };
      }
      return { event, paisa };
    }
    const quote = await checkEvent();
    if (quote.failure) return quote.failure;
    const { event, paisa } = quote;
    const total = paisa / 100;

    /* Create tracker */

    stage = "Payment tracker";

    const tracker = await createPaymentTracker(paisa);

    console.log("Safepay tracker created successfully.");

    /* Create passport */

    stage = "Checkout passport";

    const passport = await createPassport();

    console.log("Safepay passport created successfully.");

    stage = "Event recheck";
    const latest = await checkEvent();
    if (latest.failure) return latest.failure;
    /* Save pending checkout */

    stage = "Saving checkout order";

    const { data: order, error: orderError } = await admin
      .from("safepay_demo_orders")
      .insert({
        tracker: tracker.token,
        user_id: user.id,
        event_id: event.id,
        qty: quantity,
        amount: total,
        name,
        email,
        phone,
        payment_status: "pending",
      })
      .select("id")
      .single();

    if (orderError || !order) {
      console.error("Order creation failed:", orderError?.code);

      return errorResponse("Unable to save your checkout order.", 500);
    }

    console.log("Checkout order saved successfully.");

    /* Generate checkout URL */

    stage = "Generating checkout URL";

    const siteUrl = getSiteUrl();

    const checkoutUrl = new URL("/embedded/", SAFEPAY_URL);

    checkoutUrl.searchParams.set("environment", "sandbox");

    checkoutUrl.searchParams.set("tracker", tracker.token);

    checkoutUrl.searchParams.set("tbt", passport);

    checkoutUrl.searchParams.set("source", "hosted");

    checkoutUrl.searchParams.set("order_id", order.id);

    checkoutUrl.searchParams.set("redirect_url", `${siteUrl}/api/checkout`);

    checkoutUrl.searchParams.set(
      "cancel_url",
      `${siteUrl}/booking/${event.id}?payment=cancelled`,
    );

    console.log("Safepay checkout URL generated.");

    return NextResponse.json(
      {
        checkoutUrl: checkoutUrl.toString(),
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("Checkout failed at:", stage, error?.name);

    return errorResponse(`${stage} failed. Please try again.`, 500);
  }
}

/* ---------- Verify payment ---------- */

async function verifyPayment(trackerToken, returnedOrderId) {
  const admin = getAdminClient();
  const siteUrl = getSiteUrl();

  const failureUrl = new URL("/booking?payment=failed", siteUrl);

  if (!trackerToken || !/^track_[a-zA-Z0-9_-]{8,150}$/.test(trackerToken)) {
    console.error("Invalid payment tracker.");

    return NextResponse.redirect(failureUrl, 303);
  }

  /* Find matching order in Supabase */

  const { data: order, error: orderError } = await admin
    .from("safepay_demo_orders")
    .select("id, event_id, amount, payment_status, booking_id")
    .eq("tracker", trackerToken)
    .maybeSingle();

  if (orderError || !order) {
    console.error("Order lookup failed:", orderError?.code);

    return NextResponse.redirect(failureUrl, 303);
  }

  if (returnedOrderId && returnedOrderId !== String(order.id)) {
    console.error("Order ID mismatch.");

    return NextResponse.redirect(failureUrl, 303);
  }

  const successUrl = new URL(
    `/booking/${order.event_id}?order=${order.id}`,
    siteUrl,
  );

  const reviewUrl = new URL(
    `/booking/${order.event_id}?payment=review`,
    siteUrl,
  );

  /* Prevent duplicate payments */

  if (order.payment_status === "sandbox_paid" && order.booking_id) {
    console.log("Payment already verified.");

    return NextResponse.redirect(successUrl, 303);
  }

  /* Get actual payment information */

  let payment;

  try {
    payment = await safepayRequest(
      `/reporter/api/v1/payments/${encodeURIComponent(trackerToken)}`,
      "GET",
    );
  } catch (error) {
    console.error("Payment reporter request failed:", error?.name);

    return NextResponse.redirect(reviewUrl, 303);
  }

  /* Support both Safepay response formats */

  const tracker = payment?.tracker ?? payment;

  if (!tracker?.token || !tracker?.state) {
    console.error("Unexpected Safepay response structure.");

    console.log("Response fields:", Object.keys(payment || {}));

    return NextResponse.redirect(reviewUrl, 303);
  }

  console.log("Payment state:", tracker.state);

  /* Verify payment completion */

  if (tracker.state !== "TRACKER_ENDED") {
    console.error("Payment has not completed:", tracker.state);

    return NextResponse.redirect(reviewUrl, 303);
  }

  /* Read merchant key from either supported format */

  const merchantKey =
    typeof tracker.client === "string"
      ? tracker.client
      : tracker.client?.api_key;

  /* Verify payment identity */

  if (
    tracker.token !== trackerToken ||
    !merchantKey ||
    merchantKey !== process.env.SAFEPAY_PUBLIC_KEY ||
    tracker.environment !== "sandbox" ||
    tracker.mode !== "payment"
  ) {
    console.error("Payment identity verification failed.");

    console.log({
      trackerMatches: tracker.token === trackerToken,

      merchantMatches: merchantKey === process.env.SAFEPAY_PUBLIC_KEY,

      sandboxMatches: tracker.environment === "sandbox",

      paymentModeMatches: tracker.mode === "payment",
    });

    return NextResponse.redirect(reviewUrl, 303);
  }

  /* Verify payment amount */

  const paymentAmount = tracker.purchase_totals?.base_amount;

  const expectedAmount = Math.round(Number(order.amount) * 100);

  console.log("Expected amount:", expectedAmount);
  console.log("Received amount:", paymentAmount?.amount);
  console.log("Currency:", paymentAmount?.currency);

  if (
    !paymentAmount ||
    paymentAmount.currency !== "PKR" ||
    Number(paymentAmount.amount) !== expectedAmount
  ) {
    console.error("Payment amount verification failed.");

    return NextResponse.redirect(reviewUrl, 303);
  }

  console.log("Safepay payment verified successfully.");

  /* Create booking and payment record */

  const { data: orderId, error: paymentError } = await admin.rpc(
    "finish_safepay_demo",
    {
      p_tracker: trackerToken,
    },
  );

  if (paymentError || orderId !== order.id) {
    console.error("Database payment error:", paymentError?.code);

    return NextResponse.redirect(reviewUrl, 303);
  }

  console.log("Booking saved successfully.");
  console.log("Payment status updated successfully.");

  return NextResponse.redirect(successUrl, 303);
}

/* ---------- Retrieve verified receipt ---------- */

async function getReceipt(request, orderId) {
  const admin = getAdminClient();

  const user = await getAuthenticatedUser(request, admin);

  if (!user) {
    return errorResponse("Please log in to view your receipt.", 401);
  }

  const { data: order, error } = await admin
    .from("safepay_demo_orders")
    .select("booking_id, event_id, qty, amount, payment_status, paid_at")
    .eq("id", orderId)
    .eq("user_id", user.id)
    .eq("payment_status", "sandbox_paid")
    .maybeSingle();

  if (error || !order?.booking_id) {
    return errorResponse("Verified booking not found.", 404);
  }

  const { data: booking, error: bookingError } = await admin
    .from("bookings")
    .select("status,customer_name")
    .eq("id", order.booking_id)
    .eq("user_id", user.id)
    .eq("event_id", order.event_id)
    .maybeSingle();
  if (bookingError || !booking)
    return errorResponse(
      "Unable to verify your booking. Please contact support before paying again.",
      409,
    );
  const { data: event } = await admin
    .from("events")
    .select("title,event_date,event_time,venue,location,image_url")
    .eq("id", order.event_id)
    .maybeSingle();
  return NextResponse.json(
    {
      customerName: booking.customer_name,
      eventTitle: event?.title,
      image: event?.image_url,
      date: event?.event_date,
      time: event?.event_time,
      venue: event?.venue,
      location: event?.location,
      bookingStatus: booking.status,
      bookingId: order.booking_id,
      eventId: order.event_id,
      quantity: order.qty,
      total: order.amount,
      paymentStatus: order.payment_status,
      paidAt: order.paid_at,
      paymentMethod: "Safepay Sandbox",
    },
    {
      headers: {
        "Cache-Control": "private, no-store",
      },
    },
  );
}

/* ---------- Handle payment return ---------- */

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const orderId = searchParams.get("order");
    const tracker = searchParams.get("tracker");
    const returnedOrderId = searchParams.get("order_id");

    if (tracker) {
      return await verifyPayment(tracker, returnedOrderId);
    }

    if (orderId) {
      return await getReceipt(request, orderId);
    }

    return errorResponse("Invalid payment request.", 400);
  } catch (error) {
    console.error("Payment verification error:", error?.name);

    return errorResponse("Payment verification is currently unavailable.", 500);
  }
}
