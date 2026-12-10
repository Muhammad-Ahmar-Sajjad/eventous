
"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
.terms-page {
  min-height: 100vh;
  background: #ffffff;
  color: #172033;
  transition: background .25s ease, color .25s ease;
}

.terms-navbar {
  padding: 18px 6%;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  transition: background .25s ease, border-color .25s ease;
}

.terms-logo {
  color: #172033;
  font-size: 1.5rem;
  font-weight: 800;
  text-decoration: none;
}

.terms-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 65px 24px 90px;
  line-height: 1.8;
}

.terms-eyebrow {
  color: #b7790b;
  font-weight: 800;
  font-size: .85rem;
}

.terms-content h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  margin: 12px 0;
  line-height: 1.2;
}

.terms-content h2 {
  font-size: 1.25rem;
  font-weight: 800;
  margin: 30px 0 8px;
}

.terms-content p {
  color: #64748b;
  margin-bottom: 12px;
}

.terms-content a:not(.terms-back) {
  color: #b7790b;
  font-weight: 700;
  text-decoration: none;
}

.terms-content a:not(.terms-back):hover {
  text-decoration: underline;
}

.terms-back {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 22px;
  border-radius: 9px;
  background: #f5a524;
  color: #172033;
  font-weight: 800;
  text-decoration: none;
  transition: background .2s ease;
}

.terms-back:hover {
  background: #e99a12;
}

.terms-note {
  margin-top: 35px !important;
  font-size: .9rem;
}

/* Dark theme */

.terms-page[data-theme="dark"] {
  background: #090d16;
  color: #f3f6fb;
}

.terms-page[data-theme="dark"] .terms-navbar {
  background: #111827;
  border-bottom-color: #293449;
}

.terms-page[data-theme="dark"] .terms-logo {
  color: #f3f6fb;
}

.terms-page[data-theme="dark"] .terms-content h1,
.terms-page[data-theme="dark"] .terms-content h2 {
  color: #f3f6fb;
}

.terms-page[data-theme="dark"] .terms-content p {
  color: #a6b1c2;
}

.terms-page[data-theme="dark"] .terms-eyebrow,
.terms-page[data-theme="dark"] .terms-content a:not(.terms-back) {
  color: #f5a524;
}

.terms-page[data-theme="dark"] .terms-back {
  background: #f5a524;
  color: #172033;
}

.terms-page[data-theme="dark"] .terms-back:hover {
  background: #ffc15a;
}

@media (max-width: 620px) {
  .terms-content {
    padding: 40px 20px 65px;
  }
}
`;

export default function TermsPage() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    setTheme(savedTheme);
  }, []);

  return (
    <main
      className={`terms-page ${font.className}`}
      data-theme={theme}
    >
      <style>{pageStyles}</style>

      <nav className="terms-navbar">
        <Link href="/" className="terms-logo">
          EVENTOUS
        </Link>
      </nav>

      <section className="terms-content">
        <span className="terms-eyebrow">
          EVENTOUS POLICIES
        </span>

        <h1>Terms and Conditions</h1>

        <p>
          Welcome to EVENTOUS. By using our platform, you agree to the
          following terms and conditions.
        </p>

        <h2>1. About EVENTOUS</h2>
        <p>
          EVENTOUS is an event discovery and booking platform designed to
          help users explore events and access booking information. Platform
          features may change as the service develops.
        </p>

        <h2>2. User Accounts</h2>
        <p>
          Users are responsible for providing accurate information when
          creating an account and for keeping their login credentials
          confidential. You are responsible for activity carried out through
          your account.
        </p>

        <h2>3. Event Information</h2>
        <p>
          Event details, schedules, prices, venues, and availability may be
          provided by event organizers. Users should review event information
          carefully before making a booking.
        </p>

        <h2>4. Bookings and Payments</h2>
        <p>
          Booking and payment features may depend on the event and the
          services available on EVENTOUS. Any applicable booking conditions
          will be shown during the booking process.
        </p>

        <h2>5. Acceptable Use</h2>
        <p>
          Users must not misuse the platform, attempt unauthorized access,
          submit misleading information, or interfere with the experience of
          other users.
        </p>

        <h2>6. Changes to These Terms</h2>
        <p>
          EVENTOUS may update these terms as the platform and its features
          develop. Updated terms will be published on this page.
        </p>

        <h2>7. Contact</h2>
        <p>
          If you have questions about these terms, please contact us through
          our <Link href="/contact">Contact page</Link>.
        </p>

        <p className="terms-note">
          These are initial terms for the EVENTOUS project and should be
          reviewed before the platform is used as a live commercial service.
        </p>

        <Link href="/register" className="terms-back">
          Back to Registration
        </Link>
      </section>
    </main>
  );
}
