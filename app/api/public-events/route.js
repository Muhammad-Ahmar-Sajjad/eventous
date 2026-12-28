import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";

export async function GET() {
  await connection();
  const headers = { "Cache-Control": "no-store" };
  try {
    const db = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const now = Date.now();
    const today = new Date(now + 5 * 3600000).toISOString().slice(0, 10);
    const [events, categories] = await Promise.all([
      db
        .from("events")
        .select(
          "id,title,description,event_date,event_time,location,price,image_url,category_id",
        )
        .gte("event_date", today)
        .order("event_date")
        .order("event_time")
        .order("id"),
      db.from("categories").select("id,name"),
    ]);
    if (events.error || categories.error)
      throw events.error || categories.error;
    const names = new Map(categories.data.map((c) => [c.id, c.name]));
    const results = events.data
      .filter(
        (e) => Date.parse(e.event_date + "T" + e.event_time + "+05:00") > now,
      )
      .map((e) => ({
        id: e.id,
        title: e.title,
        description: e.description?.slice(0, 240) || "",
        date: e.event_date,
        time: e.event_time,
        location: e.location || "",
        price: e.price,
        category: names.get(e.category_id) || "Other",
        image: e.image_url,
      }));
    return Response.json(results, { headers });
  } catch (error) {
    console.error("Public event lookup failed", error.code || error.message);
    return Response.json(
      { error: "Unable to load events." },
      { status: 503, headers },
    );
  }
}
