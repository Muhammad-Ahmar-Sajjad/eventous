"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

/* ---------- Homepage styles ---------- */

const homeStyles = `

.ev-home {
  color: var(--text);
}

/* ---------- Hero background ---------- */

.ev-home .hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  margin-top: -72px;
  padding-top: 72px;
  background: #101827;
  color: #ffffff;
}

.ev-home .hero-photo {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.ev-home .hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgba(5, 11, 20, .64);
}

/* ---------- Hero layout ---------- */

.ev-home .hero-content {
  display: grid;
  grid-template-columns:
    minmax(0, 1.24fr)
    minmax(0, 1fr);

  align-items: center;
  gap: clamp(40px, 7vw, 96px);
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 76px;
}

.ev-home .hero-text {
  min-width: 0;
}

/* ---------- Glass surfaces ---------- */

.ev-home .hero-badge,
.ev-home .hero-search,
.ev-home .ticket {
  background: rgba(255, 255, 255, .135);
  border: 1px solid rgba(255, 255, 255, .35);

  backdrop-filter: blur(20px) saturate(135%);
  -webkit-backdrop-filter: blur(20px) saturate(135%);

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.4),
    0 14px 36px -16px rgba(0,0,0,.5);
}

/* ---------- Location badge ---------- */

.ev-home .hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 22px;
  padding: 8px 16px;
  border-radius: 999px;
  color: #ffffff;
  font-size: .87rem;
  font-weight: 600;
  line-height: 1.5;
}

/* ---------- Hero typography ---------- */

.ev-home .hero h1 {
  margin: 4px 0 18px;
  color: #ffffff;
  font-size: clamp(2.45rem, 4.75vw, 3.75rem);
  font-weight: 800;
  letter-spacing: -.05em;
  line-height: 1.08;
}

.ev-home .hero h1 span {
  color: #ffb224;
}

.ev-home .hero-text > p {
  max-width: 540px;
  margin: 0 0 30px;
  color: #e4e7eb;
  font-size: 1.1rem;
  font-weight: 400;
  line-height: 1.65;
}

/* ---------- Glass search bar ---------- */

.ev-home .hero-search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 580px;
  padding: 8px;
  border-radius: 999px;
}

.ev-home .search-field {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 11px;
  min-width: 0;
  padding: 0 14px;
  color: #ffffff;
}

.ev-home .search-field input {
  flex: 1;
  width: 100%;
  min-width: 0;
  padding: 12px 0;
  border: 0;
  outline: none;
  background: transparent;
  color: #ffffff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 500;
}

.ev-home .search-field input::placeholder {
  color: rgba(255,255,255,.78);
  opacity: 1;
}

.ev-home .search-field:focus-within {
  outline: none;
}

.ev-home .hero-search:focus-within {
  border-color: rgba(255,255,255,.85);
  box-shadow:
    0 0 0 3px rgba(255,255,255,.12),
    inset 0 1px 0 rgba(255,255,255,.4);
}

.ev-home .hero-search button {
  flex-shrink: 0;
  min-height: 48px;
  padding: 13px 24px;
  border: 0;
  border-radius: 999px;
  background: #f5a524;
  color: #17130b;
  font-size: .96rem;
  font-weight: 800;
  transition:
    background .2s ease,
    transform .2s ease;
}

.ev-home .hero-search button:hover {
  background: #ffbc48;
  transform: translateY(-1px);
}

/* ---------- Featured event glass card ---------- */

.ev-home .ticket {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border-radius: 22px;
  color: #ffffff;
}

.ev-home .ticket-image {
  width: 100%;
  height: auto;
  aspect-ratio: 2.46;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.ev-home .ticket-body {
  padding: 22px 24px 20px;
}

.ev-home .ticket-body .eyebrow {
  display: block;
  margin-bottom: 9px;
  color: #ffb224;
  font-size: .8rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.ev-home .ticket-body h2 {
  margin: 0 0 12px;
  color: #ffffff;
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -.03em;
}

.ev-home .ticket-body h2 a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
  transition: color .2s ease;
}

.ev-home .ticket-body h2 a:hover {
  color: #ffcf78;
}

.ev-home .ticket-body p {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 6px 0 0;
  color: #f0f2f5;
  font-size: .96rem;
  font-weight: 500;
  line-height: 1.6;
}

.ev-home .ticket-body p svg {
  flex-shrink: 0;
  color: rgba(255,255,255,.88);
}

/* ---------- Countdown ---------- */

.ev-home .ticket-stub {
  padding: 18px 24px 24px;
  border-top: 1px dashed rgba(255,255,255,.38);
}

.ev-home .ticket-stub > span {
  display: block;
  margin-bottom: 13px;
  color: #f4f5f7;
  font-size: .87rem;
  font-weight: 500;
}

.ev-home .countdown {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 62px));
  gap: 8px;
  min-height: 70px;
  margin: 0;
}

.ev-home .countdown > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 9px 2px;
  border: 1px solid rgba(255,255,255,.28);
  border-radius: 13px;
  background: rgba(255,255,255,.11);

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.32);

  text-align: center;
}

.ev-home .countdown strong {
  display: block;
  color: #ffffff;
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.025em;
  font-variant-numeric: tabular-nums;
}

.ev-home .countdown span {
  display: block;
  margin-top: 7px;
  color: #ffffff;
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .06em;
  text-transform: uppercase;
}

/* ---------- Empty featured ticket ---------- */

.ev-home .ticket-empty {
  padding: 40px 24px;
  text-align: center;
}

.ev-home .ticket-empty h2 {
  margin-bottom: 18px;
  color: #ffffff;
  font-size: 1.6rem;
  font-weight: 800;
}

.ev-home .ticket-empty a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #ffc258;
  font-weight: 700;
}

/* ---------- Moving event strip ---------- */

.ev-home .ticker {
  background: #172033;
}

.ev-home .ticker:hover .ticker-track {
  animation-play-state: paused;
}

/* ---------- Categories ---------- */

.ev-home .categories-section {
  padding-top: 72px;
}

.ev-home .section-heading h2 {
  margin-top: 6px;
  color: var(--text);
  font-size: clamp(1.65rem, 3vw, 2.3rem);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.04em;
}

.ev-home .section-heading p {
  margin-top: 10px;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.7;
}

.ev-home .section-heading .eyebrow {
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .12em;
}

.ev-home .category-item {
  color: var(--text);
  font-size: .98rem;
  font-weight: 800;
}

.ev-home .category-item small {
  margin-top: 4px;
  color: var(--muted);
  font-size: .82rem;
  font-weight: 500;
  line-height: 1.5;
}

.ev-home .category-item > span {
  background: rgba(23,32,51,.08);
  color: #172033;
}

.ev-home .category-active {
  border-color: #172033;
  box-shadow:
    0 0 0 1px #172033,
    0 12px 28px rgba(15,23,42,.08);
}

.ev-home .category-active > span {
  background: #172033;
  color: #ffffff;
}

/* ---------- Featured event cards ---------- */

.ev-home .event-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 310px), 1fr));
  gap: 24px;
}

.ev-home .event-card {
  width: 100%;
  max-width: 440px;
  color: var(--text);
}

.ev-home .event-info {
  padding: 22px;
}

.ev-home .event-info h3 {
  margin-bottom: 6px;
  color: var(--text);
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: -.03em;
}

.ev-home .event-info p {
  color: var(--muted);
  font-size: .91rem;
  font-weight: 500;
  line-height: 1.6;
}

.ev-home .event-info p .icon {
  flex-shrink: 0;
}

.ev-home .event-category {
  background: rgba(8,15,30,.8);
  color: #ffffff;
}

.ev-home .event-bottom {
  flex-wrap: wrap;
  gap: 12px;
  margin-top: auto;
}

.ev-home .event-bottom small {
  font-size: .78rem;
  font-weight: 500;
}

.ev-home .event-bottom strong {
  color: var(--text);
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -.025em;
}

.ev-home .event-button,
.ev-home .primary-button {
  background: #172033;
  color: #ffffff;
  font-weight: 700;
}

.ev-home .event-button:hover,
.ev-home .primary-button:hover {
  background: #f5a524;
  color: #172033;
}

.ev-home .empty-events {
  color: var(--text);
}

.ev-home .empty-events h3 {
  font-weight: 800;
  letter-spacing: -.025em;
}

.ev-home .empty-events p {
  color: var(--muted);
}

/* ---------- Call to action ---------- */

.ev-home .cta-content {
  border: 1px solid rgba(255,255,255,.28);
  background: rgba(255,255,255,.13);

  backdrop-filter: blur(22px) saturate(145%);
  -webkit-backdrop-filter: blur(22px) saturate(145%);

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.3),
    0 16px 40px rgba(0,0,0,.15);
}

.ev-home .cta-content h2 {
  color: #ffffff;
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -.04em;
}

.ev-home .cta-content p {
  color: #e2e8f0;
  font-size: 1rem;
  line-height: 1.75;
}

.ev-home .cta-content .accent-button {
  margin-top: 10px;
  background: #f5a524;
  color: #172033;
  font-weight: 800;
}

.ev-home .cta-content .accent-button:hover {
  background: #ffbb47;
}

/* ---------- Dark mode ---------- */

html[data-theme="dark"] .ev-home .category-item > span {
  background: rgba(245,165,36,.12);
  color: #f5a524;
}

html[data-theme="dark"] .ev-home .category-active {
  border-color: #f5a524;
  box-shadow: 0 0 0 1px #f5a524;
}

html[data-theme="dark"] .ev-home .category-active > span {
  background: #f5a524;
  color: #172033;
}

html[data-theme="dark"] .ev-home .event-button,
html[data-theme="dark"] .ev-home .primary-button {
  background: #f5a524;
  color: #172033;
}

html[data-theme="dark"] .ev-home .event-button:hover,
html[data-theme="dark"] .ev-home .primary-button:hover {
  background: #ffbc48;
}

html[data-theme="dark"] .ev-home .section-heading .eyebrow,
html[data-theme="dark"] .ev-home .text-link {
  color: #ffc258;
}

/* ---------- Responsive layout ---------- */

@media (max-width: 960px) {
  .ev-home .hero-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
    padding: 56px 24px 72px;
  }

  .ev-home .ticket {
    width: 100%;
    max-width: 520px;
  }
}

@media (max-width: 620px) {
  .ev-home .hero-content {
    padding: 48px 18px 60px;
  }

  .ev-home .hero h1 {
    font-size: clamp(2.4rem, 10vw, 3.4rem);
  }

  .ev-home .hero-text > p {
    font-size: .96rem;
  }

  .ev-home .hero-search {
    flex-direction: column;
    align-items: stretch;
    border-radius: 20px;
  }

  .ev-home .search-field {
    padding: 0 12px;
  }

  .ev-home .hero-search button {
    width: 100%;
    border-radius: 14px;
  }

  .ev-home .ticket-image {
    height: 160px;
    aspect-ratio: auto;
  }

  .ev-home .ticket-body,
  .ev-home .ticket-stub {
    padding: 18px;
  }

  .ev-home .ticket-body h2 {
    font-size: 1.25rem;
  }

  .ev-home .countdown {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 7px;
  }

  .ev-home .countdown > div {
    padding: 12px 2px;
    border-radius: 12px;
  }

  .ev-home .countdown strong {
    font-size: 1.4rem;
  }

  .ev-home .countdown span {
    font-size: .6rem;
  }

  .ev-home .section-container {
    padding-inline: 16px;
  }

  .ev-home .categories-section {
    padding-top: 50px;
  }

  .ev-home .category-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .ev-home .category-item {
    padding: 14px;
    overflow-wrap: anywhere;
    font-size: .9rem;
  }

  .ev-home .category-item small {
    font-size: .76rem;
  }

  .ev-home .event-info {
    padding: 18px;
  }

  .ev-home .event-card {
    max-width: none;
  }

  .ev-home .cta-section {
    padding: 55px 16px;
  }

  .ev-home .cta-content {
    padding: 36px 18px;
  }
}

/* ---------- Glass fallback ---------- */

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .ev-home .ticket,
  .ev-home .hero-search,
  .ev-home .cta-content {
    background: rgba(24,34,48,.85);
  }
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .ev-home .ticker-track {
    animation: none;
  }

  .ev-home .event-card,
  .ev-home .category-item,
  .ev-home .hero-search button {
    transition: none;
  }
}

`;

/* ---------- Homepage image ---------- */

const bannerImage = "photo-1511578314322-379afb476865";

/* ---------- Default event information ---------- */

const defaultEvents = [
  {
    id: 1,
    title: "Future Tech Summit 2027",
    category: "Technology",
    date: "2027-02-15",
    time: "10:00:00",
    location: "Lahore, Pakistan",
    price: "Rs. 2,500",
    image: "photo-1519389950473-47ba0277781c",
  },
  {
    id: 2,
    title: "The Grand Music Festival",
    category: "Music",
    date: "2027-02-28",
    time: "18:00:00",
    location: "Islamabad, Pakistan",
    price: "Rs. 1,500",
    image: "photo-1459749411175-04bf5292ceea",
  },
  {
    id: 3,
    title: "Business Leaders Conference",
    category: "Business",
    date: "2027-03-15",
    time: "09:00:00",
    location: "Karachi, Pakistan",
    price: "Rs. 3,000",
    image: "photo-1556761175-b413da4baf72",
  },
];

/* ---------- Categories ---------- */

const categories = [
  {
    name: "All Events",
    note: "Everything coming up",
    icon: "grid",
  },
  {
    name: "Technology",
    note: "Summits and meetups",
    icon: "chip",
  },
  {
    name: "Music",
    note: "Concerts and festivals",
    icon: "music",
  },
  {
    name: "Business",
    note: "Conferences and networking",
    icon: "briefcase",
  },
  {
    name: "Sports",
    note: "Matches and tournaments",
    icon: "trophy",
  },
  {
    name: "Arts",
    note: "Exhibitions and shows",
    icon: "palette",
  },
];

/* ---------- Moving strip ---------- */

const tickerItems = [
  "Tech summits",
  "Live concerts",
  "Business conferences",
  "Sports tournaments",
  "Art exhibitions",
];

/* ---------- Image helper ---------- */

const photo = (id, width) =>
  `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85)`;

/* ---------- Pakistan date and time ---------- */

function getEventStart(event) {
  return Date.parse(
    `${event.date}T${event.time}+05:00`
  );
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function EventDate({ event }) {
  const timestamp = getEventStart(event);

  return (
    <time dateTime={new Date(timestamp).toISOString()}>
      {dateFormatter.format(timestamp)} PKT
    </time>
  );
}

/* ---------- Supabase synchronization ---------- */

function prepareSchedule(rows) {
  return defaultEvents
    .map((item) => {
      const row = rows.find(
        (record) => Number(record.id) === item.id
      );

      if (!row?.event_date || !row.event_time) {
        return item;
      }

      const updatedEvent = {
        ...item,
        title: row.title || item.title,
        date: row.event_date,
        time: row.event_time,
        location: row.location || item.location,

        price:
          row.price !== null &&
          row.price !== undefined &&
          Number.isFinite(Number(row.price))
            ? `Rs. ${Number(row.price).toLocaleString("en-PK")}`
            : item.price,
      };

      return Number.isFinite(getEventStart(updatedEvent))
        ? updatedEvent
        : item;
    })
    .sort(
      (a, b) => getEventStart(a) - getEventStart(b)
    );
}

/* ---------- Icons ---------- */

const iconPaths = {
  grid:
    "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",

  chip:
    "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",

  music:
    "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  briefcase:
    "M3 8h18v12H3zM9 8V5h6v3M3 13h18",

  trophy:
    "M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.5 5 4 5M16 6h4c0 3-1.5 5-4 5M12 14v4M8 20h8",

  palette:
    "M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5S13 16 15 16h2a4 4 0 0 0 4-4c0-5-4-9-9-9zM7.5 11h.01M10 7.5h.01M15 7.5h.01",

  search:
    "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM20 20l-4-4",

  calendar:
    "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",

  pin:
    "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",

  heart:
    "M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z",

  arrow:
    "M5 12h14M13 6l6 6-6 6",

  mail:
    "M3 6h18v12H3zM3 7l9 6 9-6",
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

function Logo() {
  return (
    <Link
      href="/"
      className="logo"
      aria-label="Eventous home"
    >
      <svg
        width="48"
        height="48"
        viewBox="4 4 32 32"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="32"
          height="32"
          rx="9"
          fill="#172033"
        />

        <path
          d="M8 12h24v5a3 3 0 0 0 0 6v5H8v-5a3 3 0 0 0 0-6z"
          fill="#ffffff"
        />

        <path
          d="M20 14.5l1.6 3.9 3.9 1.6-3.9 1.6L20 25.5l-1.6-3.9-3.9-1.6 3.9-1.6z"
          fill="#f5a524"
        />
      </svg>

      <span>Eventous</span>
    </Link>
  );
}

/* ---------- Featured ticket and countdown ---------- */

function FeaturedTicket({ event }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    if (!event) return;

    const tick = () => {
      setNow(Date.now());
    };

    tick();

    const timer = setInterval(tick, 1000);

    return () => clearInterval(timer);
  }, [event]);

  if (!event) {
    return (
      <aside className="ticket ticket-empty">

        <h2>More events coming soon</h2>

        <Link href="/events">
          Browse all events
          <Icon name="arrow" />
        </Link>

      </aside>
    );
  }

  const seconds =
    now === null
      ? 0
      : Math.max(
          0,
          Math.ceil((getEventStart(event) - now) / 1000)
        );

  const units = [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Mins", Math.floor(seconds / 60) % 60],
    ["Secs", seconds % 60],
  ];

  return (
    <aside className="ticket">

      {/* Featured image */}

      <div
        className="ticket-image"
        role="img"
        aria-label={event.title}
        style={{
          backgroundImage: photo(event.image, 900),
        }}
      />

      {/* Featured information */}

      <div className="ticket-body">

        <span className="eyebrow">
          Featured event
        </span>

        <h2>
          <Link href={`/events/${event.id}`}>
            {event.title}
          </Link>
        </h2>

        <p>
          <Icon name="pin" size={18} />
          {event.location}
        </p>

        <p>
          <Icon name="calendar" size={18} />
          <EventDate event={event} />
        </p>

      </div>

      {/* Live countdown */}

      <div className="ticket-stub">

        <span>Next event starts in</span>

        <div
          className="countdown"
          role="timer"
          aria-label="Time until the next event"
        >
          {units.map(([label, value]) => (
            <div key={label}>

              <strong>
                {now === null
                  ? "--"
                  : String(value).padStart(2, "0")}
              </strong>

              <span>{label}</span>

            </div>
          ))}
        </div>

      </div>

    </aside>
  );
}

/* ---------- Event card ---------- */

function EventCard({ event, isSaved, onSave }) {
  return (
    <article className="event-card">

      <div className="event-media">

        <div
          className="event-image"
          role="img"
          aria-label={event.title}
          style={{
            backgroundImage: photo(event.image, 900),
          }}
        />

        <span className="event-category">
          {event.category}
        </span>

        <button
          type="button"
          className={`favorite-button ${
            isSaved ? "is-saved" : ""
          }`}
          onClick={onSave}
          aria-label={`Save ${event.title}`}
          aria-pressed={isSaved}
          title={
            isSaved
              ? "Remove from favorites"
              : "Save to favorites"
          }
        >
          <Icon name="heart" size={22} />
        </button>

      </div>

      <div className="event-info">

        <h3>{event.title}</h3>

        <p>
          <Icon name="calendar" size={18} />
          <EventDate event={event} />
        </p>

        <p>
          <Icon name="pin" size={18} />
          {event.location}
        </p>

        <div className="event-bottom">

          <div>
            <small>Starting from</small>
            <strong>{event.price}</strong>
          </div>

          <Link
            href={`/events/${event.id}`}
            className="event-button"
            aria-label={`View details for ${event.title}`}
          >
            View details
            <Icon name="arrow" size={18} />
          </Link>

        </div>

      </div>

    </article>
  );
}

/* ---------- Homepage ---------- */

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState("All Events");

  const [search, setSearch] = useState("");

  const [saved, setSaved] = useState([]);

  const [events, setEvents] = useState(defaultEvents);

  const [cutoff, setCutoff] = useState(0);

  /* ---------- Fetch events from Supabase ---------- */

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      try {
        const { data, error } = await supabase
          .from("events")
          .select(
            "id, title, event_date, event_time, location, price"
          )
          .in("id", [1, 2, 3]);

        if (error) {
          throw error;
        }

        if (active && data?.length) {
          setEvents(prepareSchedule(data));
        }
      } catch (error) {
        console.warn(
          "Unable to load event schedule. Using fallback information.",
          error.message
        );
      }
    }

    loadEvents();

    window.addEventListener("focus", loadEvents);

    return () => {
      active = false;

      window.removeEventListener(
        "focus",
        loadEvents
      );
    };
  }, []);

  /* ---------- Automatically update upcoming events ---------- */

  useEffect(() => {
    let timer;

    const refresh = () => {
      clearTimeout(timer);

      const now = Date.now();

      setCutoff(now);

      const nextEvent = events.find(
        (event) => getEventStart(event) > now
      );

      if (nextEvent) {
        const remaining =
          getEventStart(nextEvent) - now;

        timer = setTimeout(
          refresh,
          Math.min(remaining, 60000)
        );
      }
    };

    refresh();

    document.addEventListener(
      "visibilitychange",
      refresh
    );

    return () => {
      clearTimeout(timer);

      document.removeEventListener(
        "visibilitychange",
        refresh
      );
    };
  }, [events]);

  /* ---------- Load saved favorites ---------- */

  useEffect(() => {
    try {
      const stored = localStorage.getItem(
        "eventous-favorites"
      );

      if (stored) {
        const favorites = JSON.parse(stored);

        if (Array.isArray(favorites)) {
          setSaved(favorites);
        }
      }
    } catch {
      console.warn("Unable to load favorites.");
    }
  }, []);

  /* ---------- Upcoming events ---------- */

  const upcomingEvents = events.filter(
    (event) => getEventStart(event) > cutoff
  );

  /* ---------- Search and filtering ---------- */

  const query = search.trim().toLowerCase();

  const filteredEvents = upcomingEvents.filter(
    (event) => {
      const matchesCategory =
        activeCategory === "All Events" ||
        event.category === activeCategory;

      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    }
  );

  /* ---------- Save favorites ---------- */

  const toggleSaved = (id) => {
    const updatedFavorites = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];

    setSaved(updatedFavorites);

    try {
      localStorage.setItem(
        "eventous-favorites",
        JSON.stringify(updatedFavorites)
      );
    } catch {
      console.warn("Unable to store favorites.");
    }
  };

  /* ---------- Search navigation ---------- */

  const showResults = (e) => {
    e.preventDefault();

    document
      .getElementById("featured-events")
      ?.scrollIntoView({
        block: "start",
      });
  };

  /* ---------- Category selection ---------- */

  const selectCategory = (category) => {
    setActiveCategory(category);

    document
      .getElementById("featured-events")
      ?.scrollIntoView({
        block: "start",
      });
  };

  /* ---------- Reset filters ---------- */

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Events");
  };

  return (
    <div className={font.className}>

      <style>{homeStyles}</style>

      {/* Shared navbar */}

      <Navbar />

      <main className="ev-home">

        {/* Hero section */}

        <header className="hero">

          <div
            className="hero-photo"
            style={{
              backgroundImage: photo(
                bannerImage,
                1800
              ),
            }}
          />

          <div className="hero-content">

            {/* Left content */}

            <div className="hero-text">

              <div className="hero-badge">
                <Icon name="pin" size={16} />
                Events across Pakistan
              </div>

              <h1>
                Find your next
                <br />
                <span>event.</span>
              </h1>

              <p>
                Browse concerts, tech summits, business
                conferences, sports and art exhibitions,
                and save the ones you want to attend.
              </p>

              {/* Search bar */}

              <form
                className="hero-search"
                onSubmit={showResults}
                role="search"
              >

                <label className="search-field">

                  <Icon name="search" size={20} />

                  <input
                    type="search"
                    placeholder="Search by event or city"
                    aria-label="Search by event or city"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                  />

                </label>

                <button
                  type="submit"
                  className="accent-button"
                >
                  Search events
                </button>

              </form>

            </div>

            {/* Right glass featured ticket */}

            <FeaturedTicket
              event={upcomingEvents[0]}
            />

          </div>

        </header>

        {/* Moving event strip */}

        <div
          className="ticker"
          aria-hidden="true"
        >

          <div className="ticker-track">

            {[0, 1].map((copy) => (
              <div
                className="ticker-group"
                key={copy}
              >
                {tickerItems.map((item) => (
                  <span key={item}>
                    {item}
                  </span>
                ))}
              </div>
            ))}

          </div>

        </div>

        {/* Event browsing area */}

        <div className="browse-area">

          {/* Categories */}

          <section className="categories-section">

            <div className="section-container">

              <div className="section-heading">

                <div>

                  <span className="eyebrow">
                    Browse by interest
                  </span>

                  <h2>Event Categories</h2>

                  <p>
                    Explore events that match your interests.
                  </p>

                </div>

              </div>

              <div
                className="category-list"
                role="group"
                aria-label="Filter events by category"
              >

                {categories.map((category) => (
                  <button
                    type="button"
                    key={category.name}
                    className={`category-item ${
                      activeCategory === category.name
                        ? "category-active"
                        : ""
                    }`}
                    aria-pressed={
                      activeCategory === category.name
                    }
                    onClick={() =>
                      selectCategory(category.name)
                    }
                  >

                    <span>
                      <Icon
                        name={category.icon}
                        size={28}
                      />
                    </span>

                    {category.name}

                    <small>
                      {category.note}
                    </small>

                  </button>
                ))}

              </div>

            </div>

          </section>

          {/* Featured events */}

          <section
            className="events-section"
            id="featured-events"
          >

            <div className="section-container">

              <div className="section-heading">

                <div>

                  <span className="eyebrow">
                    Coming up
                  </span>

                  <h2>Featured Events</h2>

                  <p>
                    Upcoming events from across Pakistan.
                  </p>

                </div>

                <Link
                  href="/events"
                  className="text-link"
                >
                  View all events
                  <Icon name="arrow" size={18} />
                </Link>

              </div>

              <div className="event-grid">

                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isSaved={saved.includes(event.id)}
                    onSave={() => toggleSaved(event.id)}
                  />
                ))}

                {/* Empty results */}

                {filteredEvents.length === 0 && (
                  <div
                    className="empty-events"
                    role="status"
                  >

                    <h3>
                      {upcomingEvents.length
                        ? "No events found"
                        : "More events coming soon"}
                    </h3>

                    {upcomingEvents.length > 0 ? (
                      <>
                        <p>
                          Try a different search or category.
                        </p>

                        <button
                          type="button"
                          className="primary-button"
                          onClick={clearFilters}
                        >
                          Show all events
                        </button>
                      </>
                    ) : (
                      <>
                        <p>
                          Check back soon for new events.
                        </p>

                        <Link
                          href="/events"
                          className="text-link"
                        >
                          Browse all events
                          <Icon name="arrow" />
                        </Link>
                      </>
                    )}

                  </div>
                )}

              </div>

            </div>

          </section>

        </div>

        {/* Call to action */}

        <section
          className="cta-section"
          style={{
            backgroundImage: photo(
              defaultEvents[1].image,
              1600
            ),
          }}
        >

          <div className="cta-content">

            <h2>Host Your Own Event</h2>

            <p>
              Bring your event to a wider audience.
              Contact our team to discuss listing your
              event on Eventous.
            </p>

            <Link
              href="/contact"
              className="accent-button"
            >
              Contact us
              <Icon name="arrow" size={18} />
            </Link>

          </div>

        </section>

      </main>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-brand">

            <Logo />

            <p>
              Discover, book and enjoy events that are
              worth remembering.
            </p>

          </div>

          <div className="footer-column">

            <h4>Explore</h4>

            <Link href="/events">
              All events
            </Link>

            <Link href="/about">
              About us
            </Link>

            <Link href="/contact">
              Contact
            </Link>

          </div>

          <div className="footer-column">

            <h4>Information</h4>

            <Link href="/terms">
              Terms and conditions
            </Link>

            <Link href="/contact">
              Booking support
            </Link>

          </div>

          <div className="footer-column">

            <h4>Get in touch</h4>

            <a href="mailto:hello@eventous.com">
              <Icon name="mail" size={18} />
              hello@eventous.com
            </a>

            <span>
              <Icon name="pin" size={18} />
              Pakistan
            </span>

          </div>

        </div>

        <div className="footer-bottom">
          © 2026 Eventous. All rights reserved.
        </div>

      </footer>

    </div>
  );
}