"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

/* ---------- Page styles ---------- */

const pageStyles = `

.ev-directory {
  min-height: 65vh;
  padding-block: clamp(36px, 6vw, 72px);
}

.ev-directory .explore-heading {
  text-align: center;
}

.ev-directory h1 {
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  line-height: 1.15;
  letter-spacing: -0.045em;
  font-weight: 800;
  color: var(--text);
}

.ev-directory .explore-heading p {
  margin-top: 12px;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.7;
}

/* ---------- Search ---------- */

.ev-directory .explore-search {
  margin: 28px auto 20px;
  border: 1px solid var(--rule);
  border-radius: 18px;
  color: var(--text);
}

.ev-directory .search-field input {
  color: var(--text);
  font-size: 1rem;
}

.ev-directory .search-field input::placeholder {
  color: var(--muted);
  opacity: 1;
}

.ev-directory .explore-search:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(245,165,36,.12);
}

.ev-directory .search-field:focus-within {
  outline: none;
}

/* ---------- Category filters ---------- */

.ev-directory .filter-row,
.ev-directory .results-bar,
.ev-directory .filter-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.ev-directory .filter-row {
  justify-content: center;
}

.ev-directory .filter-pill {
  padding: 10px 16px;
  min-height: 44px;
  border-radius: 999px;
  border: 1px solid var(--rule);
  background: var(--glass-bg);
  color: var(--text);
  font-size: .92rem;
  font-weight: 700;
  cursor: pointer;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition:
    background .2s ease,
    border-color .2s ease,
    transform .2s ease;
}

.ev-directory .filter-pill:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.ev-directory .filter-pill.is-active {
  background: #172033;
  color: #ffffff;
  border-color: #172033;
}

html[data-theme="dark"] .ev-directory .filter-pill.is-active {
  background: var(--accent);
  color: #172033;
  border-color: var(--accent);
}

/* ---------- Results ---------- */

.ev-directory .results-bar {
  margin: 42px 0 20px;
  justify-content: space-between;
}

.ev-directory .results-bar h2 {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -.03em;
  color: var(--text);
}

.ev-directory .results-bar p {
  color: var(--muted);
  font-size: .94rem;
  font-weight: 500;
}

/* ---------- Event cards ---------- */

.ev-directory .event-grid {
  grid-template-columns:
    repeat(auto-fill, minmax(min(100%, 310px), 1fr));
}

.ev-directory .event-card {
  color: var(--text);
}

.ev-directory .event-info h3 {
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -.025em;
  line-height: 1.4;
  color: var(--text);
}

.ev-directory .event-info p {
  color: var(--muted);
}

.ev-directory .event-bottom {
  flex-wrap: wrap;
}

.ev-directory .event-bottom strong {
  color: var(--text);
  font-weight: 800;
}

.ev-directory .event-button,
.ev-directory .primary-button {
  background: #172033;
  color: #ffffff;
}

.ev-directory .event-button:hover,
.ev-directory .primary-button:hover {
  background: var(--accent);
  color: #172033;
}

html[data-theme="dark"] .ev-directory .event-button,
html[data-theme="dark"] .ev-directory .primary-button {
  background: var(--accent);
  color: #172033;
}

html[data-theme="dark"] .ev-directory .event-button:hover,
html[data-theme="dark"] .ev-directory .primary-button:hover {
  background: #ffbd4a;
}

.ev-directory .event-category {
  background: rgba(8, 15, 30, .86);
  color: #ffffff;
}

.ev-directory .empty-events {
  color: var(--text);
}

/* ---------- Responsive ---------- */

@media (max-width: 560px) {
  .ev-directory {
    padding-inline: 16px;
  }

  .ev-directory .filter-row {
    gap: 7px;
  }

  .ev-directory .filter-pill {
    padding: 9px 12px;
    font-size: .85rem;
  }

  .ev-directory .results-bar h2 {
    font-size: 1.3rem;
  }

  .ev-directory .explore-heading p {
    font-size: .94rem;
  }

  .ev-directory .event-info {
    padding: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ev-directory .filter-pill {
    transition: none;
  }

  .ev-directory .filter-pill:hover {
    transform: none;
  }
}

`;

/* ---------- Events ---------- */

const categoryStyles = [
  { name: "All Events", icon: "grid" },
  { name: "Technology", icon: "chip" },
  { name: "Music", icon: "music" },
  { name: "Business", icon: "briefcase" },
  { name: "Sports", icon: "trophy" },
  { name: "Arts", icon: "palette" },
];

/* ---------- Helpers ---------- */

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

function getEventStart(event) {
  return Date.parse(`${event.date}T${event.time}+05:00`);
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

/* ---------- Icons ---------- */

const iconPaths = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",

  chip: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",

  music:
    "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  briefcase: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",

  trophy:
    "M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.5 5 4 5M16 6h4c0 3-1.5 5-4 5M12 14v4M8 20h8",

  palette:
    "M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5S13 16 15 16h2a4 4 0 0 0 4-4c0-5-4-9-9-9zM7.5 11h.01M10 7.5h.01M15 7.5h.01",

  search: "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM20 20l-4-4",

  calendar: "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",

  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",

  heart:
    "M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z",

  arrow: "M5 12h14M13 6l6 6-6 6",

  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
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

        <span className="event-category">{event.category}</span>

        <button
          type="button"
          className={`favorite-button ${isSaved ? "is-saved" : ""}`}
          onClick={onSave}
          aria-label={`Save ${event.title}`}
          aria-pressed={isSaved}
          title={isSaved ? "Remove from favorites" : "Save to favorites"}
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

/* ---------- Events page ---------- */

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All Events");

  const [search, setSearch] = useState("");

  const [saved, setSaved] = useState([]);

  const [events, setEvents] = useState([]);
  const [cutoff, setCutoff] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    let pending = false;
    const controller = new AbortController();
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const response = await fetch("/api/public-events", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Event lookup failed");
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error("Invalid response");
        if (!active) return;
        const next = rows.map((row) => ({
          ...row,
          price:
            row.price == null
              ? "Price unavailable"
              : "Rs. " + Number(row.price).toLocaleString("en-PK"),
        }));
        setCutoff(Date.now());
        setEvents(next);
        setActiveCategory((current) =>
          next.some((e) => e.category === current) ? current : "All Events",
        );
        setFailed(false);
      } catch {
        if (active) setFailed(true);
      } finally {
        pending = false;
        if (active) setLoading(false);
      }
    }
    refresh();
    const timer = setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      controller.abort();
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [retry]);

  /* ---------- Automatically update upcoming events ---------- */

  useEffect(() => {
    let timer;

    const refresh = () => {
      clearTimeout(timer);

      const now = Date.now();

      setCutoff(now);

      const nextEvent = events.find((event) => getEventStart(event) > now);

      if (nextEvent) {
        const remaining = getEventStart(nextEvent) - now;

        timer = setTimeout(refresh, Math.min(remaining, 60000));
      }
    };

    refresh();

    document.addEventListener("visibilitychange", refresh);

    return () => {
      clearTimeout(timer);

      document.removeEventListener("visibilitychange", refresh);
    };
  }, [events]);

  /* ---------- Load saved favorites ---------- */

  useEffect(() => {
    try {
      const stored = localStorage.getItem("eventous-favorites");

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
    (event) => getEventStart(event) > cutoff,
  );

  /* ---------- Search and filtering ---------- */

  const categories = [
    categoryStyles[0],
    ...Array.from(new Set(upcomingEvents.map((e) => e.category)))
      .filter((name) => name !== "All Events")
      .map(
        (name) =>
          categoryStyles.find((c) => c.name === name) || {
            name,
            icon: "grid",
            note: "Browse " + name.toLowerCase() + " events",
          },
      ),
  ];
  const selected = categories.some((c) => c.name === activeCategory)
    ? activeCategory
    : "All Events";
  const query = search.trim().toLowerCase();

  const filteredEvents = upcomingEvents.filter((event) => {
    const matchesCategory =
      selected === "All Events" || event.category === selected;

    const matchesSearch =
      event.title.toLowerCase().includes(query) ||
      event.category.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  /* ---------- Save favorites ---------- */

  const toggleSaved = (id) => {
    const updatedFavorites = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];

    setSaved(updatedFavorites);

    try {
      localStorage.setItem(
        "eventous-favorites",
        JSON.stringify(updatedFavorites),
      );
    } catch {
      console.warn("Unable to store favorites.");
    }
  };

  /* ---------- Reset filters ---------- */

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Events");
  };

  return (
    <div className={font.className}>
      <style>{pageStyles}</style>

      {/* Shared navigation */}

      <Navbar />

      {/* Main content */}

      <main className="browse-area">
        <section className="section-container ev-directory">
          {/* Heading */}

          <header className="explore-heading">
            <span className="eyebrow">Discover experiences</span>

            <h1>Explore Events</h1>

            <p>
              Discover upcoming events across Pakistan by interest, city or
              event name.
            </p>
          </header>

          {/* Search */}

          <div className="hero-search explore-search">
            <label className="search-field">
              <Icon name="search" size={20} />

              <input
                type="search"
                placeholder="Search by event, category or city"
                aria-label="Search by event, category or city"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
          </div>

          {/* Category filters */}

          <div
            className="filter-row"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <button
                type="button"
                key={category.name}
                className={`filter-pill ${
                  selected === category.name ? "is-active" : ""
                }`}
                aria-pressed={selected === category.name}
                onClick={() => setActiveCategory(category.name)}
              >
                <Icon name={category.icon} size={18} />

                {category.name}
              </button>
            ))}
          </div>

          {/* Results heading */}

          <div className="results-bar">
            <h2>Event listings</h2>

            <p aria-live="polite">
              {loading
                ? "Loading events…"
                : failed && !events.length
                  ? "Listings unavailable"
                  : filteredEvents.length +
                    (filteredEvents.length === 1
                      ? " event found"
                      : " events found")}
            </p>
          </div>

          {/* Event cards */}

          <div className="event-grid">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}

                isSaved={saved.includes(event.id)}
                onSave={() => toggleSaved(event.id)}
              />
            ))}

            {/* Empty state */}

            {failed && (
              <div className="empty-events" role="alert">
                <p>
                  {events.length
                    ? "Unable to refresh. Showing the last available listings."
                    : "Unable to load events."}
                </p>
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => setRetry((n) => n + 1)}
                >
                  Retry
                </button>
              </div>
            )}
            {!loading && !failed && !upcomingEvents.length && (
              <div className="empty-events">
                <h3>No upcoming events</h3>
                <p>Check back soon for new listings.</p>
              </div>
            )}
            {!loading &&
              !failed &&
              upcomingEvents.length > 0 &&
              filteredEvents.length === 0 && (
                <div className="empty-events">
                  <h3>No events found</h3>

                  <p>Try a different search or category.</p>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={clearFilters}
                  >
                    Show all events
                  </button>
                </div>
              )}
          </div>
        </section>
      </main>
    </div>
  );
}
