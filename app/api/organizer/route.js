import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
const fail = (error, status = 400) => Response.json({ error }, { status });
export async function POST(req) {
  if (
    req.headers.get("origin") &&
    new URL(req.url).origin !== req.headers.get("origin")
  )
    return fail("Please submit from Eventous.", 403);
  const length = Number(req.headers.get("content-length"));
  if (!length || length > 3200000)
    return fail("Choose a poster up to 3 MB.", 413);
  try {
    const form = await req.formData();
    const row = {};
    for (const [key, min, max] of [
      ["title", 3, 120],
      ["organizer", 2, 100],
      ["email", 5, 254],
      ["phone", 10, 20],
      ["location", 2, 70],
      ["venue", 2, 100],
      ["description", 10, 3000],
      ["event_date", 10, 10],
      ["event_time", 5, 5],
      ["price", 1, 10],
      ["capacity", 1, 7],
      ["category_id", 1, 16],
    ]) {
      const v = form.get(key);
      if (
        typeof v !== "string" ||
        v.trim().length < min ||
        v.trim().length > max
      )
        return fail("Check " + key.replaceAll("_", " ") + ".");
      row[key] = v.trim();
    }
    if (
      !/^\+?\d{10,15}$/.test(row.phone) ||
      !/^\S+@\S+\.\S+$/.test(row.email) ||
      !/^\d{1,7}(\.\d{1,2})?$/.test(row.price) ||
      +row.price <= 0 ||
      +row.price > 9999999 ||
      !/^\d+$/.test(row.capacity) ||
      +row.capacity < 1 ||
      +row.capacity > 1000000 ||
      !/^\d+$/.test(row.category_id)
    )
      return fail("Check the contact details, price and capacity.");
    if (
      !(
        Date.parse(row.event_date + "T" + row.event_time + "+05:00") >
        Date.now()
      )
    )
      return fail("Choose a future start time in Pakistan.");
    const file = form.get("poster");
    if (!file?.size || file.size > 3000000)
      return fail("Select a JPG, PNG or WebP file up to 3 MB.");
    const bytes = Buffer.from(await file.arrayBuffer());
    if (!(
      bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255])) ||
      bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")) ||
      (bytes.toString("ascii", 0, 4) === "RIFF" &&
        bytes.toString("ascii", 8, 12) === "WEBP")
    ))
      return fail("Use a JPG, PNG or WebP image.");
    let poster;
    try {
      poster = await sharp(bytes, { limitInputPixels: 25000000 })
        .rotate()
        .resize({
          width: 1800,
          height: 1800,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 85 })
        .toBuffer();
    } catch {
      return fail("Choose a readable image under 25 megapixels.");
    }
    if (poster.length > 3000000) return fail("Please choose a smaller poster.");
    const db = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const bucket = "eventous-pending-posters";
    let info = await db.storage.getBucket(bucket);
    if (!info.data) {
      await db.storage.createBucket(bucket, {
        public: false,
        fileSizeLimit: 3000000,
        allowedMimeTypes: ["image/webp"],
      });
      info = await db.storage.getBucket(bucket);
    }
    if (info.data?.public !== false) throw Error("Storage unavailable");
    const store = db.storage.from(bucket);
    row.id = crypto.randomUUID();
    row.poster_path = row.id + ".webp";
    const result = await store.upload(row.poster_path, poster, {
      contentType: "image/webp",
    });
    if (result.error) throw result.error;
    const { error } = await db.from("event_requests").insert(row);
    if (error) {
      await store.remove([row.poster_path]);
      throw error;
    }
    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Poster submission", err.code || err.name);
    return fail(
      "Could not save the event and poster. Please check the form and try again.",
      500,
    );
  }
}
