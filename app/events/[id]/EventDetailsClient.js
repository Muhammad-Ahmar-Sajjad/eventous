"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

/* ---------- Page styles ---------- */

const pageStyles = `

.ed-root {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.ed-main {
  min-height: 65vh;
  padding: 36px 0 80px;
}

.ed-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ---------- Back navigation ---------- */

.ed-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  color: var(--muted);
  font-size: .92rem;
  font-weight: 700;
  transition: color .2s ease;
}

.ed-back:hover {
  color: var(--text);
}

/* ---------- Event banner ---------- */

.ed-banner {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  min-height: 410px;
  overflow: hidden;
  border-radius: 26px;
  background: #172033;
  color: #ffffff;
  box-shadow: 0 16px 40px rgba(15,23,42,.16);
}

.ed-banner-image {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.ed-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    180deg,
    rgba(7,15,32,.22) 0%,
    rgba(7,15,32,.48) 42%,
    rgba(7,15,32,.94) 100%
  );
}

.ed-banner-content {
  width: 100%;
  padding: 40px;
}

.ed-category {
  display: inline-flex;
  align-items: center;
  padding: 7px 15px;
  border: 1px solid rgba(255,255,255,.28);
  border-radius: 999px;
  background: rgba(255,255,255,.15);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: #ffffff;
  font-size: .79rem;
  font-weight: 700;
  letter-spacing: .04em;
}

.ed-banner h1 {
  max-width: 850px;
  margin: 16px 0;
  color: #ffffff;
  font-size: clamp(2rem, 5vw, 3.6rem);
  font-weight: 800;
  line-height: 1.13;
  letter-spacing: -.045em;
}

.ed-banner-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
}

.ed-banner-meta span {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: rgba(255,255,255,.92);
  font-size: .97rem;
  font-weight: 500;
}

.ed-banner-meta svg {
  color: #ffc258;
  flex-shrink: 0;
}

/* ---------- Content layout ---------- */

.ed-grid {
  display: grid;
  grid-template-columns:
    minmax(0, 1.65fr)
    minmax(320px, 1fr);
  align-items: start;
  gap: 24px;
  margin-top: 28px;
}

.ed-content {
  display: grid;
  gap: 22px;
  min-width: 0;
}

/* ---------- Glass panels ---------- */

.ed-panel {
  min-width: 0;
  padding: 30px;
  border: 1px solid var(--glass-border);
  border-radius: 22px;
  background: var(--glass-bg);
  backdrop-filter: blur(20px) saturate(160%);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  color: var(--text);
  box-shadow:
    inset 0 1px 0 var(--glass-hi),
    inset 0 0 0 1px var(--glass-ring),
    0 14px 34px -18px var(--glass-shadow);
}

.ed-panel h2 {
  margin: 0 0 16px;
  color: var(--text);
  font-size: 1.38rem;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -.035em;
}

.ed-panel p {
  margin: 0;
  color: var(--muted);
  font-size: .98rem;
  font-weight: 400;
  line-height: 1.85;
}

.ed-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: var(--link);
  font-size: .74rem;
  font-weight: 800;
  letter-spacing: .12em;
  text-transform: uppercase;
}

/* ---------- Event highlights ---------- */

.ed-highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ed-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 15px;
  border: 1px solid var(--rule);
  border-radius: 14px;
  background: rgba(255,255,255,.24);
  color: var(--text);
  font-size: .91rem;
  font-weight: 600;
  line-height: 1.6;
}

.ed-check {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: rgba(22,163,74,.12);
  color: #15803d;
}

/* ---------- Venue ---------- */

.ed-venue {
  display: flex;
  align-items: center;
  gap: 16px;
}

.ed-venue-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 15px;
  background: rgba(245,165,36,.15);
  color: #a56808;
}

.ed-venue strong {
  display: block;
  margin-bottom: 5px;
  color: var(--text);
  font-size: 1rem;
  font-weight: 800;
}

.ed-venue p {
  font-size: .92rem;
  line-height: 1.6;
}

.ed-map-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 20px;
  color: var(--link);
  font-size: .91rem;
  font-weight: 700;
}

.ed-map-link:hover {
  text-decoration: underline;
}

/* ---------- Booking panel ---------- */

.ed-booking {
  position: sticky;
  top: 96px;
}

.ed-booking h2 {
  margin-bottom: 24px;
}

.ed-info-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.ed-info-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: rgba(23,32,51,.08);
  color: #172033;
}

.ed-info-row small {
  display: block;
  margin-bottom: 4px;
  color: var(--muted);
  font-size: .8rem;
  font-weight: 500;
}

.ed-info-row strong {
  display: block;
  color: var(--text);
  font-size: .94rem;
  font-weight: 700;
  line-height: 1.55;
}

/* ---------- Countdown ---------- */

.ed-timer-section {
  margin: 25px 0;
  padding-top: 22px;
  border-top: 1px solid var(--rule);
}

.ed-timer-heading {
  display: block;
  margin-bottom: 14px;
  color: var(--muted);
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.ed-countdown {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.ed-countdown > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 14px 3px;
  border: 1px solid var(--rule);
  border-radius: 13px;
  background: rgba(23,32,51,.055);
}

.ed-countdown strong {
  color: var(--text);
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.035em;
  font-variant-numeric: tabular-nums;
}

.ed-countdown span {
  margin-top: 6px;
  color: var(--muted);
  font-size: .64rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .04em;
}

/* ---------- Ticket price ---------- */

.ed-price {
  margin: 24px 0;
  padding-top: 22px;
  border-top: 1px dashed var(--rule);
}

.ed-price small {
  display: block;
  margin-bottom: 6px;
  color: var(--muted);
  font-size: .85rem;
  font-weight: 500;
}

.ed-price strong {
  display: block;
  color: var(--text);
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.045em;
}

.ed-price span {
  display: block;
  margin-top: 5px;
  color: var(--muted);
  font-size: .8rem;
}

/* ---------- Buttons ---------- */

.ed-book-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 54px;
  padding: 14px 20px;
  border: 0;
  border-radius: 14px;
  background: #172033;
  color: #ffffff;
  font-family: inherit;
  font-size: .98rem;
  font-weight: 800;
  text-decoration: none;
  transition:
    background .2s ease,
    color .2s ease,
    transform .2s ease;
}

.ed-book-button:hover {
  transform: translateY(-2px);
  background: #f5a524;
  color: #172033;
}

.ed-book-button:disabled {
  opacity: .55;
  cursor: not-allowed;
  transform: none;
}

.ed-booking .ed-payment-note {
  margin-top: 14px;
  color: var(--muted);
  font-size: .78rem;
  line-height: 1.65;
  text-align: center;
}

.ed-status {
  padding: 14px;
  border: 1px solid var(--rule);
  border-radius: 12px;
  color: var(--muted);
  text-align: center;
  font-size: .9rem;
  font-weight: 600;
}

/* ---------- Event not found ---------- */

.ed-not-found {
  max-width: 550px;
  margin: 80px auto;
  text-align: center;
}

.ed-not-found h1 {
  margin-bottom: 15px;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  letter-spacing: -.04em;
}

.ed-not-found p {
  margin-bottom: 25px;
}

/* ---------- Dark mode ---------- */

html[data-theme="dark"] .ed-eyebrow,
html[data-theme="dark"] .ed-back:hover,
html[data-theme="dark"] .ed-map-link {
  color: #ffc258;
}

html[data-theme="dark"] .ed-highlights li {
  background: rgba(255,255,255,.04);
}

html[data-theme="dark"] .ed-check {
  background: rgba(34,197,94,.15);
  color: #4ade80;
}

html[data-theme="dark"] .ed-info-icon,
html[data-theme="dark"] .ed-venue-icon {
  background: rgba(245,165,36,.12);
  color: #f5a524;
}

html[data-theme="dark"] .ed-countdown > div {
  background: rgba(255,255,255,.06);
}

html[data-theme="dark"] .ed-countdown strong {
  color: #ffc258;
}

html[data-theme="dark"] .ed-book-button {
  background: #f5a524;
  color: #172033;
}

html[data-theme="dark"] .ed-book-button:hover {
  background: #ffbc48;
}

/* ---------- Responsive ---------- */

@media (max-width: 900px) {
  .ed-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .ed-booking {
    position: static;
  }

  .ed-banner {
    min-height: 360px;
  }
}

@media (max-width: 620px) {
  .ed-main {
    padding: 24px 0 60px;
  }

  .ed-container {
    padding-inline: 16px;
  }

  .ed-banner {
    min-height: 330px;
    border-radius: 20px;
  }

  .ed-banner-content {
    padding: 23px 20px;
  }

  .ed-banner h1 {
    font-size: 2rem;
    line-height: 1.2;
  }

  .ed-banner-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .ed-banner-meta span {
    font-size: .88rem;
  }

  .ed-grid {
    gap: 18px;
    margin-top: 20px;
  }

  .ed-content {
    gap: 18px;
  }

  .ed-panel {
    padding: 22px 18px;
    border-radius: 18px;
  }

  .ed-panel h2 {
    font-size: 1.23rem;
  }

  .ed-panel p {
    font-size: .93rem;
  }

  .ed-highlights {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .ed-countdown {
    gap: 7px;
  }

  .ed-countdown strong {
    font-size: 1.3rem;
  }

  .ed-price strong {
    font-size: 1.8rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ed-book-button {
    transition: none;
  }

  .ed-book-button:hover {
    transform: none;
  }
}

`;

/* ---------- Event information ---------- */

const bannerImage = "photo-1511578314322-379afb476865";
function photo(id, width) {
  const fallback = "https://images.unsplash.com/" + bannerImage;
  let url;
  try {
    url = new URL(
      id?.startsWith("photo-") ? "https://images.unsplash.com/" + id : id,
    );
    if (url.protocol !== "https:") throw new Error();
  } catch {
    url = new URL(fallback);
  }
  if (url.hostname === "images.unsplash.com") {
    url.searchParams.set("w", width);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("q", "85");
  }
  return 'url("' + url.href + '")';
}

/* ---------- Pakistan date and time ---------- */

const rupees = (amount) => `Rs. ${Number(amount).toLocaleString("en-PK")}`;

function getEventStart(event) {
  return Date.parse(`${event.date}T${event.time}+05:00`);
}

function formatDate(event) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(getEventStart(event));
}

function formatTime(time) {
  const [hours, minutes] = time.split(":");

  const hour = Number(hours);

  const period = hour >= 12 ? "PM" : "AM";

  return `${hour % 12 || 12}:${minutes} ${period}`;
}

/* ---------- Icons ---------- */

const iconPaths = {
  calendar: "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",

  clock: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 7v5l3 2",

  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",

  check: "M5 12.5l4.5 4.5L19 7.5",

  arrow: "M5 12h14M13 6l6 6-6 6",

  back: "M19 12H5M11 6l-6 6 6 6",

  mail: "M3 6h18v12H3zM3 7l9 6 9-6",

  external: "M14 3h7v7M21 3l-9 9M18 13v7H4V6h7",
};

function Icon({ name, size = 18 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

/* ---------- Footer logo ---------- */

function BookingPanel({ event }) {
  const [now, setNow] = useState(null);

  const startTime = getEventStart(event);

  useEffect(() => {
    const updateTimer = () => {
      setNow(Date.now());
    };

    updateTimer();

    if (Date.now() >= startTime) {
      return;
    }

    const timer = setInterval(() => {
      const currentTime = Date.now();

      setNow(currentTime);

      if (currentTime >= startTime) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime]);

  const hasStarted = now !== null && now >= startTime;

  const remaining =
    now === null ? 0 : Math.max(0, Math.ceil((startTime - now) / 1000));

  const units = [
    ["Days", Math.floor(remaining / 86400)],
    ["Hours", Math.floor(remaining / 3600) % 24],
    ["Mins", Math.floor(remaining / 60) % 60],
    ["Secs", remaining % 60],
  ];

  const information = [
    {
      icon: "calendar",
      label: "Event date",
      value: formatDate(event),
    },
    {
      icon: "clock",
      label: "Event time (PKT)",
      value: formatTime(event.time),
    },
    {
      icon: "pin",
      label: "Location",
      value: event.location,
    },
  ];

  return (
    <aside className="ed-panel ed-booking">
      <span className="ed-eyebrow">Ticket details</span>

      <h2>Event Information</h2>

      {information.map((item) => (
        <div className="ed-info-row" key={item.label}>
          <div className="ed-info-icon">
            <Icon name={item.icon} size={21} />
          </div>

          <div>
            <small>{item.label}</small>
            <strong>{item.value}</strong>
          </div>
        </div>
      ))}

      {/* Countdown */}

      {!hasStarted && (
        <div className="ed-timer-section">
          <span className="ed-timer-heading">Event starts in</span>

          <div
            className="ed-countdown"
            role="timer"
            aria-label="Time until event starts"
          >
            {units.map(([label, value]) => (
              <div key={label}>
                <strong>
                  {now === null ? "--" : String(value).padStart(2, "0")}
                </strong>

                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price */}

      <div className="ed-price">
        <small>Ticket price</small>

        <strong>{rupees(event.price)}</strong>

        <span>Per person</span>
      </div>

      {/* Booking navigation */}

      {now === null ? (
        <button type="button" className="ed-book-button" disabled>
          Checking availability...
        </button>
      ) : hasStarted ? (
        <div className="ed-status">Booking has closed for this event.</div>
      ) : (
        <>
          <Link href={`/booking/${event.id}`} className="ed-book-button">
            Book Tickets
            <Icon name="arrow" size={20} />
          </Link>

          <p className="ed-payment-note">
            Safepay sandbox checkout. No real payment will be collected.
          </p>
        </>
      )}
    </aside>
  );
}

/* ---------- Event details ---------- */

function EventContent({ event }) {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      [event.venue, event.location].filter(Boolean).join(", "),
    );

  return (
    <div className="ed-container">
      {/* Back navigation */}

      <Link href="/events" className="ed-back">
        <Icon name="back" size={18} />
        Back to events
      </Link>

      {/* Event banner */}

      <header className="ed-banner">
        <div
          className="ed-banner-image"
          role="img"
          aria-label={event.title}
          style={{
            backgroundImage: photo(event.image, 1800),
          }}
        />

        <div className="ed-banner-content">
          <span className="ed-category">{event.category}</span>

          <h1>{event.title}</h1>

          <div className="ed-banner-meta">
            <span>
              <Icon name="calendar" size={19} />

              <time dateTime={event.date}>{formatDate(event)}</time>
            </span>

            <span>
              <Icon name="clock" size={19} />
              {formatTime(event.time)} PKT
            </span>

            <span>
              <Icon name="pin" size={19} />
              {event.location}
            </span>
          </div>
        </div>
      </header>

      {/* Event content */}

      <div className="ed-grid">
        <div className="ed-content">
          {/* About */}

          <section className="ed-panel">
            <span className="ed-eyebrow">Overview</span>

            <h2>About This Event</h2>

            <p style={{ whiteSpace: "pre-line" }}>
              {event.description || "More details coming soon."}
            </p>
          </section>

          {/* Venue */}

          <section className="ed-panel">
            <span className="ed-eyebrow">Location</span>

            <h2>Event Venue</h2>

            <div className="ed-venue">
              <div className="ed-venue-icon">
                <Icon name="pin" size={25} />
              </div>

              <div>
                <strong>{event.venue || "Venue to be announced"}</strong>

                <p>{event.location}</p>
              </div>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-map-link"
            >
              View on Google Maps
              <Icon name="external" size={17} />
            </a>
          </section>
        </div>

        {/* Booking summary */}

        <BookingPanel event={event} />
      </div>
    </div>
  );
}

/* ---------- Main page ---------- */

export default function EventDetailsClient({ id }) {
  const params = useParams();
  const eventId = String(id ?? params?.id ?? "");
  return <Details key={eventId} eventId={eventId} />;
}
function Details({ eventId }) {
  const [event, setEvent] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true,
      pending = false;
    let controller;
    async function refresh() {
      if (document.hidden || pending) return;
      pending = true;
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      try {
        if (!/^[1-9]\d*$/.test(eventId)) {
          if (active) setStatus("missing");
          return;
        }
        const res = await fetch("/api/public-events/" + eventId, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!active) return;
        if (res.status === 404) {
          setEvent(null);
          setStatus("missing");
          return;
        }
        if (!res.ok) throw new Error();
        const item = await res.json();
        if (
          String(item?.id) !== eventId ||
          !Number.isFinite(getEventStart(item))
        )
          throw new Error();
        if (active) {
          setEvent(item);
          setStatus("ready");
        }
      } catch {
        if (active) {
          setEvent(null);
          setStatus("error");
        }
      } finally {
        clearTimeout(timeout);
        pending = false;
      }
    }
    refresh();
    const timer = setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      controller?.abort();
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [eventId, retry]);
  return (
    <div className={font.className + " ed-root"}>
      <style>{pageStyles}</style>
      <Navbar />
      <main className="ed-main">
        {event ? (
          <EventContent event={event} />
        ) : (
          <div className="ed-container">
            <section className="ed-panel ed-not-found" role="status">
              <h1>
                {status === "loading"
                  ? "Loading event…"
                  : status === "missing"
                    ? "Event unavailable"
                    : "Unable to load event"}
              </h1>
              {status === "error" && (
                <button
                  type="button"
                  className="ed-book-button"
                  onClick={() => {
                    setStatus("loading");
                    setRetry((n) => n + 1);
                  }}
                >
                  Retry
                </button>
              )}
              {status === "missing" && (
                <p>
                  This event has started, was removed, or the link is incorrect.
                </p>
              )}
              {status !== "loading" && (
                <Link href="/events" className="ed-book-button">
                  Explore events <Icon name="arrow" />
                </Link>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
