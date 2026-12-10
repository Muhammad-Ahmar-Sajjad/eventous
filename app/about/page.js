
"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

/* ---------- Styles used only on this page ---------- */

const pageStyles = `
.nav-links a.is-current { color: var(--blue); }
.nav-links a.is-current::after { transform: scaleX(1); }

.about-page {
  padding-top: 36px;
  padding-bottom: 80px;
}

.about-hero {
  position: relative;
  overflow: hidden;
  padding: 85px 30px;
  border-radius: var(--radius);
  background: #172033;
  color: #ffffff;
  text-align: center;
  animation: fadeUp 0.7s ease both;
}

.about-hero::before,
.about-hero::after {
  display: none;
}

.about-hero-content {
  position: relative;
  z-index: 1;
}

.about-hero .eyebrow {
  color: #f5a524;
}

.about-hero h1 {
  max-width: 780px;
  margin: 14px auto;
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 800;
  line-height: 1.12;
}

.about-hero p {
  max-width: 650px;
  margin: 16px auto 0;
  color: rgba(255,255,255,.8);
  line-height: 1.8;
}

.about-section {
  margin-top: 76px;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 48px;
}

.about-copy h2 {
  margin: 10px 0 18px;
  color: #172033;
  font-size: var(--text-heading);
  font-weight: 800;
  line-height: 1.2;
}

.about-copy p {
  margin-top: 14px;
  color: #64748b;
  line-height: 1.9;
}

.about-visual {
  position: relative;
  min-height: 330px;
  overflow: hidden;
  border-radius: var(--radius);
  background: url("https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1100&q=85") center/cover;
  box-shadow: 0 12px 30px rgba(23,32,51,.12);
}

.visual-label {
  position: absolute;
  right: 20px;
  bottom: 20px;
  left: 20px;
  padding: 20px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 14px;
  background: rgba(23,32,51,.88);
  color: #ffffff;
  backdrop-filter: blur(12px);
}

.visual-label strong {
  display: block;
  font-size: var(--text-xl);
}

.visual-label span {
  display: block;
  margin-top: 5px;
  color: rgba(255,255,255,.75);
  font-size: var(--text-sm);
}

.about-heading {
  margin-bottom: 32px;
  text-align: center;
}

.about-heading h2 {
  margin-top: 10px;
  color: #172033;
  font-size: var(--text-heading);
  font-weight: 800;
}

.about-heading p {
  max-width: 620px;
  margin: 10px auto 0;
  color: #64748b;
  line-height: 1.8;
}

/* Cards */

.value-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.value-card {
  min-height: 225px;
  padding: 28px;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius);
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(23,32,51,.07);
  transition: transform .25s, border-color .25s, box-shadow .25s;
}

.value-card:hover {
  transform: translateY(-6px);
  border-color: #f5a524;
  box-shadow: 0 14px 30px rgba(23,32,51,.12);
}

.value-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  margin-bottom: 20px;
  border-radius: 14px;
  background: #fff4df;
  color: #b7791f;
}

.value-card h3 {
  margin-bottom: 10px;
  color: #172033;
  font-size: var(--text-lg);
  font-weight: 800;
}

.value-card p {
  color: #64748b;
  font-size: var(--text-sm);
  line-height: 1.8;
}

/* Platform highlights */

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 76px;
  padding: 36px 24px;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius);
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(23,32,51,.06);
}

.stat-item {
  text-align: center;
}

.stat-item strong {
  display: block;
  color: #172033;
  font-size: clamp(28px, 4vw, 38px);
  font-weight: 800;
}

.stat-item span {
  display: block;
  margin-top: 6px;
  color: #64748b;
  font-size: var(--text-sm);
}

/* Call to action */

.about-cta {
  margin-top: 76px;
  padding: 55px 28px;
  border-radius: var(--radius);
  background: #172033;
  color: #ffffff;
  text-align: center;
}

.about-cta h2 {
  font-size: var(--text-heading);
  font-weight: 800;
}

.about-cta p {
  max-width: 580px;
  margin: 12px auto 24px;
  color: rgba(255,255,255,.8);
  line-height: 1.8;
}

.about-cta .accent-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

/* Dark mode - controlled by homepage toggle */

:root[data-theme="dark"] .browse-area {
  background: #0b0f19;
  color: #f1f5f9;
}

:root[data-theme="dark"] .about-copy h2,
:root[data-theme="dark"] .about-heading h2,
:root[data-theme="dark"] .value-card h3 {
  color: #f1f5f9;
}

:root[data-theme="dark"] .about-copy p,
:root[data-theme="dark"] .about-heading p {
  color: #a1aab9;
}

:root[data-theme="dark"] .value-card {
  background: #151c2a;
  border-color: #303b4d;
  box-shadow: 0 8px 24px rgba(0,0,0,.2);
}

:root[data-theme="dark"] .value-card:hover {
  border-color: #f5a524;
}

:root[data-theme="dark"] .value-icon {
  background: #302817;
  color: #f5a524;
}

:root[data-theme="dark"] .value-card p,
:root[data-theme="dark"] .stat-item span {
  color: #a1aab9;
}

:root[data-theme="dark"] .stats-grid {
  background: #151c2a;
  border-color: #303b4d;
  box-shadow: none;
}

:root[data-theme="dark"] .stat-item strong {
  color: #f5a524;
}

:root[data-theme="dark"] .about-hero,
:root[data-theme="dark"] .about-cta {
  background: #151c2a;
}

:root[data-theme="dark"] .navbar {
  background: rgba(16,23,37,0.78);
  border: 1px solid rgba(255,255,255,0.10);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.2);
}

:root[data-theme="dark"] .footer {
  background: #080d16;
  border-color: #293548;
}

:root[data-theme="dark"] .footer p,
:root[data-theme="dark"] .footer-column a,
:root[data-theme="dark"] .footer-column span,
:root[data-theme="dark"] .footer-bottom {
  color: #a1aab9;
}

:root[data-theme="dark"] .footer-column h4 {
  color: #f1f5f9;
}

@media (max-width: 850px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .about-visual {
    min-height: 300px;
  }

  .value-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .about-page {
    padding-top: 20px;
  }

  .about-hero {
    padding: 65px 20px;
  }

  .about-section {
    margin-top: 55px;
  }

  .value-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 28px;
    margin-top: 55px;
  }

  .about-cta {
    margin-top: 55px;
    padding: 42px 20px;
  }
}
`;

/* ---------- Navigation ---------- */

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ---------- Icons and logo ---------- */

const iconPaths = {
  sparkles: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2z",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z",
  calendar: "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
};

function Icon({ name, size = 20 }) {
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
          d="M20 14.5l1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9-3.9-1.6 3.9-1.6z"
          fill="#f5a524"
        />
      </svg>
      <span>Eventous</span>
    </Link>
  );
}

/* ---------- About page content ---------- */

const values = [
  {
    icon: "sparkles",
    title: "Memorable Experiences",
    description: "We help people discover exciting experiences, from technology conferences to live music festivals and creative gatherings."
  },
  {
    icon: "users",
    title: "Community First",
    description: "We believe events bring people together, create connections and help communities grow through shared experiences."
  },
  {
    icon: "target",
    title: "Simple Booking",
    description: "Our goal is to make discovering events and reserving tickets simple, convenient and accessible."
  },
  {
    icon: "heart",
    title: "Customer Focused",
    description: "We aim to create a smooth experience for event visitors and provide useful tools for event organizers."
  },
  {
    icon: "calendar",
    title: "Events for Everyone",
    description: "From professional conferences to entertainment and cultural activities, there is something for every interest."
  },
  {
    icon: "check",
    title: "Reliable Platform",
    description: "We are building a structured platform where users can explore event information and manage their bookings."
  },
];

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Read the theme selected on the homepage.
  // This page does not provide a separate theme button.
  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return (
    <main className={font.className}>
      <style>{pageStyles}</style>

      {/* Navigation */}

      <nav className="navbar">
        <div className="nav-container">
          <Logo />

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={link.href === "/about" ? "is-current" : undefined}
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

      {/* Main Content */}

      <div className="browse-area">
        <div className="section-container about-page">

          {/* Hero */}

          <section className="about-hero">
            <div className="about-hero-content">
              <span className="eyebrow">Get to know us</span>

              <h1>Making Every Event an Experience Worth Remembering.</h1>

              <p>
                EVENTOUS brings event discovery and ticket booking together
                in one convenient platform. Discover something exciting,
                connect with people and make every moment count.
              </p>
            </div>
          </section>

          {/* Our Story */}

          <section className="about-section about-grid">

            <div className="about-copy">
              <span className="eyebrow">Our Story</span>

              <h2>We believe great moments bring people together.</h2>

              <p>
                Finding interesting events should not be complicated.
                People often have to search across different platforms
                to discover events, understand their details and find
                ticket information.
              </p>

              <p>
                EVENTOUS is designed to make that experience easier.
                We are building a centralized event platform where users
                can explore different experiences and reserve their spots
                through a simple and organized process.
              </p>

              <p>
                Our vision is to make event discovery more accessible
                and help people spend less time searching and more time
                enjoying meaningful experiences.
              </p>
            </div>

            <div className="about-visual">
              <div className="visual-label">
                <strong>Discover. Connect. Experience.</strong>
                <span>Your next great experience starts here.</span>
              </div>
            </div>

          </section>

          {/* Mission and Vision */}

          <section className="about-section">
            <div className="about-heading">
              <span className="eyebrow">Our Purpose</span>
              <h2>Our Mission & Vision</h2>
              <p>
                We want to make discovering and attending events
                a simple and enjoyable experience for everyone.
              </p>
            </div>

            <div className="value-grid">

              <article className="value-card">
                <div className="value-icon">
                  <Icon name="target" size={26} />
                </div>

                <h3>Our Mission</h3>

                <p>
                  To simplify event discovery and ticket booking by
                  providing one organized platform for users and
                  event organizers.
                </p>
              </article>

              <article className="value-card">
                <div className="value-icon">
                  <Icon name="sparkles" size={26} />
                </div>

                <h3>Our Vision</h3>

                <p>
                  To become a trusted event discovery and management
                  platform that connects people with experiences
                  across different cities and communities.
                </p>
              </article>

              <article className="value-card">
                <div className="value-icon">
                  <Icon name="heart" size={26} />
                </div>

                <h3>Our Values</h3>

                <p>
                  We focus on simplicity, accessibility, convenience
                  and creating meaningful connections through events.
                </p>
              </article>

            </div>
          </section>

          {/* Why Choose Us */}

          <section className="about-section">

            <div className="about-heading">
              <span className="eyebrow">Why EVENTOUS</span>
              <h2>What Makes Us Different?</h2>
              <p>
                Everything we build is focused on making event
                discovery and booking easier.
              </p>
            </div>

            <div className="value-grid">
              {values.map((value) => (
                <article className="value-card" key={value.title}>
                  <div className="value-icon">
                    <Icon name={value.icon} size={25} />
                  </div>

                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>

          </section>

          {/* Platform Highlights */}

          <section className="stats-grid">
            <div className="stat-item">
              <strong>01</strong>
              <span>Discover events</span>
            </div>

            <div className="stat-item">
              <strong>02</strong>
              <span>Choose your experience</span>
            </div>

            <div className="stat-item">
              <strong>03</strong>
              <span>Reserve your tickets</span>
            </div>
          </section>

          {/* Call to Action */}

          <section className="about-cta">
            <h2>Ready to Find Your Next Experience?</h2>

            <p>
              Explore upcoming events and discover something
              worth looking forward to.
            </p>

            <Link href="/events" className="accent-button">
              Explore Events <Icon name="arrow" />
            </Link>
          </section>

        </div>
      </div>

      {/* Footer */}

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
