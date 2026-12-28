import { Suspense } from "react";
import { notFound } from "next/navigation";
import EventDetailsClient from "./EventDetailsClient";

export const metadata = {
  title: "Event Details | Eventous",
  description:
    "Explore event information, schedules, venues and ticket prices on Eventous.",
};

async function EventContent({ params }) {
  const { id } = await params;

  // Allow any valid positive numeric event ID.
  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  return <EventDetailsClient id={id} />;
}

export default function EventDetailsPage({ params }) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          style={{
            minHeight: "70vh",
            display: "grid",
            placeItems: "center",
            background: "var(--bg)",
            color: "var(--text)",
            fontSize: "1rem",
            fontWeight: 600,
          }}
        >
          Loading event details...
        </div>
      }
    >
      <EventContent params={params} />
    </Suspense>
  );
}