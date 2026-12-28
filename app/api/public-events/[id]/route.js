import { createClient } from "@supabase/supabase-js";
const reply = (data, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
export async function GET(request, { params }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)))
    return reply(null, 404);
  try {
    const db = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const { data: e, error } = await db
      .from("events")
      .select(
        "id,title,description,venue,location,event_date,event_time,price,image_url,category_id",
      )
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    if (
      !e ||
      !(Date.parse(e.event_date + "T" + e.event_time + "+05:00") > Date.now())
    )
      return reply(null, 404);
    let category = "Other";
    if (e.category_id != null) {
      const result = await db
        .from("categories")
        .select("name")
        .eq("id", e.category_id)
        .maybeSingle();
      if (result.error) throw result.error;
      category = result.data?.name || category;
    }
    return reply({
      id: e.id,
      title: e.title,
      description: e.description,
      venue: e.venue,
      location: e.location,
      date: e.event_date,
      time: e.event_time,
      price: e.price,
      image: e.image_url,
      category,
    });
  } catch (error) {
    console.error("Event lookup failed", error.code || error.name);
    return reply({ error: "Unable to load event." }, 503);
  }
}
