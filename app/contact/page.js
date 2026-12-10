"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
/* ---------- Navbar (glass, readable in light + dark) ---------- */

.navbar {
  background: rgba(255, 255, 255, 0.72) !important;
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border-bottom: 1px solid rgba(203, 213, 225, 0.8) !important;
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
}

.navbar .logo span,
.nav-links a,
.login-link {
  color: #172033 !important;
}

.nav-links a:hover,
.login-link:hover {
  color: #475569 !important;
}

.nav-links a.is-current { color: #172033 !important; }

/* No coloured flash on click / tap, and no yellow autofill */
.navbar a,
.navbar button,
.contact-page a,
.contact-page button,
.contact-page input,
.contact-page select,
.contact-page textarea {
  -webkit-tap-highlight-color: transparent;
}

.contact-field input:-webkit-autofill,
.contact-field input:-webkit-autofill:hover,
.contact-field input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
  -webkit-text-fill-color: #172033 !important;
  caret-color: #172033;
}
.nav-links a.is-current::after { transform: scaleX(1); }

.menu-toggle { color: #172033; }

.nav-links.nav-open {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.logo svg rect { fill: #172033; }

/* Replace the global yellow focus outline with a neutral one */
main :focus-visible {
  outline: 2px solid #172033;
  outline-offset: 3px;
}

html[data-theme="dark"] main :focus-visible {
  outline-color: #f8fafc;
}

/* ---------- Page background (flat, same as Explore Events) ---------- */

.browse-area { background: #f1f5f9; }

.contact-page { padding-top: 36px; padding-bottom: 80px; }

.contact-hero {
  padding: 65px 24px;
  border-radius: var(--radius);
  background: rgba(23, 32, 51, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    0 16px 40px rgba(15, 23, 42, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #ffffff;
  text-align: center;
  animation: fadeUp .7s ease both;
}

.contact-hero .eyebrow { color: #f5a524; }

.contact-hero h1 {
  margin-top: 12px;
  color: #ffffff;
  font-size: clamp(36px, 5vw, 52px);
  font-weight: 800;
  line-height: 1.15;
}

.contact-hero p {
  max-width: 620px;
  margin: 14px auto 0;
  color: rgba(255,255,255,.8);
  line-height: 1.8;
}

.contact-info-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 36px;
}

/* ---------- Glass cards ---------- */

.contact-info-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  color: #172033;
  box-shadow:
    0 8px 28px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  transition: transform .25s, border-color .25s, box-shadow .25s;
}

.contact-info-card:hover {
  transform: translateY(-5px);
  border-color: rgba(23, 32, 51, 0.35);
  box-shadow:
    0 16px 36px rgba(15, 23, 42, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.contact-info-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  border-radius: 13px;
  background: rgba(245, 165, 36, 0.16);
  color: #d99a20;
}

.contact-info-card h3 {
  color: #172033;
  font-size: var(--text-base);
  font-weight: 800;
}

.contact-info-card p, .contact-info-card a {
  display: block;
  margin-top: 5px;
  color: #64748b;
  font-size: var(--text-sm);
}

.contact-info-card a:hover { color: #172033; }

.contact-content {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(280px, 1fr);
  align-items: start;
  gap: 24px;
  margin-top: 42px;
}

.contact-panel {
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  color: #172033;
  box-shadow:
    0 8px 28px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.contact-panel h2 {
  margin-bottom: 10px;
  color: #172033;
  font-size: var(--text-xl);
  font-weight: 800;
}

.contact-panel > p {
  margin-bottom: 24px;
  color: #64748b;
  font-size: var(--text-sm);
  line-height: 1.8;
}

.contact-field {
  display: block;
  margin-bottom: 18px;
  color: #172033;
  font-weight: 700;
}

.contact-field input, .contact-field textarea, .contact-field select {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 13px 15px;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: #172033;
  font: inherit;
  font-weight: 400;
  transition: border-color .25s, box-shadow .25s, background .25s;
}

.contact-field input:hover,
.contact-field textarea:hover,
.contact-field select:hover { border-color: #94a3b8; }

.contact-field input::placeholder,
.contact-field textarea::placeholder { color: #94a3b8; }

.contact-field textarea { min-height: 145px; resize: vertical; }

.contact-field input:focus,
.contact-field textarea:focus,
.contact-field select:focus {
  outline: none;
  border-color: #172033;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: none;
}

.contact-form .accent-button { width: 100%; }

.contact-note {
  margin-top: 12px;
  color: #64748b;
  font-size: var(--text-sm);
  text-align: center;
}

.contact-side {
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius);
  background: rgba(23, 32, 51, 0.94);
  box-shadow:
    0 16px 40px rgba(15, 23, 42, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.contact-side h2 {
  color: #ffffff;
  font-size: var(--text-xl);
  font-weight: 800;
}

.contact-side > p {
  margin-top: 12px;
  color: rgba(255,255,255,.72);
  font-size: var(--text-sm);
  line-height: 1.8;
}

.contact-side-item {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  margin-top: 26px;
}

.contact-side-item .icon {
  flex-shrink: 0;
  margin-top: 2px;
  color: #f5a524;
}

.contact-side-item strong { display: block; color: #ffffff; font-size: var(--text-sm); }

.contact-side-item span {
  display: block;
  margin-top: 5px;
  color: rgba(255,255,255,.7);
  font-size: var(--text-sm);
}

.contact-side-divider {
  height: 1px;
  margin: 28px 0;
  background: rgba(255,255,255,.15);
}

.contact-side .side-message {
  padding: 17px;
  border: 1px solid rgba(255,255,255,.16);
  border-radius: 12px;
  background: rgba(255,255,255,.07);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: rgba(255,255,255,.8);
  font-size: var(--text-sm);
  line-height: 1.8;
}

.contact-success {
  padding: 40px 20px;
  text-align: center;
  animation: popIn .5s ease both;
}

.contact-success-mark {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: #dcfce7;
  color: #15803d;
}

.contact-success h2 {
  color: #172033;
  font-size: var(--text-heading);
  font-weight: 800;
}

.contact-success p {
  max-width: 440px;
  margin: 12px auto 24px;
  color: #64748b;
  line-height: 1.8;
}

/* ---------- Dark mode ---------- */

html[data-theme="dark"] .browse-area { background: #0b1220; }

html[data-theme="dark"] .navbar {
  background: rgba(17, 28, 48, 0.68) !important;
  border-color: rgba(148, 163, 184, 0.2) !important;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
}

html[data-theme="dark"] .navbar .logo span,
html[data-theme="dark"] .nav-links a,
html[data-theme="dark"] .login-link,
html[data-theme="dark"] .menu-toggle {
  color: #f8fafc !important;
}

html[data-theme="dark"] .nav-links a:hover,
html[data-theme="dark"] .login-link:hover {
  color: #cbd5e1 !important;
}

html[data-theme="dark"] .nav-links a.is-current { color: #ffffff !important; }

html[data-theme="dark"] .contact-field input:-webkit-autofill,
html[data-theme="dark"] .contact-field input:-webkit-autofill:hover,
html[data-theme="dark"] .contact-field input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #0f172a inset !important;
  -webkit-text-fill-color: #f8fafc !important;
  caret-color: #f8fafc;
}

html[data-theme="dark"] .nav-links.nav-open {
  background: rgba(17, 28, 48, 0.96);
}

html[data-theme="dark"] .contact-page,
html[data-theme="dark"] .contact-page h1,
html[data-theme="dark"] .contact-page h2,
html[data-theme="dark"] .contact-page h3 {
  color: #f8fafc;
}

html[data-theme="dark"] .contact-info-card,
html[data-theme="dark"] .contact-panel {
  background: rgba(23, 32, 51, 0.6);
  border-color: rgba(148, 163, 184, 0.22);
  color: #f8fafc;
  box-shadow:
    0 8px 28px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

html[data-theme="dark"] .contact-info-card h3,
html[data-theme="dark"] .contact-panel h2,
html[data-theme="dark"] .contact-success h2,
html[data-theme="dark"] .contact-field {
  color: #f8fafc;
}

html[data-theme="dark"] .contact-info-card p,
html[data-theme="dark"] .contact-info-card a,
html[data-theme="dark"] .contact-panel > p,
html[data-theme="dark"] .contact-note,
html[data-theme="dark"] .contact-success p {
  color: #cbd5e1;
}

html[data-theme="dark"] .contact-field input,
html[data-theme="dark"] .contact-field textarea,
html[data-theme="dark"] .contact-field select {
  background: rgba(15, 23, 42, 0.6);
  border-color: rgba(148, 163, 184, 0.35);
  color: #f8fafc;
}

html[data-theme="dark"] .contact-field input:hover,
html[data-theme="dark"] .contact-field textarea:hover,
html[data-theme="dark"] .contact-field select:hover {
  border-color: rgba(148, 163, 184, 0.6);
}

html[data-theme="dark"] .contact-field input:focus,
html[data-theme="dark"] .contact-field textarea:focus,
html[data-theme="dark"] .contact-field select:focus {
  outline: none;
  border-color: rgba(203, 213, 225, 0.85);
  background: rgba(15, 23, 42, 0.85);
  box-shadow: none;
}

html[data-theme="dark"] .contact-field input::placeholder,
html[data-theme="dark"] .contact-field textarea::placeholder {
  color: #94a3b8;
}

html[data-theme="dark"] .contact-field select option {
  background: #0f172a;
  color: #f8fafc;
}

html[data-theme="dark"] .contact-info-icon {
  background: rgba(245, 165, 36, 0.14);
  color: #f5a524;
}

html[data-theme="dark"] .contact-info-card:hover {
  border-color: rgba(203, 213, 225, 0.5);
}

html[data-theme="dark"] .contact-info-card a:hover { color: #ffffff; }

html[data-theme="dark"] .contact-hero,
html[data-theme="dark"] .contact-side {
  background: rgba(11, 18, 32, 0.8);
  border-color: rgba(148, 163, 184, 0.22);
}

html[data-theme="dark"] .footer {
  color: #cbd5e1;
}

html[data-theme="dark"] .footer h4,
html[data-theme="dark"] .footer a,
html[data-theme="dark"] .footer-brand .logo span {
  color: #f8fafc;
}

html[data-theme="dark"] .footer-bottom { border-color: #334155; }

@media (max-width: 850px) {
  .contact-info-grid { grid-template-columns: 1fr; }
  .contact-content { grid-template-columns: 1fr; }
}

@media (max-width: 620px) {
  .contact-page { padding-top: 20px; }
  .contact-hero { padding: 50px 20px; }
  .contact-panel, .contact-side { padding: 22px; }
}

/* Fallback when backdrop-filter is not supported */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .navbar,
  .contact-info-card,
  .contact-panel {
    background: rgba(255, 255, 255, 0.96) !important;
  }

  html[data-theme="dark"] .navbar,
  html[data-theme="dark"] .contact-info-card,
  html[data-theme="dark"] .contact-panel {
    background: rgba(23, 32, 51, 0.96) !important;
  }
}
`;

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const iconPaths = {
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.9L7.7 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.9-.6l3 .5a2 2 0 0 1 2.1 2.4z",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 7v5l3 2",
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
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
          d="M20 14.5l1.6 3.9 3.9 1.6-3.9 1.6L20 25.5l-1.6-3.9-3.9-1.6 3.9-1.6z"
          fill="#f5a524"
        />
      </svg>
      <span>Eventous</span>
    </Link>
  );
}

const contactInfo = [
  {
    icon: "mail",
    title: "Email Us",
    value: "hello@eventous.com",
    href: "mailto:hello@eventous.com"
  },
  {
    icon: "phone",
    title: "Call Us",
    value: "Contact information coming soon",
    href: null
  },
  {
    icon: "pin",
    title: "Our Location",
    value: "Pakistan",
    href: null
  }
];

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  useEffect(() => {
    if (submitted) {
      panelRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }, [submitted]);

  const updateForm = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    setSubmitted(false);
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
                className={link.href === "/contact" ? "is-current" : undefined}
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
        <div className="section-container contact-page">

          <section className="contact-hero">
            <span className="eyebrow">We would love to hear from you</span>

            <h1>Let's Start a Conversation</h1>

            <p>
              Have a question, suggestion or need help with an event?
              Send us a message and let us know how we can help.
            </p>
          </section>

          <section className="contact-info-grid">
            {contactInfo.map((info) => (
              <article className="contact-info-card" key={info.title}>
                <div className="contact-info-icon">
                  <Icon name={info.icon} size={23} />
                </div>

                <div>
                  <h3>{info.title}</h3>

                  {info.href ? (
                    <a href={info.href}>{info.value}</a>
                  ) : (
                    <p>{info.value}</p>
                  )}
                </div>
              </article>
            ))}
          </section>

          <section className="contact-content">

            <div className="contact-panel" ref={panelRef}>

              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success-mark">
                    <Icon name="check" size={40} />
                  </div>

                  <h2>Message Submitted!</h2>

                  <p>
                    Thank you, {formData.name}. Your demo message has
                    been submitted successfully. Our contact system
                    will be connected to the backend later.
                  </p>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={resetForm}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2>Send Us a Message</h2>

                  <p>
                    Fill in the details below. All fields are required.
                  </p>

                  <form className="contact-form" onSubmit={handleSubmit}>

                    <label className="contact-field">
                      Full Name

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={updateForm}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                      />
                    </label>

                    <label className="contact-field">
                      Email Address

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={updateForm}
                        placeholder="Enter your email address"
                        autoComplete="email"
                        required
                      />
                    </label>

                    <label className="contact-field">
                      Subject

                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={updateForm}
                        required
                      >
                        <option value="" disabled>Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Booking Support">Booking Support</option>
                        <option value="Event Organizer">Event Organizer</option>
                        <option value="Technical Issue">Technical Issue</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Other">Other</option>
                      </select>
                    </label>

                    <label className="contact-field">
                      Your Message

                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={updateForm}
                        placeholder="Write your message here..."
                        minLength={10}
                        required
                      />
                    </label>

                    <button type="submit" className="accent-button">
                      Send Message <Icon name="arrow" />
                    </button>

                    <p className="contact-note">
                      Demo form only. Messages are not stored yet.
                    </p>

                  </form>
                </>
              )}

            </div>

            <aside className="contact-side">
              <h2>Get in Touch</h2>

              <p>
                Whether you are attending an event or organizing one,
                we want to make your experience easier.
              </p>

              <div className="contact-side-item">
                <Icon name="mail" size={21} />
                <div>
                  <strong>Email Support</strong>
                  <span>hello@eventous.com</span>
                </div>
              </div>

              <div className="contact-side-item">
                <Icon name="clock" size={21} />
                <div>
                  <strong>Response Time</strong>
                  <span>Response information coming soon</span>
                </div>
              </div>

              <div className="contact-side-item">
                <Icon name="pin" size={21} />
                <div>
                  <strong>Location</strong>
                  <span>Pakistan</span>
                </div>
              </div>

              <div className="contact-side-divider"></div>

              <div className="contact-side-item">
                <Icon name="check" size={21} />
                <div>
                  <strong>How Can We Help?</strong>
                  <span>Bookings, events, suggestions and general questions.</span>
                </div>
              </div>

              <div className="contact-side-divider"></div>

              <div className="side-message">
                Your feedback helps us improve Eventous and build
                a better event experience for everyone.
              </div>
            </aside>

          </section>

        </div>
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