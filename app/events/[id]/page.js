
import EventDetailsClient from "./EventDetailsClient";

export const instant = false;

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  return <EventDetailsClient id={id} />;
}
