"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

/* ---------- Event data ---------- */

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

/* ---------- Page styles ---------- */

const pageStyles = `

/* ---------- Base ---------- */

.booking-root {
  --bk-bg: #f1f5f9;
  --bk-text: #172033;
  --bk-muted: #526078;
  --bk-accent: #f5a524;
  --bk-icon: #9a6009;

  --bk-glass: rgba(255,255,255,.62);
  --bk-border: rgba(255,255,255,.85);
  --bk-highlight: rgba(255,255,255,.95);
  --bk-shadow: rgba(15,23,42,.09);
  --bk-rule: rgba(15,23,42,.12);

  --bk-button: #172033;
  --bk-button-hover: #2c3b54;
  --bk-button-text: #ffffff;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bk-bg);
  color: var(--bk-text);
  -webkit-font-smoothing: antialiased;
}

.booking-root *,
.booking-root *::before,
.booking-root *::after {
  box-sizing: border-box;
}

.booking-root main {
  flex: 1;
}

.booking-root a,
.booking-root button {
  -webkit-tap-highlight-color: transparent;
}

.booking-root main :focus-visible {
  outline: 2px solid var(--bk-text);
  outline-offset: 4px;
}

/* ---------- Main layout ---------- */

.bk-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 80px;
}

/* ---------- Hero ---------- */

.bk-hero {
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
  animation: bkFadeUp .55s ease both;
}

.bk-hero-content {
  max-width: 840px;
  margin: 0 auto;
}

.bk-eyebrow {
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

.bk-hero h1 {
  max-width: 800px;
  margin: 0 auto;
  color: #ffffff;
  font-size: clamp(36px,4.8vw,58px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.bk-hero h1 span {
  color: #f5a524;
}

.bk-hero p {
  max-width: 620px;
  margin: 22px auto 0;
  color: rgba(255,255,255,.82);
  font-size: 17px;
  font-weight: 450;
  line-height: 1.8;
  text-wrap: pretty;
}

/* ---------- Section heading ---------- */

.bk-events-section {
  margin-top: 58px;
}

.bk-section-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 28px;
}

.bk-section-heading h2 {
  margin: 0;
  color: var(--bk-text);
  font-size: clamp(27px,3vw,36px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.04em;
}

.bk-section-heading p {
  margin: 9px 0 0;
  color: var(--bk-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.7;
}

.bk-view-all {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--bk-text);
  font-size: 14px;
  font-weight: 750;
  transition: color .2s ease;
}

.bk-view-all svg {
  transition: transform .2s ease;
}

.bk-view-all:hover {
  color: var(--bk-icon);
}

.bk-view-all:hover svg {
  transform: translateX(4px);
}

/* ---------- Event grid ---------- */

.bk-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 24px;
  align-items: stretch;
}

/* ---------- Glass event cards ---------- */

.bk-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--bk-border);
  border-radius: 23px;
  background: var(--bk-glass);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  backdrop-filter: blur(22px) saturate(160%);
  box-shadow:
    inset 0 1px 0 var(--bk-highlight),
    0 14px 36px -15px var(--bk-shadow);
  transition:
    transform .25s ease,
    border-color .25s ease,
    box-shadow .25s ease;
}

.bk-card:hover {
  transform: translateY(-5px);
  border-color: rgba(245,165,36,.4);
  box-shadow:
    inset 0 1px 0 var(--bk-highlight),
    0 22px 46px -14px var(--bk-shadow);
}

/* ---------- Event image ---------- */

.bk-media {
  position: relative;
  height: 218px;
  overflow: hidden;
  background: #172033;
}

.bk-image {
  position: absolute;
  inset: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  transition: transform .5s ease;
}

.bk-card:hover .bk-image {
  transform: scale(1.055);
}

.bk-media::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(15,23,42,.12);
  pointer-events: none;
}

.bk-category {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border: 1px solid rgba(255,255,255,.30);
  border-radius: 999px;
  background: rgba(15,23,42,.60);
  -webkit-backdrop-filter: blur(15px);
  backdrop-filter: blur(15px);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

/* ---------- Card content ---------- */

.bk-card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 25px;
}

.bk-card-body h3 {
  margin: 0;
  color: var(--bk-text);
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -.035em;
  line-height: 1.4;
  text-wrap: balance;
}

.bk-event-title {
  color: inherit;
  text-decoration: none;
  transition: color .2s ease;
}

.bk-event-title:hover {
  color: var(--bk-icon);
}

.bk-description {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;overflow-wrap:anywhere;
  margin: 12px 0 22px;
  color: var(--bk-muted);
  font-size: 14px;
  font-weight: 450;
  line-height: 1.8;
  text-wrap: pretty;
}

/* ---------- Event metadata ---------- */

.bk-meta {
  display: grid;
  gap: 12px;
  margin-top: auto;
}

.bk-meta-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--bk-muted);
  font-size: 14px;
  font-weight: 550;
  line-height: 1.6;
}

.bk-meta-item svg {
  flex-shrink: 0;
  color: var(--bk-icon);
}

/* ---------- Price and booking button ---------- */

.bk-card-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 23px;
  padding-top: 21px;
  border-top: 1px solid var(--bk-rule);
}

.bk-price {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bk-price small {
  color: var(--bk-muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
}

.bk-price strong {
  color: var(--bk-text);
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.035em;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}

.bk-book-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  padding: 12px 18px;
  border: 0;
  border-radius: 12px;
  background: var(--bk-button);
  color: var(--bk-button-text);
  font-size: 14px;
  font-weight: 750;
  letter-spacing: -.01em;
  line-height: 1.4;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background .22s ease,
    transform .22s ease,
    box-shadow .22s ease;
}

.bk-book-button:hover {
  background: var(--bk-button-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(15,23,42,.15);
}

.bk-book-button svg {
  transition: transform .22s ease;
}

.bk-book-button:hover svg {
  transform: translateX(3px);
}

/* ---------- Help section ---------- */

.bk-help {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 48px;
  padding: 28px 32px;
  border: 1px solid var(--bk-border);
  border-radius: 22px;
  background: var(--bk-glass);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  backdrop-filter: blur(20px) saturate(160%);
  box-shadow:
    inset 0 1px 0 var(--bk-highlight),
    0 14px 36px -15px var(--bk-shadow);
}

.bk-help-content {
  display: flex;
  align-items: center;
  gap: 18px;
}

.bk-help-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border: 1px solid rgba(245,165,36,.22);
  border-radius: 15px;
  background: rgba(245,165,36,.13);
  color: var(--bk-icon);
}

.bk-help-content h2 {
  margin: 0;
  color: var(--bk-text);
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.03em;
  line-height: 1.4;
}

.bk-help-content p {
  margin: 6px 0 0;
  color: var(--bk-muted);
  font-size: 14px;
  font-weight: 450;
  line-height: 1.7;
}

.bk-contact-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  flex-shrink: 0;
  min-height: 46px;
  padding: 12px 21px;
  border: 1px solid rgba(245,165,36,.25);
  border-radius: 12px;
  background: #f5a524;
  color: #172033;
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
  transition:
    background .22s ease,
    transform .22s ease;
}

.bk-contact-button:hover {
  background: #ffb940;
  transform: translateY(-2px);
}

/* ---------- Loading and invalid events ---------- */

.bk-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  max-width: 600px;
  margin: 64px auto;
  padding: 50px 25px;
  border: 1px solid var(--bk-border);
  border-radius: 24px;
  background: var(--bk-glass);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  text-align: center;
}

.bk-message > svg {
  color: var(--bk-icon);
}

.bk-message h1 {
  margin: 0;
  color: var(--bk-text);
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -.04em;
}

.bk-message p {
  margin: 0;
  color: var(--bk-muted);
  font-size: 15px;
  line-height: 1.7;
}

.bk-spinner {
  width: 34px;
  height: 34px;
  border: 3px solid var(--bk-rule);
  border-top-color: #f5a524;
  border-radius: 50%;
  animation: bkSpin .75s linear infinite;
}

@keyframes bkSpin {
  to {
    transform: rotate(360deg);
  }
}

/* ---------- Footer ---------- */

.booking-root .footer {
  margin-top: auto;
  color: #ffffff;
}

.booking-root .footer-container {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 40px;
}

.booking-root .footer-brand .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.booking-root .footer-brand p {
  max-width: 280px;
  margin-top: 14px;
  color: rgba(255,255,255,.72);
  font-size: 15px;
  line-height: 1.8;
}

.booking-root .footer-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.booking-root .footer-column h4 {
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.015em;
}

.booking-root .footer-column a,
.booking-root .footer-column > span {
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

.booking-root .footer-column a:hover {
  color: #f5a524;
}

.booking-root .footer-column svg {
  flex-shrink: 0;
}

.booking-root .footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255,255,255,.12);
  color: rgba(255,255,255,.68);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .booking-root {
  --bk-bg: #0b0f19;
  --bk-text: #f1f5f9;
  --bk-muted: #b0bdcd;
  --bk-icon: #f5b942;

  --bk-glass: rgba(25,34,50,.65);
  --bk-border: rgba(255,255,255,.12);
  --bk-highlight: rgba(255,255,255,.09);
  --bk-shadow: rgba(0,0,0,.35);
  --bk-rule: rgba(255,255,255,.12);

  --bk-button: #f5a524;
  --bk-button-hover: #ffb940;
  --bk-button-text: #172033;
}

:root[data-theme="dark"] .bk-hero {
  background: #172033;
  border-color: rgba(255,255,255,.14);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.08),
    0 16px 40px rgba(0,0,0,.25);
}

/* ---------- Animation ---------- */

@keyframes bkFadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---------- Tablet ---------- */

@media (max-width: 1050px) {
  .bk-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }
}

@media (max-width: 960px) {
  .booking-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .bk-help {
    align-items: flex-start;
    flex-direction: column;
    padding: 25px;
  }

  .bk-events-section {
    margin-top: 46px;
  }

  .bk-card-body {
    padding: 22px;
  }
}

/* ---------- Mobile ---------- */

@media (max-width: 620px) {
  .bk-page {
    padding: 24px 16px 60px;
  }

  .bk-hero {
    padding: 58px 20px;
    border-radius: 20px;
  }

  .bk-hero h1 {
    font-size: clamp(31px,8vw,39px);
    line-height: 1.2;
  }

  .bk-hero p {
    margin-top: 18px;
    font-size: 15px;
  }

  .bk-eyebrow {
    margin-bottom: 12px;
    font-size: 11px;
  }

  .bk-grid {
    grid-template-columns: minmax(0,1fr);
    gap: 20px;
  }

  .bk-events-section {
    margin-top: 40px;
  }

  .bk-section-heading {
    gap: 14px;
    margin-bottom: 23px;
  }

  .bk-section-heading h2 {
    font-size: 27px;
  }

  .bk-section-heading p {
    font-size: 14px;
  }

  .bk-card {
    border-radius: 20px;
  }

  .bk-media {
    height: 205px;
  }

  .bk-card-body {
    padding: 22px 20px;
  }

  .bk-card-body h3 {
    font-size: 20px;
  }

  .bk-price strong {
    font-size: 19px;
  }

  .bk-book-button {
    padding: 12px 16px;
  }

  .bk-help {
    margin-top: 35px;
    padding: 23px 19px;
    border-radius: 20px;
  }

  .bk-help-content {
    align-items: flex-start;
    gap: 13px;
  }

  .bk-help-icon {
    width: 44px;
    height: 44px;
    border-radius: 13px;
  }

  .bk-help-content h2 {
    font-size: 18px;
  }

  .bk-contact-button {
    width: 100%;
  }
}

@media (max-width: 560px) {
  .booking-root .footer-container {
    grid-template-columns: minmax(0,1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }

  .booking-root .footer-bottom {
    font-size: 13px;
  }
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .bk-hero,
  .bk-spinner {
    animation: none;
  }

  .bk-card,
  .bk-image,
  .bk-book-button,
  .bk-contact-button,
  .bk-view-all svg {
    transition: none;
  }

  .bk-card:hover,
  .bk-card:hover .bk-image,
  .bk-book-button:hover,
  .bk-contact-button:hover {
    transform: none;
  }
}

`;

/* ---------- SVG icons ---------- */

const iconPaths = {
  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  arrow: "M5 12h14M13 6l6 6-6 6",

  help: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM9.1 9a3 3 0 1 1 5.8 1c-.9 1.5-2.9 1.5-2.9 3M12 17h.01",

  message: "M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2zM7 8h10M7 12h6",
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

/* ---------- Footer logo ---------- */

function EventCard({ event }) {
  return (
    <article className="bk-card">
      <div className="bk-media">
        <div
          className="bk-image"
          role="img"
          aria-label={event.title}
          style={{
            backgroundImage: photo(event.image, 900),
          }}
        />

        <span className="bk-category">
          <Icon name="ticket" size={16} />
          {event.category}
        </span>
      </div>

      <div className="bk-card-body">
        <h3>
          <Link href={`/events/${event.id}`} className="bk-event-title">
            {event.title}
          </Link>
        </h3>

        {event.description && (
          <p className="bk-description">{event.description}</p>
        )}

        <div className="bk-meta">
          <div className="bk-meta-item">
            <Icon name="calendar" size={18} />
            <EventDate event={event} />
          </div>

          <div className="bk-meta-item">
            <Icon name="pin" size={18} />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="bk-card-bottom">
          <div className="bk-price">
            <small>Price per ticket</small>

            <strong>{event.price}</strong>
          </div>

          <Link
            href={`/booking/${event.id}`}
            className="bk-book-button"
            aria-label={`Book tickets for ${event.title}`}
          >
            Book now
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ---------- Event selection ---------- */

function EventSelection({ events }) {
  return (
    <>
      <header className="bk-hero">
        <div className="bk-hero-content">
          <span className="bk-eyebrow">Event bookings</span>

          <h1>
            Book Your <span>Next Event.</span>
          </h1>

          <p>
            Choose an event, select your tickets and complete your reservation
            in a few simple steps.
          </p>
        </div>
      </header>

      <section
        className="bk-events-section"
        aria-labelledby="booking-events-title"
      >
        <div className="bk-section-heading">
          <div>
            <h2 id="booking-events-title">Choose Your Event</h2>

            <p>Select an event to continue your booking.</p>
          </div>

          <Link href="/events" className="bk-view-all">
            Explore all events
            <Icon name="arrow" size={18} />
          </Link>
        </div>

        {!events.length && (
          <p className="bk-message" role="status">
            No upcoming events are available for booking.
          </p>
        )}
        <div className="bk-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="bk-help" aria-labelledby="booking-help-title">
        <div className="bk-help-content">
          <div className="bk-help-icon">
            <Icon name="help" size={25} />
          </div>

          <div>
            <h2 id="booking-help-title">Need help with your booking?</h2>

            <p>
              Contact our team for assistance with tickets and reservations.
            </p>
          </div>
        </div>

        <Link href="/contact" className="bk-contact-button">
          Contact us
          <Icon name="arrow" size={18} />
        </Link>
      </section>
    </>
  );
}

/* ---------- Loading ---------- */

function BookingLoading() {
  return (
    <div className="bk-message" role="status">
      <span className="bk-spinner" aria-hidden="true" />

      <p>Loading booking details...</p>
    </div>
  );
}

/* ---------- Invalid event ---------- */

function EventNotFound() {
  return (
    <section className="bk-message">
      <Icon name="ticket" size={45} />

      <h1>Event not found</h1>

      <p>
        The requested event is unavailable or the booking link is incorrect.
      </p>

      <Link href="/booking" className="bk-book-button">
        Choose another event
        <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}

/* ---------- Booking navigation ---------- */

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const eventId = searchParams.get("id");

  const [events, setEvents] = useState([]);
  const [cutoff, setCutoff] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    let pending = false;
    let controller;
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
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
        setFailed(false);
      } catch {
        if (active) setFailed(true);
      } finally {
        clearTimeout(timeout);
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
      controller?.abort();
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

  const upcoming = events.filter((item) => getEventStart(item) > cutoff);
  const selectedId = upcoming.find((item) => String(item.id) === eventId)?.id;
  useEffect(() => {
    if (!failed && selectedId != null) router.replace("/booking/" + selectedId);
  }, [selectedId, router, failed]);
  if (loading) return <BookingLoading />;
  if (failed)
    return (
      <section className="bk-message" role="alert">
        <h1>Unable to load events</h1>
        <button
          type="button"
          className="bk-book-button"
          onClick={() => {
            setLoading(true);
            setRetry((n) => n + 1);
          }}
        >
          Retry
        </button>
      </section>
    );
  if (eventId !== null)
    return selectedId == null ? <EventNotFound /> : <BookingLoading />;
  return <EventSelection events={upcoming} />;
}

export default function BookingPage() {
  return (
    <div className={`${font.className} booking-root`}>
      <style>{pageStyles}</style>

      <Navbar />

      <main className="bk-page">
        <Suspense fallback={<BookingLoading />}>
          <BookingContent />
        </Suspense>
      </main>
    </div>
  );
}
