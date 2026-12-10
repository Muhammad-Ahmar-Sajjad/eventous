"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
.nav-links a.is-current { color: var(--blue); }
.nav-links a.is-current::after { transform: scaleX(1); }

/* ---------- Glass navbar ---------- */

.navbar {
  background: rgba(255, 255, 255, 0.62) !important;
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.7) !important;
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
}

/* ---------- Browse area with soft colour blobs so glass is visible ---------- */

.browse-area {
  background: #f1f5f9;
}

.explore {
  position: relative;
  padding-top: 56px;
  padding-bottom: 72px;
}

.explore-heading {
  text-align: center;
  animation: fadeUp 0.7s ease both;
}

.explore-heading h1 {
  margin-top: 6px;
  font-size: clamp(34px, 5vw, 52px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -1px;
}

.explore-heading p {
  margin-top: 8px;
  color: var(--text-muted);
}

/* ---------- Search bar (glass + visible border in light mode) ---------- */

.hero-search.explore-search {
  margin: 28px auto 0;
  border: 1.5px solid #cbd5e1 !important;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.6) !important;
  backdrop-filter: blur(16px) saturate(170%);
  -webkit-backdrop-filter: blur(16px) saturate(170%);
  box-shadow:
    0 10px 30px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
}

.hero-search.explore-search:hover {
  border-color: #94a3b8 !important;
}

.hero-search.explore-search:focus-within {
  border-color: #172033 !important;
  background: rgba(255, 255, 255, 0.8) !important;
  box-shadow:
    0 0 0 4px rgba(245, 165, 36, 0.22),
    0 12px 32px rgba(15, 23, 42, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.explore-search .search-field { min-height: 48px; }

.explore-search input {
  color: var(--text);
  background: transparent;
  outline: none;
}

.explore-search input::placeholder { color: var(--text-muted); }

.filter-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

/* ---------- Category buttons (glass) - light mode ---------- */

.filter-pill {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 20px !important;
  border: 1px solid rgba(203, 213, 225, 0.9) !important;
  border-radius: 30px !important;
  background: rgba(255, 255, 255, 0.55) !important;
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  box-shadow:
    0 4px 14px rgba(15, 23, 42, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
  color: #475569 !important;
  font-size: 14px;
  font-weight: 700;
  opacity: 1 !important;
  visibility: visible !important;
  transition: transform 0.25s, border-color 0.25s, color 0.25s, background 0.25s, box-shadow 0.25s;
  cursor: pointer;
}

.filter-pill:hover {
  transform: translateY(-3px);
  border-color: #172033 !important;
  color: #172033 !important;
  background: rgba(255, 255, 255, 0.85) !important;
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.1);
}

.filter-pill.is-active {
  background: rgba(23, 32, 51, 0.92) !important;
  border: 1px solid #172033 !important;
  color: #ffffff !important;
  box-shadow: 0 8px 20px rgba(23, 32, 51, 0.28);
}

.filter-pill.is-active .icon {
  color: #f5a524 !important;
}

.results-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 48px 0 20px;
}

.results-bar h2 {
  font-size: var(--text-xl);
  font-weight: 800;
}

.results-bar p { color: var(--text-muted); }

/* ---------- Event cards (glass) ---------- */

.event-card {
  overflow: hidden;
  background: rgba(255, 255, 255, 0.58) !important;
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: 18px;
  box-shadow:
    0 8px 28px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.event-card:hover {
  transform: translateY(-5px);
  border-color: rgba(245, 165, 36, 0.5);
  box-shadow:
    0 16px 36px rgba(15, 23, 42, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.event-info { background: transparent !important; }

.event-info h3 { color: #172033; }
.event-info p { color: #64748b; }
.event-info p .icon { color: #d99a20; }

.event-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid rgba(148, 163, 184, 0.35);
}

.event-bottom small { color: #64748b; }
.event-bottom strong { color: #172033; }

/* View details button - force complete text visibility */

.event-info .event-bottom .event-button {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 7px !important;
  width: auto !important;
  min-width: max-content !important;
  height: auto !important;
  min-height: 40px !important;
  padding: 10px 14px !important;
  border: 1px solid rgba(23, 32, 51, 0.9) !important;
  border-radius: 9px !important;
  background: rgba(23, 32, 51, 0.92) !important;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff !important;
  font-size: 13px !important;
  font-weight: 800 !important;
  line-height: 1.3 !important;
  text-indent: 0 !important;
  white-space: nowrap !important;
  overflow: visible !important;
  opacity: 1 !important;
  visibility: visible !important;
  text-decoration: none !important;
  flex-shrink: 0;
}

.event-info .event-bottom .event-button .icon {
  display: inline-block !important;
  width: 18px;
  height: 18px;
  color: #f5a524 !important;
  flex-shrink: 0;
}

.event-info .event-bottom .event-button:hover {
  background: #f5a524 !important;
  border-color: #f5a524 !important;
  color: #172033 !important;
}

.event-info .event-bottom .event-button:hover .icon {
  color: #172033 !important;
}

.event-category {
  background: rgba(23, 32, 51, 0.6);
  backdrop-filter: blur(10px) saturate(160%);
  -webkit-backdrop-filter: blur(10px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

.favorite-button {
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(10px) saturate(160%);
  -webkit-backdrop-filter: blur(10px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.7);
  color: #172033;
}

.favorite-button.is-saved { color: #e11d48; }

.empty-events {
  grid-column: 1 / -1;
  padding: 52px 24px;
  text-align: center;
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: 18px;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.07);
}

.empty-events h3 { color: #172033; }
.empty-events p { color: #64748b; margin: 8px 0 20px; }

.logo svg rect { fill: #172033; }

/* ---------- Dark mode ---------- */

html[data-theme="dark"] .browse-area {
  background: #0b1220;
}

html[data-theme="dark"] .explore-heading h1,
html[data-theme="dark"] .results-bar h2 {
  color: #f8fafc;
}

html[data-theme="dark"] .explore-heading p,
html[data-theme="dark"] .results-bar p {
  color: #aab7ca;
}

html[data-theme="dark"] .hero-search.explore-search {
  background: rgba(23, 32, 51, 0.55) !important;
  border: 1.5px solid rgba(148, 163, 184, 0.35) !important;
  box-shadow:
    0 10px 30px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

html[data-theme="dark"] .hero-search.explore-search:hover {
  border-color: rgba(148, 163, 184, 0.6) !important;
}

html[data-theme="dark"] .hero-search.explore-search:focus-within {
  border-color: #f5a524 !important;
  background: rgba(23, 32, 51, 0.75) !important;
  box-shadow:
    0 0 0 4px rgba(245, 165, 36, 0.2),
    0 12px 32px rgba(0, 0, 0, 0.35);
}

html[data-theme="dark"] .explore-search input {
  color: #f8fafc;
}

html[data-theme="dark"] .explore-search input::placeholder {
  color: #94a3b8;
}

/* Category buttons - dark mode */

html[data-theme="dark"] .filter-pill {
  background: rgba(23, 32, 51, 0.55) !important;
  border: 1px solid rgba(148, 163, 184, 0.35) !important;
  box-shadow:
    0 4px 14px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  color: #cbd5e1 !important;
}

html[data-theme="dark"] .filter-pill:hover {
  border-color: #f5a524 !important;
  color: #f5a524 !important;
  background: rgba(38, 52, 73, 0.75) !important;
}

html[data-theme="dark"] .filter-pill.is-active {
  background: rgba(245, 165, 36, 0.95) !important;
  border: 1px solid #f5a524 !important;
  color: #172033 !important;
  box-shadow: 0 8px 22px rgba(245, 165, 36, 0.3);
}

html[data-theme="dark"] .filter-pill.is-active .icon {
  color: #172033 !important;
}

/* Dark event cards */

html[data-theme="dark"] .event-card {
  background: rgba(23, 32, 51, 0.6) !important;
  border-color: rgba(148, 163, 184, 0.22);
  box-shadow:
    0 8px 28px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

html[data-theme="dark"] .event-card:hover {
  border-color: rgba(245, 165, 36, 0.55);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.4);
}

html[data-theme="dark"] .event-info {
  background: transparent !important;
}

html[data-theme="dark"] .event-info h3,
html[data-theme="dark"] .event-bottom strong {
  color: #f8fafc !important;
}

html[data-theme="dark"] .event-info p,
html[data-theme="dark"] .event-bottom small {
  color: #aab7ca !important;
}

html[data-theme="dark"] .event-bottom {
  border-color: rgba(148, 163, 184, 0.25);
}

/* View details button - dark mode */

html[data-theme="dark"] .event-info .event-bottom .event-button {
  background: rgba(245, 165, 36, 0.95) !important;
  border-color: #f5a524 !important;
  color: #172033 !important;
}

html[data-theme="dark"] .event-info .event-bottom .event-button .icon {
  color: #172033 !important;
}

html[data-theme="dark"] .event-info .event-bottom .event-button:hover {
  background: #ffffff !important;
  border-color: #ffffff !important;
  color: #172033 !important;
}

html[data-theme="dark"] .event-category {
  background: rgba(245, 165, 36, 0.85);
  border-color: rgba(255, 255, 255, 0.2);
  color: #172033;
}

html[data-theme="dark"] .favorite-button {
  background: rgba(38, 52, 73, 0.6);
  border-color: rgba(255, 255, 255, 0.15);
  color: #f8fafc;
}

html[data-theme="dark"] .favorite-button.is-saved {
  color: #fb7185;
}

html[data-theme="dark"] .empty-events {
  background: rgba(23, 32, 51, 0.6);
  border-color: rgba(148, 163, 184, 0.22);
}

html[data-theme="dark"] .empty-events h3 {
  color: #f8fafc;
}

html[data-theme="dark"] .empty-events p {
  color: #aab7ca;
}

html[data-theme="dark"] .navbar {
  background: rgba(17, 28, 48, 0.65) !important;
  border-color: rgba(148, 163, 184, 0.2) !important;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
}

html[data-theme="dark"] .navbar .logo span,
html[data-theme="dark"] .nav-links a,
html[data-theme="dark"] .login-link {
  color: #f8fafc;
}

html[data-theme="dark"] .footer {
  background: rgba(17, 28, 48, 0.85);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #cbd5e1;
}

html[data-theme="dark"] .footer h4,
html[data-theme="dark"] .footer a,
html[data-theme="dark"] .footer-brand .logo span {
  color: #f8fafc;
}

html[data-theme="dark"] .footer-bottom {
  border-color: #334155;
}

@media (max-width: 640px) {
  .explore {
    padding-top: 40px;
    padding-bottom: 52px;
  }

  .results-bar { margin-top: 36px; }

  .event-bottom {
    flex-wrap: wrap;
  }

  .event-info .event-bottom .event-button {
    padding: 9px 11px !important;
    font-size: 12px !important;
  }
}

/* Fallback when backdrop-filter is not supported */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .navbar,
  .event-card,
  .filter-pill,
  .hero-search.explore-search,
  .empty-events {
    background: rgba(255, 255, 255, 0.95) !important;
  }

  html[data-theme="dark"] .navbar,
  html[data-theme="dark"] .event-card,
  html[data-theme="dark"] .filter-pill,
  html[data-theme="dark"] .hero-search.explore-search,
  html[data-theme="dark"] .empty-events {
    background: rgba(23, 32, 51, 0.95) !important;
  }
}
`;

const events = [
  {
    id: 1,
    title: "Future Tech Summit 2026",
    category: "Technology",
    date: "2026-12-15",
    location: "Lahore, Pakistan",
    price: "Rs. 2,500",
    image: "photo-1519389950473-47ba0277781c",
  },
  {
    id: 2,
    title: "The Grand Music Festival",
    category: "Music",
    date: "2026-12-20",
    location: "Islamabad, Pakistan",
    price: "Rs. 1,500",
    image: "photo-1459749411175-04bf5292ceea",
  },
  {
    id: 3,
    title: "Business Leaders Conference",
    category: "Business",
    date: "2026-12-25",
    location: "Karachi, Pakistan",
    price: "Rs. 3,000",
    image: "photo-1556761175-b413da4baf72",
  },
];

const categories = [
  { name: "All Events", note: "Everything coming up", icon: "grid" },
  { name: "Technology", note: "Summits and meetups", icon: "chip" },
  { name: "Music", note: "Concerts and festivals", icon: "music" },
  { name: "Business", note: "Conferences and networking", icon: "briefcase" },
  { name: "Sports", note: "Matches and tournaments", icon: "trophy" },
  { name: "Arts", note: "Exhibitions and shows", icon: "palette" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const photo = (id, width) =>
  `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80)`;

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const iconPaths = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  chip: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  briefcase: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",
  trophy: "M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.5 5 4 5M16 6h4c0 3-1.5 5-4 5M12 14v4M8 20h8",
  palette: "M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5S13 16 15 16h2a4 4 0 0 0 4-4c0-5-4-9-9-9zM7.5 11h.01M10 7.5h.01M15 7.5h.01",
  search: "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM20 20l-4-4",
  calendar: "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  heart: "M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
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

function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Eventous home">
      <svg width="48" height="48" viewBox="4 4 32 32" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="9" fill="#172033" />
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

function EventCard({ event, isSaved, onSave }) {
  return (
    <article className="event-card">
      <div className="event-media">
        <div
          className="event-image"
          role="img"
          aria-label={event.title}
          style={{ backgroundImage: photo(event.image, 900) }}
        />

        <span className="event-category">{event.category}</span>

        <button
          type="button"
          className={`favorite-button ${isSaved ? "is-saved" : ""}`}
          onClick={onSave}
          aria-label={`Save ${event.title}`}
          aria-pressed={isSaved}
        >
          <Icon name="heart" size={22} />
        </button>
      </div>

      <div className="event-info">
        <h3>{event.title}</h3>

        <p>
          <Icon name="calendar" size={18} /> {formatDate(event.date)}
        </p>

        <p>
          <Icon name="pin" size={18} /> {event.location}
        </p>

        <div className="event-bottom">
          <div>
            <small>Starting from</small>
            <strong>{event.price}</strong>
          </div>

          <Link href={`/events/${event.id}`} className="event-button">
            View details <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const query = search.trim().toLowerCase();

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      activeCategory === "All Events" || event.category === activeCategory;

    const matchesSearch =
      event.title.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const toggleSaved = (id) => {
    setSaved((list) =>
      list.includes(id)
        ? list.filter((item) => item !== id)
        : [...list, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Events");
  };

  return (
    <main className={font.className}>
      <style>{pageStyles}</style>

      <nav className="navbar">
        <div className="nav-container">
          <Logo />

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={link.href === "/events" ? "is-current" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link href="/login" className="mobile-only">
              Log in
            </Link>

            <Link href="/register" className="mobile-only">
              Get started
            </Link>
          </div>

          <div className="nav-actions">
            <Link href="/login" className="login-link">
              Log in
            </Link>

            <Link href="/register" className="primary-button">
              Get started
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={26} />
          </button>
        </div>
      </nav>

      <div className="browse-area">
        <section className="section-container explore">
          <header className="explore-heading">
            <span className="eyebrow">Discover experiences</span>
            <h1>Explore events</h1>
            <p>Search by name or city, or pick a category you love.</p>
          </header>

          <div className="hero-search explore-search">
            <label className="search-field">
              <Icon name="search" size={20} />

              <input
                type="search"
                placeholder="Search by event or city"
                aria-label="Search by event or city"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
          </div>

          <div className="filter-row">
            {categories.map((category) => (
              <button
                type="button"
                key={category.name}
                className={`filter-pill ${
                  activeCategory === category.name ? "is-active" : ""
                }`}
                aria-pressed={activeCategory === category.name}
                onClick={() => setActiveCategory(category.name)}
              >
                <Icon name={category.icon} size={18} />
                {category.name}
              </button>
            ))}
          </div>

          <div className="results-bar">
            <h2>Available events</h2>

            <p aria-live="polite">
              {filteredEvents.length}{" "}
              {filteredEvents.length === 1 ? "event" : "events"} found
            </p>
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

            {filteredEvents.length === 0 && (
              <div className="empty-events">
                <h3>Nothing here yet</h3>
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
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Logo />
            <p>
              Discover, book and enjoy events that are worth remembering.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link href="/events">All events</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-column">
            <h4>Account</h4>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </div>

          <div className="footer-column">
            <h4>Get in touch</h4>
            <a href="mailto:hello@eventous.com">
              <Icon name="mail" size={18} /> hello@eventous.com
            </a>

            <span>
              <Icon name="pin" size={18} /> Pakistan
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Eventous. All rights reserved.
        </div>
      </footer>
    </main>
  );
}