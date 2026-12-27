"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

/* ---------- Page styles ---------- */

const pageStyles = `

/* ---------- Base ---------- */

.terms-root {
  --tm-bg: #f1f5f9;
  --tm-text: #172033;
  --tm-muted: #526078;
  --tm-icon: #9a6009;
  --tm-accent: #f5a524;

  --tm-glass: rgba(255,255,255,.62);
  --tm-border: rgba(255,255,255,.85);
  --tm-highlight: rgba(255,255,255,.95);
  --tm-shadow: rgba(15,23,42,.09);
  --tm-rule: rgba(15,23,42,.12);
  --tm-hover: rgba(15,23,42,.055);

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--tm-bg);
  color: var(--tm-text);
  -webkit-font-smoothing: antialiased;
}

.terms-root *,
.terms-root *::before,
.terms-root *::after {
  box-sizing: border-box;
}

.terms-root main {
  flex: 1;
}

.terms-root a,
.terms-root button {
  -webkit-tap-highlight-color: transparent;
}

.terms-root main :focus-visible {
  outline: 2px solid var(--tm-text);
  outline-offset: 4px;
}

/* ---------- Main layout ---------- */

.tm-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 80px;
}

/* ---------- Hero ---------- */

.tm-hero {
  position: relative;
  overflow: hidden;
  padding: 82px 30px;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 24px;
  background: rgba(23,32,51,.96);
  color: #ffffff;
  text-align: center;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.12),
    0 16px 40px rgba(15,23,42,.16);
  animation: tmFadeUp .55s ease both;
}

.tm-hero-content {
  max-width: 840px;
  margin: 0 auto;
}

.tm-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 15px;
  color: #f5a524;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.tm-hero h1 {
  max-width: 800px;
  margin: 0 auto;
  color: #ffffff;
  font-size: clamp(36px,4.8vw,58px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.tm-hero h1 span {
  color: #f5a524;
}

.tm-hero p {
  max-width: 620px;
  margin: 22px auto 0;
  color: rgba(255,255,255,.82);
  font-size: 17px;
  font-weight: 450;
  line-height: 1.8;
  text-wrap: pretty;
}

/* ---------- Content layout ---------- */

.tm-layout {
  display: grid;
  grid-template-columns:
    minmax(245px,.8fr)
    minmax(0,2.2fr);
  align-items: start;
  gap: 28px;
  margin-top: 42px;
}

/* ---------- Glass surfaces ---------- */

.tm-sidebar,
.tm-document {
  min-width: 0;
  border: 1px solid var(--tm-border);
  border-radius: 24px;
  background: var(--tm-glass);

  -webkit-backdrop-filter: blur(22px) saturate(160%);
  backdrop-filter: blur(22px) saturate(160%);

  box-shadow:
    inset 0 1px 0 var(--tm-highlight),
    0 14px 36px -15px var(--tm-shadow);
}

/* ---------- Contents sidebar ---------- */

.tm-sidebar {
  position: sticky;
  top: 96px;
  padding: 26px 20px;
}

.tm-sidebar-heading {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 8px;
  margin-bottom: 20px;
}

.tm-sidebar-heading svg {
  color: var(--tm-icon);
  flex-shrink: 0;
}

.tm-sidebar-heading h2 {
  margin: 0;
  color: var(--tm-text);
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -.035em;
  line-height: 1.4;
}

.tm-contents {
  display: grid;
  gap: 5px;
}

.tm-contents a {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 45px;
  padding: 11px 10px;
  border: 1px solid transparent;
  border-radius: 12px;
  color: var(--tm-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  text-decoration: none;
  transition:
    background .2s ease,
    color .2s ease,
    border-color .2s ease;
}

.tm-contents a:hover {
  background: var(--tm-hover);
  color: var(--tm-text);
  border-color: var(--tm-rule);
}

.tm-contents-number {
  flex-shrink: 0;
  color: var(--tm-icon);
  font-size: 12px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.tm-sidebar-divider {
  height: 1px;
  margin: 22px 0;
  background: var(--tm-rule);
}

.tm-sidebar-help {
  padding: 0 8px;
}

.tm-sidebar-help h3 {
  margin: 0 0 8px;
  color: var(--tm-text);
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -.02em;
}

.tm-sidebar-help p {
  margin: 0 0 13px;
  color: var(--tm-muted);
  font-size: 14px;
  line-height: 1.7;
}

.tm-support-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--tm-icon);
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
}

.tm-support-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.tm-support-link svg {
  transition: transform .2s ease;
}

.tm-support-link:hover svg {
  transform: translateX(3px);
}

/* ---------- Main document ---------- */

.tm-document {
  padding: 40px;
}

.tm-document-intro {
  padding-bottom: 28px;
  border-bottom: 1px solid var(--tm-rule);
}

.tm-document-intro h2 {
  margin: 0;
  color: var(--tm-text);
  font-size: clamp(24px,3vw,30px);
  font-weight: 800;
  letter-spacing: -.04em;
  line-height: 1.35;
}

.tm-document-intro p {
  margin: 14px 0 0;
  color: var(--tm-muted);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.85;
}

.tm-document-intro strong {
  color: var(--tm-text);
  font-weight: 750;
}

.tm-date {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--tm-muted);
  font-size: 13px;
  font-weight: 600;
}

.tm-date svg {
  color: var(--tm-icon);
}

/* ---------- Individual terms ---------- */

.tm-section {
  padding: 30px 0;
  border-bottom: 1px solid var(--tm-rule);
  scroll-margin-top: 24px;
}

.tm-section:last-of-type {
  border-bottom: 0;
}

.tm-section-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 15px;
}

.tm-section-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(245,165,36,.22);
  border-radius: 14px;
  background: rgba(245,165,36,.13);
  color: var(--tm-icon);
}

.tm-section-heading h2 {
  margin: 0;
  color: var(--tm-text);
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -.03em;
  line-height: 1.4;
}

.tm-section p {
  margin: 0;
  color: var(--tm-muted);
  font-size: 15.5px;
  font-weight: 450;
  line-height: 1.9;
  text-wrap: pretty;
}

.tm-section p + p {
  margin-top: 13px;
}

.tm-section ul {
  display: grid;
  gap: 10px;
  margin: 16px 0 0;
  padding-left: 22px;
}

.tm-section li {
  padding-left: 5px;
  color: var(--tm-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.8;
}

.tm-section li::marker {
  color: var(--tm-icon);
}

.tm-section strong {
  color: var(--tm-text);
  font-weight: 750;
}

.tm-section a {
  color: var(--tm-icon);
  font-weight: 750;
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ---------- Payment notice ---------- */

.tm-notice {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  margin-top: 20px;
  padding: 18px;
  border: 1px solid rgba(245,165,36,.28);
  border-radius: 15px;
  background: rgba(245,165,36,.09);
}

.tm-notice > svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--tm-icon);
}

.tm-notice h3 {
  margin: 0 0 6px;
  color: var(--tm-text);
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -.015em;
}

.tm-notice p {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
}

/* ---------- Document actions ---------- */

.tm-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 12px;
  padding-top: 26px;
  border-top: 1px solid var(--tm-rule);
}

.tm-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 49px;
  padding: 13px 23px;
  border: 0;
  border-radius: 13px;
  background: #f5a524;
  color: #172033;
  font-size: 14px;
  font-weight: 800;
  line-height: 1.4;
  text-decoration: none;
  transition:
    background .22s ease,
    transform .22s ease,
    box-shadow .22s ease;
}

.tm-primary:hover {
  background: #ffb940;
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(245,165,36,.2);
}

.tm-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--tm-muted);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.tm-top:hover {
  color: var(--tm-text);
}

/* ---------- Footer ---------- */

.terms-root .footer {
  margin-top: auto;
  color: #ffffff;
}

.terms-root .footer-container {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 40px;
}

.terms-root .footer-brand .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.terms-root .footer-brand p {
  max-width: 280px;
  margin-top: 14px;
  color: rgba(255,255,255,.72);
  font-size: 15px;
  line-height: 1.8;
}

.terms-root .footer-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.terms-root .footer-column h4 {
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.015em;
}

.terms-root .footer-column a,
.terms-root .footer-column > span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255,255,255,.75);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
  overflow-wrap: anywhere;
  transition: color .2s ease;
}

.terms-root .footer-column a:hover {
  color: #f5a524;
}

.terms-root .footer-column svg {
  flex-shrink: 0;
}

.terms-root .footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255,255,255,.12);
  color: rgba(255,255,255,.68);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .terms-root {
  --tm-bg: #0b0f19;
  --tm-text: #f1f5f9;
  --tm-muted: #b0bdcd;
  --tm-icon: #f5b942;

  --tm-glass: rgba(25,34,50,.65);
  --tm-border: rgba(255,255,255,.12);
  --tm-highlight: rgba(255,255,255,.09);
  --tm-shadow: rgba(0,0,0,.35);
  --tm-rule: rgba(255,255,255,.12);
  --tm-hover: rgba(255,255,255,.08);
}

/* ---------- Animation ---------- */

@keyframes tmFadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---------- Responsive ---------- */

@media (max-width: 960px) {
  .terms-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }

  .tm-document {
    padding: 30px;
  }
}

@media (max-width: 850px) {
  .tm-layout {
    grid-template-columns: minmax(0,1fr);
    gap: 24px;
    margin-top: 32px;
  }

  .tm-sidebar {
    position: static;
  }

  .tm-contents {
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 6px;
  }

  .tm-sidebar-help,
  .tm-sidebar-divider {
    display: none;
  }
}

@media (max-width: 620px) {
  .tm-page {
    padding: 24px 16px 60px;
  }

  .tm-hero {
    padding: 58px 20px;
    border-radius: 20px;
  }

  .tm-hero h1 {
    font-size: clamp(31px,8vw,39px);
    line-height: 1.2;
  }

  .tm-hero p {
    margin-top: 18px;
    font-size: 15px;
  }

  .tm-eyebrow {
    margin-bottom: 12px;
    font-size: 11px;
  }

  .tm-layout {
    gap: 20px;
    margin-top: 26px;
  }

  .tm-sidebar,
  .tm-document {
    padding: 24px 19px;
    border-radius: 20px;
  }

  .tm-contents {
    grid-template-columns: minmax(0,1fr);
    gap: 3px;
  }

  .tm-sidebar-heading {
    margin-bottom: 15px;
  }

  .tm-contents a {
    min-height: 42px;
    padding: 10px;
  }

  .tm-document-intro h2 {
    font-size: 24px;
  }

  .tm-document-intro p {
    font-size: 15px;
  }

  .tm-section {
    padding: 25px 0;
  }

  .tm-section-heading {
    gap: 11px;
  }

  .tm-section-icon {
    width: 41px;
    height: 41px;
    border-radius: 12px;
  }

  .tm-section-heading h2 {
    font-size: 19px;
  }

  .tm-section p,
  .tm-section li {
    font-size: 15px;
  }

  .tm-notice {
    padding: 15px;
    gap: 10px;
  }

  .tm-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .tm-primary {
    width: 100%;
  }

  .tm-top {
    justify-content: center;
    padding: 10px;
  }
}

@media (max-width: 560px) {
  .terms-root .footer-container {
    grid-template-columns: minmax(0,1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }

  .terms-root .footer-bottom {
    font-size: 13px;
  }
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .tm-hero {
    animation: none;
  }

  .tm-primary,
  .tm-support-link svg {
    transition: none;
  }

  .tm-primary:hover,
  .tm-support-link:hover svg {
    transform: none;
  }
}

`;

/* ---------- Icons ---------- */

const iconPaths = {
  list:
    "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",

  platform:
    "M3 4h18v14H3zM8 22h8M12 18v4M3 8h18",

  user:
    "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  payment:
    "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  shield:
    "M12 22S4 18 4 10V5l8-3 8 3v5c0 8-8 12-8 12zM8 12l3 3 5-5",

  document:
    "M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h5",

  message:
    "M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h6",

  arrow:
    "M5 12h14M13 6l6 6-6 6",

  back:
    "M19 12H5M11 6l-6 6 6 6",

  up:
    "M12 19V5M6 11l6-6 6 6",

  info:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 11v6M12 7h.01",

  pin:
    "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

/* ---------- Terms content ---------- */

const terms = [
  {
    id: "about",
    title: "About Eventous",
    icon: "platform",
    description:
      "Eventous is an event discovery and ticket booking platform that helps people across Pakistan explore events, review event details and submit ticket reservations.",
  },
  {
    id: "accounts",
    title: "User Accounts",
    icon: "user",
    description:
      "You are responsible for providing accurate information when creating an account and keeping your login credentials confidential.",
    points: [
      "Provide accurate contact and account information.",
      "Keep your password private.",
      "Report any unauthorized account activity through our contact page.",
    ],
  },
  {
    id: "events",
    title: "Event Information",
    icon: "calendar",
    description:
      "Event listings may include dates, locations, ticket prices and other information provided by organizers. Please review these details before submitting a booking.",
  },
  {
    id: "payments",
    title: "Bookings and Payments",
    icon: "payment",
    description:
      "Ticket prices are displayed in Pakistani rupees (PKR). Review the event, ticket quantity and total amount before proceeding to checkout.",
    notice:
      "Eventous currently uses Safepay Sandbox for payment demonstrations. No real money is collected, and test bookings do not guarantee admission to an event.",
  },
  {
    id: "cancellations",
    title: "Cancellations and Refunds",
    icon: "ticket",
    description:
      "The current demonstration environment does not process real payments or monetary refunds. For questions about a test reservation or cancellation, contact our support team with your booking ID.",
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    icon: "shield",
    description:
      "Please use Eventous responsibly and respect the privacy and experience of other users.",
    points: [
      "Do not attempt to access another user’s account or private information.",
      "Do not submit misleading information or fraudulent reservations.",
      "Do not interfere with the platform or its normal operation.",
    ],
  },
  {
    id: "updates",
    title: "Changes to These Terms",
    icon: "document",
    description:
      "These terms may be updated as Eventous introduces new features or changes its services. The latest version will be published on this page.",
  },
  {
    id: "contact",
    title: "Contact and Support",
    icon: "message",
    description:
      "If you have questions about these terms, your account or a booking, you can reach our team through the contact page.",
  },
];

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
          d="M20 14.5l1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9-3.9-1.6 3.9-1.6z"
          fill="#f5a524"
        />
      </svg>

      <span>Eventous</span>
    </Link>
  );
}

/* ---------- Footer ---------- */

function Footer({ authState }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Logo />

          <p>
            Discover, book and enjoy events that are worth
            remembering.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>

          <Link href="/events">All events</Link>

          <Link href="/about">About us</Link>

          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          {authState === "guest" ? (
            <>
              <h4>Account</h4>

              <Link href="/login">Log in</Link>

              <Link href="/register">Register</Link>
            </>
          ) : (
            <>
              <h4>Information</h4>

              <Link href="/terms" aria-current="page">
                Terms & Conditions
              </Link>

              <Link href="/contact">Get help</Link>
            </>
          )}
        </div>

        <div className="footer-column">
          <h4>Get in touch</h4>

          <Link href="/contact">
            <Icon name="message" size={18} />
            Send a message
          </Link>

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
  );
}

/* ---------- Table of contents ---------- */

function TableOfContents() {
  return (
    <aside className="tm-sidebar">
      <div className="tm-sidebar-heading">
        <Icon name="list" size={23} />

        <h2>On this page</h2>
      </div>

      <nav
        className="tm-contents"
        aria-label="Terms and conditions sections"
      >
        {terms.map((term, index) => (
          <a
            key={term.id}
            href={`#${term.id}`}
          >
            <span className="tm-contents-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            {term.title}
          </a>
        ))}
      </nav>

      <div className="tm-sidebar-divider" />

      <div className="tm-sidebar-help">
        <h3>Need help?</h3>

        <p>
          Contact our team if you have any questions.
        </p>

        <Link
          href="/contact"
          className="tm-support-link"
        >
          Contact support

          <Icon name="arrow" size={17} />
        </Link>
      </div>
    </aside>
  );
}

/* ---------- Terms sections ---------- */

function TermsSection({ term, number }) {
  return (
    <section
      className="tm-section"
      id={term.id}
      aria-labelledby={`heading-${term.id}`}
    >
      <div className="tm-section-heading">
        <div className="tm-section-icon">
          <Icon name={term.icon} size={23} />
        </div>

        <h2 id={`heading-${term.id}`}>
          {number}. {term.title}
        </h2>
      </div>

      <p>{term.description}</p>

      {term.points && (
        <ul>
          {term.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {term.notice && (
        <div className="tm-notice">
          <Icon name="info" size={21} />

          <div>
            <h3>Payment information</h3>

            <p>{term.notice}</p>
          </div>
        </div>
      )}

      {term.id === "contact" && (
        <p>
          <Link href="/contact">
            Visit our Contact page
          </Link>
        </p>
      )}
    </section>
  );
}

/* ---------- Main page ---------- */

export default function TermsPage() {
  const [authState, setAuthState] = useState("loading");

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      setAuthState(
        session?.user ? "authenticated" : "guest"
      );
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div
      className={`${font.className} terms-root`}
      id="terms-top"
    >
      <style>{pageStyles}</style>

      {/* Shared navbar */}

      <Navbar />

      <main className="tm-page">
        {/* Hero */}

        <header className="tm-hero">
          <div className="tm-hero-content">
            <span className="tm-eyebrow">
              Eventous Policies
            </span>

            <h1>
              Terms and <span>Conditions.</span>
            </h1>

            <p>
              Please review these terms before creating an
              account, booking tickets or using Eventous.
            </p>
          </div>
        </header>

        {/* Terms content */}

        <div className="tm-layout">
          <TableOfContents />

          <article
            className="tm-document"
            aria-labelledby="terms-heading"
          >
            <header className="tm-document-intro">
              <h2 id="terms-heading">
                Welcome to Eventous
              </h2>

              <p>
                By using <strong>Eventous</strong>, you agree
                to these Terms and Conditions. Please read
                them carefully before continuing.
              </p>

              <div className="tm-date">
                <Icon name="calendar" size={17} />

                Last updated December 27, 2026
              </div>
            </header>

            {terms.map((term, index) => (
              <TermsSection
                key={term.id}
                term={term}
                number={index + 1}
              />
            ))}

            <div className="tm-actions">
              {authState === "guest" ? (
                <Link
                  href="/register"
                  className="tm-primary"
                >
                  <Icon name="back" size={18} />
                  Back to Registration
                </Link>
              ) : (
                <Link
                  href="/events"
                  className="tm-primary"
                >
                  Explore Events
                  <Icon name="arrow" size={18} />
                </Link>
              )}

              <a href="#terms-top" className="tm-top">
                Back to top
                <Icon name="up" size={17} />
              </a>
            </div>
          </article>
        </div>
      </main>

      {/* Footer */}

      <Footer authState={authState} />
    </div>
  );
}