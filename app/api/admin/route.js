import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";
function reply(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}
async function handle(req) {
  await connection();
  try {
    const token = req.headers
      .get("authorization")
      ?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return reply({ error: "Please sign in." }, 401);
    const db = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const {
      data: { user },
      error,
    } = await db.auth.getUser(token);
    if (error || !user) return reply({ error: "Please sign in again." }, 401);
    const { data: profile, error: err } = await db
      .from("users")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    if (err) throw err;
    if (profile?.role !== "admin")
      return reply({ error: "Admin access required." }, 403);
    if (
      req.method === "POST" &&
      req.headers.get("content-type")?.startsWith("multipart/form-data")
    ) {
      const file = (await req.formData()).get("image");
      if (!file || !file.size || file.size > 3000000)
        return reply({ error: "Select an image under 3 MB." }, 400);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const signature = Array.from(bytes.slice(0, 8)).join(",");
      const ext = signature.startsWith("255,216,255,")
        ? "jpeg"
        : signature === "137,80,78,71,13,10,26,10"
          ? "png"
          : signature.startsWith("82,73,70,70,") &&
              String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
            ? "webp"
            : null;
      if (!ext) return reply({ error: "Choose JPEG, PNG or WebP." }, 400);
      const bucket = "eventous-admin-posters";
      const info = await db.storage.getBucket(bucket);
      if (!info.data) {
        const { error } = await db.storage.createBucket(bucket, {
          public: true,
          fileSizeLimit: 3000000,
          allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
        });
        if (error) throw error;
      }
      const store = db.storage.from(bucket);
      const path = crypto.randomUUID() + "." + ext;
      const { error: up } = await store.upload(path, bytes, {
        contentType: "image/" + ext,
      });
      if (up) throw up;
      return reply({ url: store.getPublicUrl(path).data.publicUrl });
    }
    if (req.method === "POST") {
      const body = await req.json().catch(() => null);
      if (["edit", "create", "delete"].includes(body?.action)) {
        const { action } = body;
        const id = action === "create" ? null : Number(body.id);
        if (action !== "create" && (!Number.isSafeInteger(id) || id < 1))
          return reply({ error: "Invalid ID" }, 400);
        const fields = {};
        const invalid = () =>
          reply({ error: "Check all fields, date, price and capacity." }, 400);
        if (action !== "delete") {
          const d = body.fields || {};
          for (const [k, max] of Object.entries({
            title: 200,
            location: 200,
            venue: 200,
            description: 8000,
            event_time: 8,
            event_date: 10,
            image_url: 2048,
          })) {
            fields[k] = String(d[k] ?? "").trim();
            if (!fields[k] || fields[k].length > max) return invalid();
          }
          if (
            !/^https:\/\//i.test(fields.image_url) ||
            !URL.canParse(fields.image_url)
          )
            return reply({ error: "Use an HTTPS image URL." }, 400);
          fields.capacity = d.capacity === "" ? null : Number(d.capacity);
          fields.category_id = Number(d.category_id);
          fields.price = Number(d.price);
          if (
            (fields.capacity !== null &&
              (!Number.isInteger(fields.capacity) ||
                fields.capacity < 1 ||
                fields.capacity > 1000000)) ||
            !Number.isSafeInteger(fields.category_id) ||
            !/^\d{1,7}(\.\d{1,2})?$/.test(String(d.price))
          )
            return invalid();
          const stamp = Date.parse(
            fields.event_date + "T" + fields.event_time + "+05:00",
          );
          if (!Number.isFinite(stamp) || stamp <= Date.now())
            return reply(
              { error: "Select a future date and time in Pakistan." },
              400,
            );
        }
        const { error } = await db.rpc("eventous_manage_event", {
          actor_id: user.id,
          operation: action,
          record_id: id,
          fields,
        });
        if (error)
          return reply(
            {
              error:
                {
                  "Linked event":
                    "This event has linked requests, orders or bookings. Deletion blocked.",
                  "Capacity too low":
                    "Capacity is below pending and confirmed tickets.",
                  "Missing event": "Event no longer exists.",
                }[error.message] ||
                "Event could not be saved. Refresh and check your fields.",
            },
            409,
          );
        return reply({ ok: true });
      }
      if (!body?.id || typeof body.id !== "string")
        return reply({ error: "Invalid record." }, 400);
      if (["approve", "reject"].includes(body.action)) {
        const { data: pending, error: lookup } = await db
          .from("event_requests")
          .select("id,poster_path")
          .eq("id", body.id)
          .eq("status", "pending")
          .maybeSingle();
        if (lookup || !pending)
          return reply(
            { error: "Request no longer available. Refresh the dashboard." },
            409,
          );
        const privateStore = db.storage.from("eventous-pending-posters");
        let publicURL, published;
        if (body.action === "approve" && pending.poster_path) {
          const { data: blob, error: download } = await privateStore.download(
            pending.poster_path,
          );
          if (download || !blob)
            return reply(
              { error: "The poster is unavailable. No event was published." },
              409,
            );
          const bucket = "eventous-admin-posters";
          if (!(await db.storage.getBucket(bucket)).data)
            await db.storage.createBucket(bucket, {
              public: true,
              fileSizeLimit: 3000000,
              allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
            });
          const store = db.storage.from(bucket);
          const path = "approved/" + crypto.randomUUID() + ".webp";
          const up = await store.upload(path, await blob.arrayBuffer(), {
            contentType: "image/webp",
          });
          if (up.error) throw up.error;
          published = { store, path };
          publicURL = store.getPublicUrl(path).data.publicUrl;
        }
        const { error } = await db.rpc("review_event_request", {
          p_actor: user.id,
          p_id: body.id,
          p_approve: body.action === "approve",
          p_reason: String(body.reason || "").trim(),
          p_image:
            publicURL ||
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400",
        });
        if (error) {
          if (published && error.code)
            await published.store.remove([published.path]).catch(() => {});
          return reply(
            {
              error:
                "Review failed. Refresh and check the date, status and rejection reason.",
            },
            409,
          );
        }
        if (pending.poster_path)
          await privateStore.remove([pending.poster_path]).catch(() => {});
      } else if (["read", "resolved"].includes(body.action)) {
        const { error } = await db
          .from("contact_messages")
          .update({ status: body.action })
          .eq("id", body.id)
          .select("id")
          .single();
        if (error) throw error;
      } else return reply({ error: "Unknown action." }, 400);
      return reply({ ok: true });
    }
    const posterId = new URL(req.url).searchParams.get("poster");
    if (posterId) {
      const { data: r } = await db
        .from("event_requests")
        .select("poster_path")
        .eq("id", posterId)
        .eq("status", "pending")
        .maybeSingle();
      if (!r?.poster_path) return reply({ error: "Poster unavailable" }, 404);
      const signed = await db.storage
        .from("eventous-pending-posters")
        .createSignedUrl(r.poster_path, 600);
      if (signed.error) throw signed.error;
      return reply({ url: signed.data.signedUrl });
    }
    const sources = {
      Requests: [
        "event_requests",
        "id,status,title,organizer,email,phone,category_id,location,venue,event_date,event_time,price,capacity,description,reason,event_id,poster_path",
      ],
      Events: [
        "events",
        "id,title,event_date,event_time,location,venue,price,capacity,description,category_id,image_url",
      ],
      Bookings: [
        "bookings",
        "id,event_id,quantity,total_price,status,payment_status,customer_name,created_at",
      ],
      Payments: [
        "safepay_demo_orders",
        "booking_id,event_id,amount,qty,payment_status,created_at",
      ],
      Messages: [
        "contact_messages",
        "id,status,subject,name,email,message,created_at",
      ],
      Users: ["users", "full_name,email,role,created_at"],
      Activity: ["admin_activity_logs", "action,target,created_at"],
    };
    const rows = await Promise.all(
      Object.entries(sources).map(async ([label, [table, columns]]) => {
        let all = [];
        for (let from = 0; ; from += 500) {
          const { data, error } = await db
            .from(table)
            .select(columns)
            .order("created_at", { ascending: false })
            .order("id")
            .range(from, from + 499);
          if (error) throw error;
          all.push(...data);
          if (data.length < 500) break;
        }
        return [label, all];
      }),
    );
    const categories = await db
      .from("categories")
      .select("id,name")
      .order("name");
    if (categories.error) throw categories.error;
    return reply({ ...Object.fromEntries(rows), categories: categories.data });
  } catch (e) {
    console.error("Admin API", e.code || "server error");
    return reply(
      { error: "Cannot load admin data. Check server configuration and logs." },
      500,
    );
  }
}
export async function GET(request) {
  return handle(request);
}
export async function POST(request) {
  return handle(request);
}
