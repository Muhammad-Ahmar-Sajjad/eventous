
"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
.nav-links a.is-current { color: var(--blue); }
.nav-links a.is-current::after { transform: scaleX(1); }

.booking-page {
  padding-top: 28px;
  padding-bottom: 72px;
}

.booking-heading {
  margin: 24px 0 32px;
  text-align: center;
  animation: fadeUp 0.7s ease both;
}

.booking-heading h1 {
  margin-top: 6px;
  color: #172033;
  font-size: var(--text-heading);
  font-weight: 800;
  line-height: 1.2;
}

.booking-heading p {
  margin-top: 8px;
  color: #64748b;
}

.booking-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}

.panel {
  padding: 28px;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius);
  background: #ffffff;
  color: #172033;
  box-shadow: 0 8px 26px rgba(23,32,51,.07);
}

.panel h2 {
  margin-bottom: 18px;
  color: #172033;
  font-size: var(--text-xl);
  font-weight: 800;
}

.field {
  display: block;
  margin-bottom: 18px;
  color: #172033;
  font-weight: 700;
}

.field input {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 13px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #ffffff;
  color: #172033;
  font-weight: 400;
  transition: border-color .2s, box-shadow .2s;
}

.field input::placeholder {
  color: #94a3b8;
}

.field input:focus {
  outline: 3px solid rgba(245,165,36,.2);
  border-color: #f5a524;
}

.tickets-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  margin-bottom: 24px;
  padding-top: 22px;
  border-top: 2px dashed #e2e8f0;
}

.tickets-row h2 {
  width: 100%;
  margin: 0;
}

.tickets-row strong {
  min-width: 28px;
  color: #172033;
  text-align: center;
  font-size: var(--text-xl);
}

.tickets-row small {
  color: #64748b;
  font-size: var(--text-sm);
}

.step-button {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
  color: #172033;
  transition: background .2s, border-color .2s;
}

.step-button:hover:not(:disabled) {
  background: #fff4df;
  border-color: #f5a524;
}

.step-button:disabled {
  opacity: .4;
  cursor: not-allowed;
}

.booking-form .accent-button {
  width: 100%;
  white-space: normal;
}

.booking-form .accent-button:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.demo-note {
  margin-top: 12px;
  color: #64748b;
  text-align: center;
  font-size: var(--text-sm);
}

.booking-error {
  margin: 0 0 18px;
  padding: 13px 15px;
  border: 1px solid #fecaca;
  border-radius: 10px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: var(--text-sm);
  line-height: 1.6;
}

.booking-error a {
  color: #1d4ed8;
  font-weight: 800;
  text-decoration: underline;
}

.summary h3 {
  margin-bottom: 12px;
  color: #172033;
  font-size: var(--text-lg);
  font-weight: 800;
}

.summary-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  color: #64748b;
}

.summary-meta .icon {
  flex-shrink: 0;
  color: #b7791f;
}

.summary-lines {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px dashed #e2e8f0;
}

.summary-lines div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  color: #64748b;
}

.summary-lines dd {
  color: #172033;
  font-weight: 700;
  text-align: right;
}

.summary-lines .total {
  margin: 16px 0 0;
  color: #172033;
  font-size: var(--text-xl);
  font-weight: 800;
}

.summary-lines .total dd {
  color: #b7791f;
  font-weight: 800;
}

.success {
  max-width: 560px;
  margin: 24px auto 0;
  text-align: center;
  animation: popIn .5s ease both;
}

.success-mark {
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: #dcfce7;
  color: #15803d;
  animation: heartPop .6s .4s ease;
}

.success h1 {
  color: #172033;
  font-size: var(--text-heading);
  font-weight: 800;
  line-height: 1.2;
}

.success > p {
  margin-top: 10px;
  color: #64748b;
}

.success .summary-lines {
  margin: 24px 0;
  text-align: left;
}

.not-found {
  padding: 100px 24px;
  text-align: center;
}

.not-found h1 {
  margin-bottom: 24px;
  color: #172033;
  font-size: var(--text-heading);
  font-weight: 800;
}

:root[data-theme="dark"] .browse-area {
  background: #0b0f19;
  color: #f1f5f9;
}

:root[data-theme="dark"] .booking-heading h1,
:root[data-theme="dark"] .panel,
:root[data-theme="dark"] .panel h2,
:root[data-theme="dark"] .field,
:root[data-theme="dark"] .tickets-row strong,
:root[data-theme="dark"] .summary h3,
:root[data-theme="dark"] .summary-lines dd,
:root[data-theme="dark"] .summary-lines .total,
:root[data-theme="dark"] .success h1,
:root[data-theme="dark"] .not-found h1 {
  color: #f1f5f9;
}

:root[data-theme="dark"] .booking-heading p,
:root[data-theme="dark"] .demo-note,
:root[data-theme="dark"] .summary-meta,
:root[data-theme="dark"] .summary-lines div,
:root[data-theme="dark"] .success > p,
:root[data-theme="dark"] .tickets-row small {
  color: #a1aab9;
}

:root[data-theme="dark"] .panel {
  background: #151c2a;
  border-color: #303b4d;
  box-shadow: 0 8px 26px rgba(0,0,0,.2);
}

:root[data-theme="dark"] .field input {
  background: #0e1522;
  border-color: #39465a;
  color: #f1f5f9;
}

:root[data-theme="dark"] .field input::placeholder {
  color: #778397;
}

:root[data-theme="dark"] .field input:focus {
  border-color: #f5a524;
  outline-color: rgba(245,165,36,.2);
}

:root[data-theme="dark"] .tickets-row {
  border-color: #39465a;
}

:root[data-theme="dark"] .step-button {
  background: #202b3d;
  border-color: #39465a;
  color: #f1f5f9;
}

:root[data-theme="dark"] .step-button:hover:not(:disabled) {
  background: #302817;
  border-color: #f5a524;
}

:root[data-theme="dark"] .summary-lines {
  border-color: #39465a;
}

:root[data-theme="dark"] .summary-lines .total dd,
:root[data-theme="dark"] .summary-meta .icon {
  color: #f5a524;
}

:root[data-theme="dark"] .booking-error {
  background: #351b22;
  border-color: #7f1d1d;
  color: #fecaca;
}

:root[data-theme="dark"] .booking-error a {
  color: #93c5fd;
}

:root[data-theme="dark"] .navbar {
  background: #101725;
  border-color: #293548;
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

@media (max-width: 900px) {
  .booking-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 620px) {
  .panel {
    padding: 20px;
  }
}
`;

const events = [
  {
    id: 1,
    title: "Future Tech Summit 2026",
    date: "December 15, 2026",
    location: "Lahore, Pakistan",
    price: 2500
  },
  {
    id: 2,
    title: "The Grand Music Festival",
    date: "December 20, 2026",
    location: "Islamabad, Pakistan",
    price: 1500
  },
  {
    id: 3,
    title: "Business Leaders Conference",
    date: "December 25, 2026",
    location: "Karachi, Pakistan",
    price: 3000
  }
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const iconPaths = {
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14",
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

const rupees = (amount) => `Rs. ${amount.toLocaleString("en-PK")}`;

export default function BookingClient({ id }) {
  const event = events.find((item) => item.id === Number(id));

  const [menuOpen, setMenuOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const total = event ? event.price * quantity : 0;

  const updateCustomer = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!event || submitting) return;

    setSubmitting(true);
    setBookingError("");
    setNeedsLogin(false);

    try {
      const {
        data: { session },
        error: sessionError
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw sessionError;
      }

      if (!session?.user) {
        setNeedsLogin(true);
        setBookingError(
          "Please log in to your Eventous account before confirming your booking."
        );
        return;
      }

      const user = session.user;

      const { data, error } = await supabase
        .from("bookings")
        .insert({
          user_id: user.id,
          event_id: event.id,
          quantity: quantity,
          total_price: total,
          status: "pending",
          customer_name: customer.name.trim(),
          customer_email: customer.email.trim(),
          customer_phone: customer.phone.trim()
        })
        .select("id")
        .single();

      if (error) {
        throw error;
      }

      setBookingId(data.id);
      setConfirmed(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Booking error:", error);
      setBookingError(
        error.message || "Your booking could not be saved. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Full name",
      type: "text",
      placeholder: "Enter your full name",
      autoComplete: "name"
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      placeholder: "Enter your email",
      autoComplete: "email"
    },
    {
      name: "phone",
      label: "Phone number",
      type: "tel",
      placeholder: "03XX XXXXXXX",
      autoComplete: "tel",
      pattern: "[0-9+ \\-]{10,16}"
    },
  ];

  const loginUrl = `/login?next=${encodeURIComponent(`/booking/${event?.id || id}`)}`;

  const renderContent = () => {
    if (!event) {
      return (
        <div className="not-found">
          <h1>Event not found</h1>
          <Link href="/events" className="primary-button">
            Explore events
          </Link>
        </div>
      );
    }

    if (confirmed) {
      return (
        <section className="section-container booking-page">
          <div className="panel success">
            <div className="success-mark">
              <Icon name="check" size={44} />
            </div>

            <h1>Booking submitted!</h1>

            <p>
              Thank you, {customer.name}. Your booking for {event.title} has
              been successfully saved.
            </p>

            <dl className="summary-lines">
              <div>
                <dt>Booking ID</dt>
                <dd>#{bookingId}</dd>
              </div>
              <div>
                <dt>Event</dt>
                <dd>{event.title}</dd>
              </div>
              <div>
                <dt>Tickets</dt>
                <dd>{quantity}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pending</dd>
              </div>
              <div className="total">
                <dt>Total</dt>
                <dd>{rupees(total)}</dd>
              </div>
            </dl>

            <Link href="/events" className="primary-button">
              Explore more events <Icon name="arrow" />
            </Link>
          </div>
        </section>
      );
    }

    return (
      <section className="section-container booking-page">
        <Link href={`/events/${event.id}`} className="text-link">
          <Icon name="back" /> Back to event
        </Link>

        <div className="booking-heading">
          <span className="eyebrow">Reserve your spot</span>
          <h1>Book your tickets</h1>
          <p>Fill in your details below to reserve your tickets.</p>
        </div>

        <div className="booking-grid">
          <form className="panel booking-form" onSubmit={handleBooking}>
            <h2>Your information</h2>

            {fields.map(({ label, ...input }) => (
              <label className="field" key={input.name}>
                {label}
                <input
                  {...input}
                  required
                  value={customer[input.name]}
                  onChange={updateCustomer}
                />
              </label>
            ))}

            {bookingError && (
              <div className="booking-error" role="alert">
                {bookingError}
                {needsLogin && (
                  <>
                    {" "}
                    <Link href={loginUrl}>Log in here</Link>
                  </>
                )}
              </div>
            )}

            <div className="tickets-row">
              <h2>Number of tickets</h2>

              <button
                type="button"
                className="step-button"
                aria-label="Remove one ticket"
                disabled={quantity === 1 || submitting}
                onClick={() => setQuantity(quantity - 1)}
              >
                <Icon name="minus" />
              </button>

              <strong aria-live="polite">{quantity}</strong>

              <button
                type="button"
                className="step-button"
                aria-label="Add one ticket"
                disabled={quantity === 10 || submitting}
                onClick={() => setQuantity(quantity + 1)}
              >
                <Icon name="plus" />
              </button>

              <small>Maximum 10 tickets</small>
            </div>

            <button
              type="submit"
              className="accent-button"
              disabled={submitting}
            >
              {submitting
                ? "Saving booking..."
                : `Confirm booking: ${rupees(total)}`}
            </button>

            <p className="demo-note">
              Your booking will be saved to your account. No payment will be collected.
            </p>
          </form>

          <aside className="panel summary">
            <h2>Booking summary</h2>
            <h3>{event.title}</h3>

            <p className="summary-meta">
              <Icon name="calendar" /> {event.date}
            </p>

            <p className="summary-meta">
              <Icon name="pin" /> {event.location}
            </p>

            <dl className="summary-lines">
              <div>
                <dt>Ticket price</dt>
                <dd>{rupees(event.price)}</dd>
              </div>
              <div>
                <dt>Quantity</dt>
                <dd>{quantity}</dd>
              </div>
              <div className="total">
                <dt>Total</dt>
                <dd>{rupees(total)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    );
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
                className={
                  link.href === "/events" ? "is-current" : undefined
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link href={loginUrl} className="mobile-only">
              Log in
            </Link>

            <Link href="/register" className="mobile-only">
              Get started
            </Link>
          </div>

          <div className="nav-actions">
            <Link href={loginUrl} className="login-link">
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
        {renderContent()}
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
