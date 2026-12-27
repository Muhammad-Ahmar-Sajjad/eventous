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

.about-root {
  --about-bg: #f1f5f9;
  --about-text: #172033;
  --about-muted: #526078;
  --about-navy: #172033;
  --about-accent: #f5a524;
  --about-icon: #9a6009;

  --about-glass: rgba(255, 255, 255, .62);
  --about-border: rgba(255, 255, 255, .85);
  --about-highlight: rgba(255, 255, 255, .95);
  --about-shadow: rgba(15, 23, 42, .09);
  --about-rule: rgba(15, 23, 42, .10);

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--about-bg);
  color: var(--about-text);
  -webkit-font-smoothing: antialiased;
}

.about-root *,
.about-root *::before,
.about-root *::after {
  box-sizing: border-box;
}

.about-root a,
.about-root button {
  -webkit-tap-highlight-color: transparent;
}

.about-root main {
  flex: 1;
}

.about-root main :focus-visible {
  outline: 2px solid var(--about-text);
  outline-offset: 5px;
}

/* ---------- Page layout ---------- */

.about-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 80px;
}

.about-section {
  margin-top: 76px;
}

/* ---------- Hero and CTA ---------- */

.about-hero,
.about-cta {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, .12);
  border-radius: 24px;
  background: rgba(23, 32, 51, .96);
  color: #ffffff;
  text-align: center;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .12),
    0 16px 40px rgba(15, 23, 42, .16);
}

.about-hero {
  padding: 82px 30px;
  animation: aboutFadeUp .55s ease both;
}

.about-hero-content {
  max-width: 840px;
  margin: 0 auto;
}

.about-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 15px;
  color: var(--about-icon);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.about-hero .about-eyebrow,
.about-cta .about-eyebrow {
  color: #f5a524;
}

.about-hero h1 {
  max-width: 800px;
  margin: 0 auto;
  color: #ffffff;
  font-size: clamp(36px, 4.8vw, 58px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.about-hero h1 span {
  color: #f5a524;
}

.about-hero p {
  max-width: 620px;
  margin: 22px auto 0;
  color: rgba(255, 255, 255, .82);
  font-size: 17px;
  font-weight: 450;
  line-height: 1.8;
  text-wrap: pretty;
}

/* ---------- Our story ---------- */

.about-story {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 58px;
}

.about-copy {
  min-width: 0;
}

.about-copy h2,
.about-section-heading h2 {
  margin: 0;
  color: var(--about-text);
  font-size: clamp(28px, 3.1vw, 39px);
  font-weight: 800;
  line-height: 1.24;
  letter-spacing: -.04em;
  text-wrap: balance;
}

.about-copy p {
  margin: 18px 0 0;
  color: var(--about-muted);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.85;
  text-wrap: pretty;
}

.about-visual {
  position: relative;
  min-height: 365px;
  overflow: hidden;
  border: 1px solid var(--about-border);
  border-radius: 24px;
  background-color: #172033;
  background-image:
    url("https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1100&q=85");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  box-shadow: 0 18px 42px rgba(15, 23, 42, .12);
}

.about-visual::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, .15);
  pointer-events: none;
}

.about-visual-label {
  position: absolute;
  right: 20px;
  bottom: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 19px 20px;
  border: 1px solid rgba(255, 255, 255, .28);
  border-radius: 16px;
  background: rgba(15, 23, 42, .60);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  backdrop-filter: blur(18px) saturate(160%);
  color: #ffffff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .18);
}

.about-visual-label svg {
  flex-shrink: 0;
  color: #f5a524;
}

.about-visual-label strong {
  display: block;
  color: #ffffff;
  font-size: 17px;
  font-weight: 750;
  letter-spacing: -.025em;
  line-height: 1.4;
}

.about-visual-label span {
  display: block;
  margin-top: 4px;
  color: rgba(255, 255, 255, .80);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.6;
}

/* ---------- Section heading ---------- */

.about-section-heading {
  max-width: 680px;
  margin: 0 auto 36px;
  text-align: center;
}

.about-section-heading p {
  max-width: 570px;
  margin: 15px auto 0;
  color: var(--about-muted);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.8;
}

/* ---------- Glass cards ---------- */

.about-card {
  min-width: 0;
  padding: 30px;
  border: 1px solid var(--about-border);
  border-radius: 22px;
  background: var(--about-glass);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  backdrop-filter: blur(20px) saturate(160%);
  box-shadow:
    inset 0 1px 0 var(--about-highlight),
    0 14px 36px -15px var(--about-shadow);
  transition:
    transform .25s ease,
    border-color .25s ease,
    box-shadow .25s ease;
}

.about-card:hover {
  transform: translateY(-4px);
  border-color: rgba(245, 165, 36, .4);
  box-shadow:
    inset 0 1px 0 var(--about-highlight),
    0 18px 40px -14px var(--about-shadow);
}

.about-card-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  margin-bottom: 22px;
  border: 1px solid rgba(245, 165, 36, .20);
  border-radius: 15px;
  background: rgba(245, 165, 36, .13);
  color: var(--about-icon);
}

.about-card h3 {
  margin: 0 0 12px;
  color: var(--about-text);
  font-size: 21px;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -.03em;
}

.about-card p {
  margin: 0;
  color: var(--about-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.8;
  text-wrap: pretty;
}

/* ---------- Mission and vision ---------- */

.about-purpose-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.about-purpose-grid .about-card {
  padding: 34px;
}

.about-purpose-grid h3 {
  font-size: 23px;
}

/* ---------- Features ---------- */

.about-features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

/* ---------- Call to action ---------- */

.about-cta {
  margin-top: 76px;
  padding: 62px 28px;
}

.about-cta h2 {
  max-width: 750px;
  margin: 0 auto;
  color: #ffffff;
  font-size: clamp(29px, 3.5vw, 42px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.04em;
  text-wrap: balance;
}

.about-cta p {
  max-width: 520px;
  margin: 16px auto 28px;
  color: rgba(255, 255, 255, .82);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.8;
}

.about-explore-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 14px 27px;
  border: 1px solid rgba(255, 255, 255, .15);
  border-radius: 999px;
  background: #f5a524;
  color: #172033;
  font-size: 15px;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: -.01em;
  text-decoration: none;
  transition:
    background .22s ease,
    transform .22s ease,
    box-shadow .22s ease;
}

.about-explore-button:hover {
  background: #ffb940;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(245, 165, 36, .20);
}

.about-explore-button svg {
  transition: transform .22s ease;
}

.about-explore-button:hover svg {
  transform: translateX(4px);
}

.about-root main .about-explore-button:focus-visible {
  outline-color: #ffffff;
}

/* ---------- Footer ---------- */

.about-root .footer {
  margin-top: auto;
  color: #ffffff;
}

.about-root .footer-container {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 40px;
}

.about-root .footer-brand .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.about-root .footer-brand p {
  max-width: 280px;
  margin-top: 14px;
  color: rgba(255, 255, 255, .72);
  font-size: 15px;
  line-height: 1.8;
}

.about-root .footer-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.about-root .footer-column h4 {
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.015em;
}

.about-root .footer-column a,
.about-root .footer-column > span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, .75);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
  overflow-wrap: anywhere;
  transition: color .2s ease;
}

.about-root .footer-column a:hover {
  color: #f5a524;
}

.about-root .footer-column svg {
  flex-shrink: 0;
}

.about-root .footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255, 255, 255, .12);
  color: rgba(255, 255, 255, .68);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .about-root {
  --about-bg: #0b0f19;
  --about-text: #f1f5f9;
  --about-muted: #b0bdcd;
  --about-icon: #f5b942;

  --about-glass: rgba(25, 34, 50, .65);
  --about-border: rgba(255, 255, 255, .12);
  --about-highlight: rgba(255, 255, 255, .09);
  --about-shadow: rgba(0, 0, 0, .35);
  --about-rule: rgba(255, 255, 255, .12);
}

:root[data-theme="dark"] .about-hero,
:root[data-theme="dark"] .about-cta {
  background: #172033;
  border-color: rgba(255, 255, 255, .14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .08),
    0 16px 40px rgba(0, 0, 0, .25);
}

:root[data-theme="dark"] .about-card-icon {
  background: rgba(245, 165, 36, .12);
}

:root[data-theme="dark"] .about-visual {
  border-color: rgba(255, 255, 255, .15);
}

/* ---------- Animation ---------- */

@keyframes aboutFadeUp {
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

@media (max-width: 960px) {
  .about-story {
    gap: 34px;
  }

  .about-visual {
    min-height: 340px;
  }

  .about-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 850px) {
  .about-story {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }

  .about-visual {
    min-height: 320px;
  }

  .about-features {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }

  .about-section {
    margin-top: 62px;
  }

  .about-cta {
    margin-top: 62px;
  }

  .about-card {
    padding: 26px;
  }
}

/* ---------- Mobile ---------- */

@media (max-width: 620px) {
  .about-page {
    padding: 24px 16px 60px;
  }

  .about-hero {
    padding: 58px 20px;
    border-radius: 20px;
  }

  .about-hero h1 {
    font-size: clamp(31px, 8vw, 39px);
    line-height: 1.2;
  }

  .about-hero p {
    margin-top: 18px;
    font-size: 15px;
  }

  .about-eyebrow {
    margin-bottom: 12px;
    font-size: 11px;
  }

  .about-section {
    margin-top: 52px;
  }

  .about-copy h2,
  .about-section-heading h2 {
    font-size: 28px;
  }

  .about-copy p,
  .about-section-heading p {
    font-size: 15px;
  }

  .about-section-heading {
    margin-bottom: 26px;
  }

  .about-purpose-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }

  .about-card,
  .about-purpose-grid .about-card {
    padding: 24px 21px;
    border-radius: 19px;
  }

  .about-card h3,
  .about-purpose-grid h3 {
    font-size: 20px;
  }

  .about-card-icon {
    width: 46px;
    height: 46px;
    margin-bottom: 18px;
  }

  .about-visual {
    min-height: 285px;
    border-radius: 20px;
  }

  .about-visual-label {
    right: 14px;
    bottom: 14px;
    left: 14px;
    gap: 11px;
    padding: 16px;
  }

  .about-visual-label strong {
    font-size: 15px;
  }

  .about-visual-label span {
    font-size: 12px;
  }

  .about-cta {
    margin-top: 52px;
    padding: 46px 20px;
    border-radius: 20px;
  }

  .about-cta h2 {
    font-size: 29px;
  }

  .about-cta p {
    font-size: 15px;
  }

  .about-explore-button {
    padding: 13px 24px;
    font-size: 14px;
  }
}

@media (max-width: 560px) {
  .about-root .footer-container {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }

  .about-root .footer-bottom {
    font-size: 13px;
  }
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .about-hero {
    animation: none;
  }

  .about-card,
  .about-explore-button,
  .about-explore-button svg {
    transition: none;
  }

  .about-card:hover,
  .about-explore-button:hover,
  .about-explore-button:hover svg {
    transform: none;
  }
}

`;

/* ---------- SVG icons ---------- */

const iconPaths = {
  target:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM12 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",

  eye:
    "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  search:
    "M21 21l-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z",

  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",

  arrow:
    "M5 12h14M13 6l6 6-6 6",

  mail:
    "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",

  pin:
    "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
};

function Icon({ name, size = 22 }) {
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
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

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

/* ---------- Page content ---------- */

const purpose = [
  {
    icon: "target",
    title: "Our Mission",
    description:
      "Make it easier for people across Pakistan to find events that match their interests, compare ticket prices and reserve their places.",
  },
  {
    icon: "eye",
    title: "Our Vision",
    description:
      "Build a trusted platform where people can discover local events, meet others who share their interests and stay connected with their communities.",
  },
];

const features = [
  {
    icon: "search",
    title: "Event Discovery",
    description:
      "Browse concerts, technology summits and business conferences by category or city.",
  },
  {
    icon: "calendar",
    title: "Clear Event Details",
    description:
      "Check dates, locations and ticket prices together before deciding which event to attend.",
  },
  {
    icon: "ticket",
    title: "Simple Booking",
    description:
      "Choose your ticket quantity, review the total and submit your booking in a few steps.",
  },
];

/* ---------- Reusable glass card ---------- */

function AboutCard({ icon, title, description }) {
  return (
    <article className="about-card">
      <div className="about-card-icon">
        <Icon name={icon} size={25} />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </article>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const [authState, setAuthState] = useState("loading");

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      setAuthState(session?.user ? "authenticated" : "guest");
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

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

          <Link href="/about" aria-current="page">
            About us
          </Link>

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

              <Link href="/terms">Terms & Conditions</Link>

              <Link href="/contact">Get help</Link>
            </>
          )}
        </div>

        <div className="footer-column">
          <h4>Get in touch</h4>

          <a href="mailto:hello@eventous.com">
            <Icon name="mail" size={18} />
            hello@eventous.com
          </a>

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

/* ---------- About page ---------- */

export default function AboutPage() {
  return (
    <div className={`${font.className} about-root`}>
      <style>{pageStyles}</style>

      {/* Shared navigation */}

      <Navbar />

      <main className="about-page">
        {/* Hero */}

        <header className="about-hero">
          <div className="about-hero-content">
            <span className="about-eyebrow">
              About Eventous
            </span>

            <h1>
              Making Every Event an{" "}
              <span>Experience Worth Remembering.</span>
            </h1>

            <p>
              Eventous helps people across Pakistan discover
              events, explore their interests and book tickets
              in one place.
            </p>
          </div>
        </header>

        {/* Our story */}

        <section
          className="about-section about-story"
          aria-labelledby="about-story-title"
        >
          <div className="about-copy">
            <span className="about-eyebrow">
              Our Story
            </span>

            <h2 id="about-story-title">
              Great moments begin when people come together.
            </h2>

            <p>
              Finding an event often means searching through
              social media posts, checking different websites
              and asking around for ticket prices.
            </p>

            <p>
              Eventous brings those details together. Whether
              you are planning a night out with friends or
              attending a professional conference, you can
              find the information you need and reserve your
              tickets in one place.
            </p>
          </div>

          <div className="about-visual">
            <div className="about-visual-label">
              <Icon name="users" size={29} />

              <div>
                <strong>Bringing people together</strong>

                <span>
                  Live events and shared interests across
                  Pakistan.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Mission and vision */}

        <section
          className="about-section"
          aria-labelledby="about-purpose-title"
        >
          <div className="about-section-heading">
            <span className="about-eyebrow">
              Our Purpose
            </span>

            <h2 id="about-purpose-title">
              What We Stand For
            </h2>
          </div>

          <div className="about-purpose-grid">
            {purpose.map((item) => (
              <AboutCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </section>

        {/* Platform features */}

        <section
          className="about-section"
          aria-labelledby="about-features-title"
        >
          <div className="about-section-heading">
            <span className="about-eyebrow">
              Why Eventous
            </span>

            <h2 id="about-features-title">
              From Discovery to Booking
            </h2>

            <p>
              Everything you need to plan your next event.
            </p>
          </div>

          <div className="about-features">
            {features.map((feature) => (
              <AboutCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        {/* Call to action */}

        <section
          className="about-cta"
          aria-labelledby="about-cta-title"
        >
          <h2 id="about-cta-title">
            Ready to Discover Something New?
          </h2>

          <p>
            Browse events across Pakistan and find something
            to look forward to.
          </p>

          <Link
            href="/events"
            className="about-explore-button"
          >
            Explore Events
            <Icon name="arrow" size={20} />
          </Link>
        </section>
      </main>

      {/* Footer */}

      <Footer />
    </div>
  );
}