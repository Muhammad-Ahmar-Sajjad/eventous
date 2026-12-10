
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense, useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
.nav-links a.is-current { color: var(--blue); }
.nav-links a.is-current::after { transform: scaleX(1); }

.details { padding-top: 28px; padding-bottom: 72px; }
.details .text-link { margin-bottom: 20px; }

.details-banner {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  min-height: 420px;
  border-radius: 20px;
  background: #172033;
  color: #ffffff;
  animation: fadeUp 0.7s ease both;
}

.details-photo {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  animation: slowZoom 22s ease-in-out infinite alternate;
}

.details-banner::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(11, 27, 51, 0.92), rgba(11, 27, 51, 0.1) 70%);
}

.details-title { position: relative; z-index: 1; padding: 32px; }

.details-tag {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 30px;
  background: #f5a524;
  color: #172033;
  font-size: var(--text-sm);
  font-weight: 800;
}

.details-title h1 {
  margin: 12px 0 8px;
  font-size: clamp(30px, 5vw, 50px);
  font-weight: 800;
  line-height: 1.2;
}

.details-title p,
.info-row,
.highlight {
  display: flex;
  align-items: center;
  gap: 10px;
}

.details-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  margin-top: 24px;
}

.details-main { display: grid; gap: 24px; }

.panel {
  padding: 28px;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius);
  background: #ffffff;
  color: #172033;
  box-shadow: var(--shadow);
}

.panel h2 {
  margin-bottom: 14px;
  font-size: var(--text-xl);
  font-weight: 800;
  color: #172033;
}

.panel p { color: #64748b; line-height: 1.8; }
.panel .venue-name { color: #172033; font-weight: 700; }

.highlight-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  list-style: none;
}

.highlight {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #f1f5f9;
  color: #172033;
  font-weight: 600;
  transition: transform 0.25s;
}

.highlight:hover { transform: translateY(-3px); }
.highlight .icon { color: var(--blue); }

.booking { position: sticky; top: 88px; }
.info-row { margin-bottom: 18px; font-weight: 700; color: #172033; }

.info-row > .icon {
  width: 42px;
  height: 42px;
  padding: 10px;
  border-radius: 10px;
  background: var(--blue-soft);
  color: var(--blue);
}

.info-row small {
  display: block;
  font-size: var(--text-sm);
  font-weight: 500;
  color: #64748b;
}

.ticket-price {
  margin-bottom: 18px;
  padding-top: 18px;
  border-top: 2px dashed #e2e8f0;
}

.ticket-price small { color: #64748b; }
.ticket-price strong {
  display: block;
  font-size: 32px;
  color: var(--blue);
}

.booking .accent-button { width: 100%; }

.panel .booking-note {
  margin-top: 10px;
  font-size: var(--text-sm);
  text-align: center;
  color: #64748b;
}

.not-found { padding: 100px 24px; text-align: center; }
.not-found h1 { font-size: var(--text-heading); font-weight: 800; }
.not-found p { margin: 8px 0 24px; color: var(--text-muted); }

/* Dark mode */

:root[data-theme="dark"] .details {
  color: #f8fafc;
}

:root[data-theme="dark"] .details .text-link {
  color: #f5a524;
}

:root[data-theme="dark"] .panel {
  background: #172033;
  border-color: #334155;
  color: #f8fafc;
}

:root[data-theme="dark"] .panel h2,
:root[data-theme="dark"] .panel .venue-name,
:root[data-theme="dark"] .info-row {
  color: #f8fafc;
}

:root[data-theme="dark"] .panel p,
:root[data-theme="dark"] .info-row small,
:root[data-theme="dark"] .ticket-price small,
:root[data-theme="dark"] .booking-note {
  color: #cbd5e1;
}

:root[data-theme="dark"] .highlight {
  background: #0f172a;
  border-color: #334155;
  color: #f8fafc;
}

:root[data-theme="dark"] .highlight .icon {
  color: #f5a524;
}

:root[data-theme="dark"] .info-row > .icon {
  background: rgba(245,165,36,.12);
  color: #f5a524;
}

:root[data-theme="dark"] .ticket-price {
  border-color: #475569;
}

:root[data-theme="dark"] .not-found h1 {
  color: #f8fafc;
}

:root[data-theme="dark"] .not-found p {
  color: #cbd5e1;
}

@media (max-width: 900px) {
  .details-grid { grid-template-columns: minmax(0, 1fr); }
  .booking { position: static; }
}

@media (max-width: 620px) {
  .highlight-list { grid-template-columns: 1fr; }
  .details-banner { min-height: 320px; }
  .details-title, .panel { padding: 20px; }
}
`;

const events = [
  {
    id: 1,
    title: "Future Tech Summit 2026",
    category: "Technology",
    date: "December 15, 2026",
    time: "10:00 AM - 05:00 PM",
    location: "Lahore, Pakistan",
    venue: "Expo Centre Lahore",
    price: 2500,
    image: "photo-1519389950473-47ba0277781c",
    description: "Explore the future of technology, artificial intelligence, innovation and digital transformation. Connect with industry professionals, developers and technology enthusiasts.",
    highlights: [
      "Technology and AI presentations",
      "Industry expert speakers",
      "Networking opportunities",
      "Latest technology exhibitions"
    ]
  },
  {
    id: 2,
    title: "The Grand Music Festival",
    category: "Music",
    date: "December 20, 2026",
    time: "06:00 PM - 11:00 PM",
    location: "Islamabad, Pakistan",
    venue: "Jinnah Convention Centre",
    price: 1500,
    image: "photo-1459749411175-04bf5292ceea",
    description: "Experience an unforgettable evening of live music, entertainment and amazing performances. Enjoy a vibrant atmosphere with music lovers from across the country.",
    highlights: [
      "Live musical performances",
      "Professional sound and lighting",
      "Food and refreshment stalls",
      "An unforgettable festival atmosphere"
    ]
  },
  {
    id: 3,
    title: "Business Leaders Conference",
    category: "Business",
    date: "December 25, 2026",
    time: "09:00 AM - 04:00 PM",
    location: "Karachi, Pakistan",
    venue: "Karachi Expo Centre",
    price: 3000,
    image: "photo-1556761175-b413da4baf72",
    description: "Join business leaders, entrepreneurs and professionals for a day of knowledge sharing, networking and discussions about business growth and innovation.",
    highlights: [
      "Business leadership sessions",
      "Entrepreneurship discussions",
      "Professional networking",
      "Business growth strategies"
    ]
  }
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const photo = (id, width) =>
  `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80)`;

const iconPaths = {
  clock: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 7v5l3 2",
  check: "M5 12.5l4.5 4.5L19 7.5",
  back: "M19 12H5M11 6l-6 6 6 6",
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

function EventDetailsContent() {
  const params = useParams();
  const event = events.find((item) => item.id === Number(params.id));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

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
            <Link href="/login" className="mobile-only">Log in</Link>
            <Link href="/register" className="mobile-only">Get started</Link>
          </div>

          <div className="nav-actions">
            <Link href="/login" className="login-link">Log in</Link>
            <Link href="/register" className="primary-button">Get started</Link>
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
        {!event ? (
          <div className="not-found">
            <h1>Event not found</h1>
            <p>Sorry, this event does not exist.</p>
            <Link href="/events" className="primary-button">
              Explore events
            </Link>
          </div>
        ) : (
          <section className="section-container details">
            <Link href="/events" className="text-link">
              <Icon name="back" /> Back to events
            </Link>

            <div className="details-banner">
              <div
                className="details-photo"
                role="img"
                aria-label={event.title}
                style={{ backgroundImage: photo(event.image, 1600) }}
              />
              <div className="details-title">
                <span className="details-tag">{event.category}</span>
                <h1>{event.title}</h1>
                <p>
                  <Icon name="pin" /> {event.location}
                </p>
              </div>
            </div>

            <div className="details-grid">
              <div className="details-main">
                <div className="panel">
                  <h2>About this event</h2>
                  <p>{event.description}</p>
                </div>

                <div className="panel">
                  <h2>Event highlights</h2>
                  <ul className="highlight-list">
                    {event.highlights.map((highlight) => (
                      <li className="highlight" key={highlight}>
                        <Icon name="check" /> {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="panel">
                  <h2>Event venue</h2>
                  <p className="venue-name">{event.venue}</p>
                  <p>{event.location}</p>
                </div>
              </div>

              <aside className="panel booking">
                <h2>Event information</h2>

                {[
                  ["calendar", "Date", event.date],
                  ["clock", "Time", event.time],
                  ["pin", "Location", event.location],
                ].map(([icon, label, value]) => (
                  <div className="info-row" key={label}>
                    <Icon name={icon} />
                    <div>
                      <small>{label}</small>
                      {value}
                    </div>
                  </div>
                ))}

                <div className="ticket-price">
                  <small>Ticket price</small>
                  <strong>Rs. {event.price.toLocaleString("en-PK")}</strong>
                </div>

                <Link href={`/booking/${event.id}`} className="accent-button">
                  Book tickets <Icon name="arrow" />
                </Link>
                <p className="booking-note">Secure booking experience coming soon.</p>
              </aside>
            </div>
          </section>
        )}
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Logo />
            <p>Discover, book and enjoy events that are worth remembering.</p>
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

        <div className="footer-bottom">© 2026 Eventous. All rights reserved.</div>
      </footer>
    </main>
  );
}

export default function EventDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className={font.className}>
          <style>{pageStyles}</style>
          <div className="not-found">
            <h1>Loading event...</h1>
          </div>
        </main>
      }
    >
      <EventDetailsContent />
    </Suspense>
  );
}
