
"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

/* ---------- Content ---------- */

const bannerImage = "photo-1511578314322-379afb476865";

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

const tickerItems = [
  "Tech summits",
  "Live concerts",
  "Business conferences",
  "Sports tournaments",
  "Art exhibitions",
];

/* ---------- Helpers ---------- */

const photo = (id, width) =>
  `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80)`;

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

/* ---------- Icons and logo ---------- */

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
  heart: "M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.500C20 15 12 20 12 20z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.94 16.94l1.42 1.42M5.64 18.36l1.42-1.42M16.94 7.06l1.42-1.42M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  moon: "M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5z",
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
          d="M20 14.500l1.600 3.900 3.900 1.600-3.900 1.600L20 25.500l-1.600-3.900-3.900-1.600 3.900-1.600z"
          fill="#f5a524"
        />
      </svg>
      <span>Eventous</span>
    </Link>
  );
}

/* ---------- Theme button ---------- */

function ThemeButton({ theme, toggleTheme, mobile = false }) {
  return (
    <button
      type="button"
      className={`theme-toggle ${mobile ? "mobile-theme-toggle" : ""}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <Icon name={theme === "light" ? "moon" : "sun"} size={20} />
      {mobile && (
        <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
      )}
    </button>
  );
}

/* ---------- Small components ---------- */

function Countdown() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return <div className="countdown" />;

  const next = events.find(
    (event) => new Date(`${event.date}T00:00:00`).getTime() > now
  );

  if (!next) return null;

  const left = new Date(`${next.date}T00:00:00`).getTime() - now;

  const units = [
    ["Days", Math.floor(left / 86400000)],
    ["Hours", Math.floor(left / 3600000) % 24],
    ["Mins", Math.floor(left / 60000) % 60],
    ["Secs", Math.floor(left / 1000) % 60],
  ];

  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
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

/* ---------- Page ---------- */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState([]);
  const [theme, setTheme] = useState("light");

  // Load the previously selected theme.
  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";

    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  // Switch between light and dark themes.
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("eventous-theme", newTheme);
  };

  // Fade sections in as the visitor scrolls to them.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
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

  const toggleSaved = (id) =>
    setSaved((list) =>
      list.includes(id)
        ? list.filter((item) => item !== id)
        : [...list, id]
    );

  const showResults = (e) => {
    e.preventDefault();

    document
      .getElementById("featured-events")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Events");
  };

  return (
    <main className={font.className}>
      {/* Theme styles */}
      <style jsx global>{`
        :root[data-theme="light"] {
          color-scheme: light;
          --bg: #ffffff;
          --text: #172033;
          --muted: #64748b;
          --link: #b7791f;
          --primary: #172033;
          --primary-hover: #334155;
          --rule: rgba(15, 23, 42, 0.12);
          --glass-bg: rgba(255, 255, 255, 0.92);
          --glass-strong: #ffffff;
          --glass-border: rgba(15, 23, 42, 0.1);
          --glass-hi: rgba(255, 255, 255, 0.95);
          --glass-ring: rgba(15, 23, 42, 0.04);
          --glass-shadow: rgba(15, 23, 42, 0.1);
          --page-overlay: rgba(255, 255, 255, 0.96);
        }

        :root[data-theme="dark"] {
          color-scheme: dark;
          --bg: #0b0f19;
          --text: #f1f5f9;
          --muted: #a1aab9;
          --link: #f5b942;
          --primary: #d69b2d;
          --primary-hover: #edb94f;
          --rule: rgba(255, 255, 255, 0.12);
          --glass-bg: rgba(25, 32, 46, 0.9);
          --glass-strong: #19202e;
          --glass-border: rgba(255, 255, 255, 0.12);
          --glass-hi: rgba(255, 255, 255, 0.08);
          --glass-ring: rgba(255, 255, 255, 0.04);
          --glass-shadow: rgba(0, 0, 0, 0.35);
          --page-overlay: rgba(11, 15, 25, 0.96);
        }

        html,
        body {
          background: var(--bg);
          color: var(--text);
          transition: background 0.25s ease, color 0.25s ease;
        }

        .theme-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 42px;
          height: 42px;
          padding: 0;
          border: 1px solid var(--glass-border);
          border-radius: 50%;
          background: var(--glass-bg);
          color: var(--text);
          cursor: pointer;
          transition: 0.2s ease;
        }

        .theme-toggle:hover {
          transform: translateY(-2px);
          background: var(--primary);
          color: #ffffff;
        }

        .mobile-theme-toggle {
          display: none;
        }

        /* Light mode glass navbar */

        :root[data-theme="light"] .navbar {
          background: rgba(255, 255, 255, 0.78);
          color: #172033;
          border: 1px solid rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 8px 30px rgba(23, 32, 51, 0.08);
        }

        :root[data-theme="light"] .nav-links a,
        :root[data-theme="light"] .login-link {
          color: #334155;
        }

        :root[data-theme="light"] .nav-links a:hover,
        :root[data-theme="light"] .login-link:hover {
          background: rgba(15, 23, 42, 0.07);
          color: #111827;
        }

        :root[data-theme="light"] .menu-toggle {
          color: #172033;
        }

        :root[data-theme="light"] .category-item,
        :root[data-theme="light"] .event-card,
        :root[data-theme="light"] .empty-events {
          color: #172033;
        }

        :root[data-theme="dark"] .category-item,
        :root[data-theme="dark"] .event-card,
        :root[data-theme="dark"] .empty-events {
          color: #f1f5f9;
        }

        :root[data-theme="dark"] .section-heading,
        :root[data-theme="dark"] .event-info {
          color: #f1f5f9;
        }

        /* Dark mode glass navbar */

        :root[data-theme="dark"] .navbar {
          background: rgba(16, 23, 37, 0.78);
          color: #f1f5f9;
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
        }

        :root[data-theme="dark"] .nav-links a,
        :root[data-theme="dark"] .login-link {
          color: #e2e8f0;
        }

        :root[data-theme="dark"] .nav-links a:hover,
        :root[data-theme="dark"] .login-link:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        :root[data-theme="dark"] .menu-toggle {
          color: #f1f5f9;
        }

        :root[data-theme="dark"] .search-field input {
          color: #ffffff;
        }

        :root[data-theme="dark"] .search-field input::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        :root[data-theme="dark"] .browse-area {
          background-color: #0b0f19;
        }

        :root[data-theme="light"] .browse-area {
          background-color: #ffffff;
        }

        :root[data-theme="light"] .footer {
          background: #172033;
        }

        :root[data-theme="dark"] .footer {
          background: #070a11;
        }

        @media (max-width: 860px) {
          .mobile-theme-toggle {
            display: inline-flex;
            width: 100%;
            height: auto;
            justify-content: flex-start;
            padding: 12px 14px;
            border-radius: 12px;
            background: transparent;
            color: inherit;
          }

          :root[data-theme="light"] .nav-links {
            background: #ffffff;
            border-color: rgba(15, 23, 42, 0.12);
          }

          :root[data-theme="light"] .nav-links .mobile-theme-toggle {
            color: #172033;
          }

          :root[data-theme="dark"] .nav-links {
            background: #19202e;
            border-color: rgba(255, 255, 255, 0.12);
          }

          :root[data-theme="dark"] .nav-links .mobile-theme-toggle {
            color: #f1f5f9;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Logo />

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <ThemeButton
              theme={theme}
              toggleTheme={toggleTheme}
              mobile={true}
            />

            <Link href="/login" className="mobile-only">
              Log in
            </Link>

            <Link href="/register" className="mobile-only">
              Get started
            </Link>
          </div>

          <div className="nav-actions">
            <ThemeButton theme={theme} toggleTheme={toggleTheme} />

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

      {/* Hero */}
      <header className="hero">
        <div
          className="hero-photo"
          style={{ backgroundImage: photo(bannerImage, 1800) }}
        />

        <div className="hero-content">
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
              Browse concerts, tech summits, business conferences, sports and
              art exhibitions, and save the ones you want to attend.
            </p>

            <form className="hero-search" onSubmit={showResults}>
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

              <button type="submit" className="accent-button">
                Search events
              </button>
            </form>
          </div>

          <aside className="ticket">
            <div
              className="ticket-image"
              style={{ backgroundImage: photo(events[0].image, 700) }}
            />

            <div className="ticket-body">
              <span className="eyebrow">Featured event</span>
              <h2>{events[0].title}</h2>

              <p>
                <Icon name="pin" size={18} /> {events[0].location}
              </p>
            </div>

            <div className="ticket-stub">
              <span>Next event starts in</span>
              <Countdown />
            </div>
          </aside>
        </div>
      </header>

      {/* Moving strip of event types */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {tickerItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Categories and featured events */}
      <div
        className="browse-area"
        style={{ backgroundImage: photo(bannerImage, 1600) }}
      >
        {/* Categories */}
        <section className="categories-section">
          <div className="section-container reveal">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Browse by interest</span>
                <h2>Event categories</h2>
                <p>
                  Pick a category and the featured events below update right
                  away.
                </p>
              </div>
            </div>

            <div className="category-list">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.name}
                  className={`category-item ${
                    activeCategory === category.name ? "category-active" : ""
                  }`}
                  aria-pressed={activeCategory === category.name}
                  onClick={() => setActiveCategory(category.name)}
                >
                  <span>
                    <Icon name={category.icon} size={30} />
                  </span>

                  {category.name}
                  <small>{category.note}</small>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured events */}
        <section className="events-section" id="featured-events">
          <div className="section-container reveal">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Coming up</span>
                <h2>Featured events</h2>
                <p>Upcoming events from across Pakistan.</p>
              </div>

              <Link href="/events" className="text-link">
                View all events <Icon name="arrow" size={18} />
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

              {filteredEvents.length === 0 && (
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
          </div>
        </section>
      </div>

      {/* Call to action */}
      <section
        className="cta-section"
        style={{ backgroundImage: photo(events[1].image, 1600) }}
      >
        <div className="cta-content reveal">
          <h2>Host your own event</h2>
          <p>Create an account to list your event on Eventous.</p>

          <Link href="/register" className="accent-button">
            Get started <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Logo />
            <p>Discover and book events across Pakistan.</p>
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
