
import BookingClient from "./BookingClient";

export const instant = false;

export default async function BookingPage({ params }) {
  const { id } = await params;
  return <BookingClient id={id} />;
}
