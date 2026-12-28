"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

/* ---------- Navigation ---------- */

const navLinks = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Explore Events", href: "/events", icon: "calendar" },
  { label: "About Us", href: "/about", icon: "info" },
  { label: "Contact", href: "/contact", icon: "message" },
];

const accountLinks = [
  { label: "My Profile", value: "profile", icon: "user" },
  { label: "My Bookings", value: "bookings", icon: "ticket" },
  { label: "Payment History", value: "payments", icon: "card" },
  { label: "Account Settings", value: "settings", icon: "settings" },
];

/* ---------- Icons ---------- */

const iconPaths = {
  menu:
    "M4 6h16M4 12h16M4 18h16",

  close:
    "M6 6l12 12M18 6L6 18",

  moon:
    "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",

  sun:
    "M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8",

  home:
    "M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z",

  user:
    "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  card:
    "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4",

  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-4v-.08a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3v-4h.05A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3h4v.05A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21v4h-.05a1.7 1.7 0 0 0-1.55 1z",

  message:
    "M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h6",

  info:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 11v6M12 7h.01",

  logout:
    "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",

  camera:
    "M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

  chevron:
    "M9 18l6-6-6-6",

  back:
    "M19 12H5M11 6l-6 6 6 6",

  mail:
    "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 7l9 6 9-6",

  arrow:
    "M5 12h14M13 6l6 6-6 6",

  document:
    "M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h5",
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

/* ---------- Eventous logo ---------- */

function Logo() {
  return (
    <Link
      href="/"
      className="ev-logo"
      aria-label="Eventous home"
    >
      <svg
        width="43"
        height="43"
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

/* ---------- Styles ---------- */

const navbarStyles = `

.ev-nav,
.ev-drawer {
  --ev-text: #172033;
  --ev-muted: #526078;
  --ev-nav-bg: rgba(255,255,255,.68);
  --ev-drawer-bg: rgba(248,250,252,.94);
  --ev-surface: rgba(255,255,255,.65);
  --ev-border: rgba(15,23,42,.10);
  --ev-hover: rgba(15,23,42,.065);
  --ev-button: #172033;
  --ev-button-hover: #334155;
  --ev-button-text: #ffffff;
  --ev-accent: #f5a524;
  --ev-icon: #956009;
  --ev-danger: #b91c1c;
  --ev-shadow: rgba(15,23,42,.12);

  color: var(--ev-text);
  -webkit-font-smoothing: antialiased;
}

:root[data-theme="dark"] .ev-nav,
:root[data-theme="dark"] .ev-drawer {
  --ev-text: #f1f5f9;
  --ev-muted: #b0bdcd;
  --ev-nav-bg: rgba(10,18,32,.72);
  --ev-drawer-bg: rgba(12,20,35,.96);
  --ev-surface: rgba(255,255,255,.055);
  --ev-border: rgba(255,255,255,.12);
  --ev-hover: rgba(255,255,255,.08);
  --ev-button: #f5a524;
  --ev-button-hover: #ffc260;
  --ev-button-text: #172033;
  --ev-icon: #f5b942;
  --ev-danger: #fca5a5;
  --ev-shadow: rgba(0,0,0,.35);
}

.ev-nav *,
.ev-drawer * {
  box-sizing: border-box;
}

.ev-nav button,
.ev-drawer button,
.ev-drawer input {
  font-family: inherit;
}

.ev-nav a,
.ev-drawer a {
  text-decoration: none;
}

.ev-nav button,
.ev-drawer button {
  cursor: pointer;
}

.ev-nav :focus-visible,
.ev-drawer :focus-visible {
  outline: 3px solid #f5a524;
  outline-offset: 3px;
}

/* ---------- Navbar ---------- */

.ev-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
  width: 100%;
  height: 72px;

  background: var(--ev-nav-bg);
  border-bottom: 1px solid var(--ev-border);

  -webkit-backdrop-filter: blur(24px) saturate(180%);
  backdrop-filter: blur(24px) saturate(180%);

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.20),
    0 8px 28px -12px var(--ev-shadow);
}

.ev-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  padding: 0 24px;
}

.ev-nav .ev-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  color: var(--ev-text);
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -.045em;
  line-height: 1;
}

.ev-logo svg {
  display: block;
  flex-shrink: 0;
}

.ev-desktop-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0 auto;
}

.ev-desktop-links a,
.ev-login {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 10px 14px;
  border-radius: 999px;
  color: var(--ev-text);
  font-size: .94rem;
  font-weight: 650;
  letter-spacing: -.015em;
  line-height: 1.5;
  white-space: nowrap;
  transition: background .2s ease;
}

.ev-desktop-links a:hover,
.ev-login:hover {
  background: var(--ev-hover);
}

.ev-actions {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}

.ev-auth {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ev-nav .ev-start,
.ev-drawer .ev-start {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 12px 22px;
  border: 0;
  border-radius: 999px;
  background: var(--ev-button);
  color: var(--ev-button-text);
  font-size: .94rem;
  font-weight: 750;
  line-height: 1.3;
  white-space: nowrap;
  transition:
    background .2s ease,
    transform .2s ease;
}

.ev-start:hover {
  background: var(--ev-button-hover);
  transform: translateY(-2px);
}

/* ---------- Navbar controls ---------- */

.ev-icon-button {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 44px;
  height: 44px;
  padding: 0;

  border: 1px solid var(--ev-border);
  border-radius: 50%;
  background: var(--ev-surface);
  color: var(--ev-text);

  transition:
    background .2s ease,
    transform .2s ease;
}

.ev-icon-button:hover {
  background: var(--ev-hover);
  transform: translateY(-2px);
}

.ev-menu-button {
  border-radius: 13px;
}

/* ---------- Profile picture ---------- */

.ev-avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  overflow: hidden;

  width: 68px;
  height: 68px;

  border: 2px solid rgba(245,165,36,.65);
  border-radius: 50%;

  background-color: #172033;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  color: #f5a524;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -.04em;
}

.ev-avatar-small {
  width: 42px;
  height: 42px;
  font-size: 15px;
}

.ev-avatar-large {
  width: 104px;
  height: 104px;
  font-size: 34px;
}

.ev-avatar-button {
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
}

/* ---------- Glass sidebar ---------- */

.ev-drawer {
  position: fixed;
  inset: 0 0 0 auto;

  width: min(400px, 100vw);
  max-width: 100%;
  height: 100vh;
  height: 100dvh;
  max-height: 100dvh;

  margin: 0;
  padding: 0;

  border: 0;
  border-left: 1px solid var(--ev-border);

  background: var(--ev-drawer-bg);

  -webkit-backdrop-filter: blur(30px) saturate(170%);
  backdrop-filter: blur(30px) saturate(170%);

  box-shadow: -18px 0 65px var(--ev-shadow);

  overflow: hidden;
}

.ev-drawer[open] {
  display: flex;
  flex-direction: column;
  animation: evSlideIn .28s ease both;
}

.ev-drawer::backdrop {
  background: rgba(6,12,24,.44);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  animation: evBackdrop .25s ease both;
}

@keyframes evSlideIn {
  from {
    opacity: 0;
    transform: translateX(100%);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes evBackdrop {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

/* ---------- Drawer heading ---------- */

.ev-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 12px;
  min-height: 78px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--ev-border);
}

.ev-drawer-heading {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ev-drawer-header h2 {
  margin: 0;
  color: var(--ev-text);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -.04em;
}

.ev-drawer-header .ev-icon-button {
  width: 40px;
  height: 40px;
  border-radius: 12px;
}

.ev-drawer-body {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 23px 22px 30px;
  scrollbar-width: thin;
}

/* ---------- Profile card ---------- */

.ev-profile-card {
  display: flex;
  align-items: center;
  gap: 15px;
  width: 100%;
  min-width: 0;
  padding: 19px;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 19px;
  background: #172033;
  color: #ffffff;
  text-align: left;
  box-shadow: 0 12px 28px -14px rgba(15,23,42,.32);
}

.ev-profile-card .ev-avatar {
  background-color: #263754;
}

.ev-profile-text {
  flex: 1;
  min-width: 0;
}

.ev-profile-text strong {
  display: block;
  overflow: hidden;
  color: #ffffff;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: -.025em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ev-profile-text small {
  display: block;
  overflow: hidden;
  margin-top: 5px;
  color: rgba(255,255,255,.75);
  font-size: 13px;
  font-weight: 450;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ev-profile-text .ev-profile-label {
  display: block;
  margin-top: 8px;
  color: #f5b942;
  font-size: 12px;
  font-weight: 700;
}

/* ---------- Guest card ---------- */

.ev-guest {
  padding: 23px;
  border-radius: 19px;
  background: #172033;
  color: #ffffff;
}

.ev-guest h3 {
  margin: 0;
  color: #ffffff;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -.035em;
}

.ev-guest p {
  margin: 9px 0 18px;
  color: rgba(255,255,255,.78);
  font-size: 14px;
  line-height: 1.7;
}

.ev-guest-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.ev-guest-actions a {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  min-height: 44px;
  padding: 11px 19px;
  border: 1px solid rgba(255,255,255,.28);
  border-radius: 12px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 750;
}

.ev-guest-actions a:last-child {
  background: #f5a524;
  color: #172033;
  border-color: #f5a524;
}

/* ---------- Menu sections ---------- */

.ev-menu-section {
  margin-top: 26px;
}

.ev-menu-section + .ev-menu-section {
  padding-top: 23px;
  border-top: 1px solid var(--ev-border);
}

.ev-menu-section h3 {
  margin: 0 0 10px;
  padding: 0 12px;
  color: var(--ev-muted);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .13em;
  text-transform: uppercase;
}

.ev-menu-list {
  display: grid;
  gap: 4px;
}

.ev-menu-item {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 50px;
  padding: 12px 13px;

  border: 1px solid transparent;
  border-radius: 13px;
  background: transparent;
  color: var(--ev-text);

  font-size: 15px;
  font-weight: 650;
  line-height: 1.5;
  letter-spacing: -.015em;
  text-align: left;
  text-decoration: none;

  transition:
    background .2s ease,
    border-color .2s ease;
}

.ev-menu-item:hover {
  background: var(--ev-hover);
  border-color: var(--ev-border);
}

.ev-menu-item > svg:first-child {
  color: var(--ev-muted);
}

.ev-menu-item > span {
  flex: 1;
}

.ev-menu-item > svg:last-child {
  color: var(--ev-muted);
  opacity: .75;
}

/* ---------- Theme switch ---------- */

.ev-switch {
  position: relative;
  width: 43px;
  height: 25px;
  flex-shrink: 0;
  border-radius: 999px;
  background: #cbd5e1;
  transition: background .2s ease;
}

.ev-switch::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 5px rgba(0,0,0,.15);
  transition: transform .22s ease;
}

.ev-switch.ev-switch-on {
  background: #f5a524;
}

.ev-switch.ev-switch-on::after {
  transform: translateX(18px);
}

/* ---------- Logout ---------- */

.ev-logout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 50px;
  margin-top: 25px;
  padding: 13px;
  border: 1px solid rgba(220,38,38,.19);
  border-radius: 13px;
  background: rgba(220,38,38,.06);
  color: var(--ev-danger);
  font-size: 15px;
  font-weight: 750;
  transition: background .2s ease;
}

.ev-logout:hover {
  background: rgba(220,38,38,.12);
}

.ev-logout:disabled,
.ev-save:disabled {
  opacity: .6;
  cursor: wait;
}

/* ---------- Account pages ---------- */

.ev-profile-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.ev-profile-view h3 {
  margin: 18px 0 5px;
  color: var(--ev-text);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -.035em;
  overflow-wrap: anywhere;
  max-width: 100%;
}

.ev-profile-view p {
  margin: 0;
  max-width: 100%;
  color: var(--ev-muted);
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.ev-photo-control {
  position: relative;
  display: inline-flex;
}

.ev-camera {
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  padding: 0;
  border: 2px solid var(--ev-drawer-bg);
  border-radius: 50%;
  background: #f5a524;
  color: #172033;
}

.ev-panel-card {
  margin-top: 24px;
  padding: 19px;
  border: 1px solid var(--ev-border);
  border-radius: 16px;
  background: var(--ev-surface);
}

.ev-panel-card h3 {
  margin: 0 0 14px;
  color: var(--ev-text);
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.ev-panel-card p {
  margin: 7px 0;
  color: var(--ev-muted);
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.ev-panel-card strong {
  color: var(--ev-text);
}

.ev-field {
  display: block;
  margin-bottom: 20px;
  color: var(--ev-text);
  font-size: 14px;
  font-weight: 700;
}

.ev-field input {
  display: block;
  width: 100%;
  min-height: 50px;
  margin-top: 9px;
  padding: 12px 15px;
  border: 1px solid var(--ev-border);
  border-radius: 12px;
  background: var(--ev-surface);
  color: var(--ev-text);
  font-size: 16px;
  font-weight: 500;
}

.ev-field input:disabled {
  opacity: .75;
}

.ev-save {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 49px;
  padding: 13px 18px;
  border: 0;
  border-radius: 13px;
  background: var(--ev-button);
  color: var(--ev-button-text);
  font-size: 15px;
  font-weight: 750;
  text-decoration: none;
}

.ev-save:hover {
  background: var(--ev-button-hover);
}

.ev-description {
  margin: 0 0 22px;
  color: var(--ev-muted);
  font-size: 14px;
  line-height: 1.8;
}

.ev-alert {
  margin: 16px 0;
  padding: 13px 15px;
  border: 1px solid var(--ev-border);
  border-radius: 12px;
  background: var(--ev-surface);
  color: var(--ev-text);
  font-size: 14px;
  line-height: 1.7;
}

.ev-alert-error {
  color: var(--ev-danger);
  background: rgba(220,38,38,.06);
  border-color: rgba(220,38,38,.18);
}

/* ---------- Booking history ---------- */

.ev-history {
  display: grid;
  gap: 15px;
}

.ev-history-card {
  padding: 19px;
  border: 1px solid var(--ev-border);
  border-radius: 17px;
  background: var(--ev-surface);
}

.ev-history-card h3 {
  margin: 0 0 14px;
  color: var(--ev-text);
  font-size: 17px;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: -.025em;
}

.ev-history-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-top: 10px;
  color: var(--ev-muted);
  font-size: 13px;
  line-height: 1.6;
}

.ev-history-row strong {
  color: var(--ev-text);
  font-weight: 700;
  text-align: right;
  overflow-wrap: anywhere;
}

.ev-history-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 17px;
  color: var(--ev-icon);
  font-size: 14px;
  font-weight: 750;
}

.ev-empty {
  padding: 35px 12px;
  text-align: center;
}

.ev-empty > svg {
  color: var(--ev-icon);
}

.ev-empty h3 {
  margin: 15px 0 10px;
  color: var(--ev-text);
  font-size: 19px;
  font-weight: 800;
}

.ev-empty p {
  margin: 0 0 22px;
  color: var(--ev-muted);
  font-size: 14px;
  line-height: 1.8;
}

/* ---------- Drawer bottom ---------- */

.ev-drawer-bottom {
  flex-shrink: 0;
  padding: 17px 22px;
  padding-bottom: max(17px, env(safe-area-inset-bottom));
  border-top: 1px solid var(--ev-border);
  color: var(--ev-muted);
  font-size: 12px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Responsive layout ---------- */

@media (max-width: 1050px) {
  .ev-desktop-links,
  .ev-auth {
    display: none;
  }

  .ev-actions {
    margin-left: auto;
  }

  .ev-container {
    padding: 0 20px;
  }
}

@media (max-width: 560px) {
  .ev-container {
    gap: 10px;
    padding: 0 16px;
  }

  .ev-nav .ev-logo {
    gap: 8px;
    font-size: 1.25rem;
  }

  .ev-logo svg {
    width: 38px;
    height: 38px;
  }

  .ev-actions {
    gap: 7px;
  }

  .ev-icon-button {
    width: 40px;
    height: 40px;
  }

  .ev-avatar-small {
    width: 38px;
    height: 38px;
  }

  .ev-drawer-header {
    padding: 15px 18px;
  }

  .ev-drawer-body {
    padding: 20px 17px 26px;
  }
}

@media (max-width: 360px) {
  .ev-nav .ev-avatar-button {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ev-drawer[open],
  .ev-drawer::backdrop {
    animation: none;
  }

  .ev-nav *,
  .ev-drawer * {
    transition: none;
  }
}

`;

/* ---------- Helpers ---------- */

function getUserName(user) {
  return (
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Eventous User"
  );
}

function getInitials(name) {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

function formatAmount(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
}

function formatStatus(status) {
  const labels = {
    sandbox_paid: "Paid (test)",
    paid: "Paid",
    pending: "Pending",
    unpaid: "Unpaid",
    unknown: "No payment history",
    cancelled: "Cancelled",
    confirmed: "Confirmed",
    failed: "Failed",
    refunded: "Refunded",
    expired: "Expired",
  };

  return labels[status] || status || "Unknown";
}

/* ---------- Avatar ---------- */

function Avatar({ user, photo, size = "normal" }) {
  const name = getUserName(user);

  return (
    <span
      className={`ev-avatar ${
        size === "small"
          ? "ev-avatar-small"
          : size === "large"
          ? "ev-avatar-large"
          : ""
      }`}
      aria-hidden="true"
      style={
        photo
          ? {
              backgroundImage: `url("${photo}")`,
            }
          : undefined
      }
    >
      {!photo && getInitials(name)}
    </span>
  );
}

/* ---------- Booking and payment history ---------- */

function HistoryPanel({ user, type, closeMenu }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      setLoading(true);
      setError("");

      try {
        const { data, error: bookingError } = await supabase
          .from("bookings")
          .select(
            "id, event_id, quantity, total_price, status, payment_status, payment_method, paid_at"
          )
          .eq("user_id", user.id)
          .order("id", { ascending: false });

        if (bookingError) {
          throw bookingError;
        }

        const bookings = data || [];

        const eventIds = [
          ...new Set(bookings.map((item) => item.event_id)),
        ];

        let eventNames = {};

        if (eventIds.length > 0) {
          const { data: eventData, error: eventError } =
            await supabase
              .from("events")
              .select("id, title")
              .in("id", eventIds);

          if (!eventError && eventData) {
            eventNames = Object.fromEntries(
              eventData.map((event) => [
                event.id,
                event.title,
              ])
            );
          }
        }

        const result = bookings.map((booking) => ({
          ...booking,
          eventTitle:
            eventNames[booking.event_id] ||
            `Event #${booking.event_id}`,
        }));

        if (active) {
          setRecords(result);
        }
      } catch (err) {
        console.error("History loading error:", err.code);

        if (active) {
          setError(
            "Unable to load your records. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadHistory();

    return () => {
      active = false;
    };
  }, [user.id]);

  const isPayment = type === "payments";

  if (loading) {
    return (
      <p className="ev-description" role="status">
        Loading your records...
      </p>
    );
  }

  if (error) {
    return (
      <div className="ev-alert ev-alert-error" role="alert">
        {error}
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="ev-empty">
        <Icon
          name={isPayment ? "card" : "ticket"}
          size={45}
        />

        <h3>
          {isPayment
            ? "No payment history"
            : "No bookings yet"}
        </h3>

        <p>
          Your booking and payment information will
          appear here after your first reservation.
        </p>

        <Link
          href="/events"
          className="ev-save"
          onClick={closeMenu}
        >
          Explore events
          <Icon name="arrow" size={18} />
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="ev-description">
        {isPayment
          ? "Review the payment status of your bookings."
          : "View your ticket reservations and booking status."}
      </p>

      <div className="ev-history">
        {records.map((record) => (
          <article
            key={record.id}
            className="ev-history-card"
          >
            <h3>{record.eventTitle}</h3>

            <div className="ev-history-row">
              <span>Booking ID</span>
              <strong>#{record.id}</strong>
            </div>

            {!isPayment && (
              <>
                <div className="ev-history-row">
                  <span>Tickets</span>
                  <strong>{record.quantity}</strong>
                </div>

                <div className="ev-history-row">
                  <span>Booking status</span>

                  <strong>
                    {formatStatus(record.status)}
                  </strong>
                </div>
              </>
            )}

            <div className="ev-history-row">
              <span>Total amount</span>

              <strong>
                {formatAmount(record.total_price)}
              </strong>
            </div>

            <div className="ev-history-row">
              <span>Payment status</span>

              <strong>
                {formatStatus(record.payment_status)}
              </strong>
            </div>

            {isPayment && record.payment_method && (
              <div className="ev-history-row">
                <span>Payment method</span>

                <strong>
                  {record.payment_method
                    .replaceAll("_", " ")}
                </strong>
              </div>
            )}

            {isPayment && record.paid_at && (
              <div className="ev-history-row">
                <span>Payment date</span>

                <strong>
                  {new Date(
                    record.paid_at
                  ).toLocaleDateString("en-PK", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "Asia/Karachi",
                  })}
                </strong>
              </div>
            )}

            <Link
              href={`/events/${record.event_id}`}
              className="ev-history-link"
              onClick={closeMenu}
            >
              View event
              <Icon name="arrow" size={16} />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

/* ---------- Account settings ---------- */

function SettingsPanel({ user, onUpdated }) {
  const [name, setName] = useState(getUserName(user));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();

    if (saving) return;

    const cleanName = name.trim();

    setError("");
    setMessage("");

    if (cleanName.length < 2) {
      setError("Please enter a valid full name.");
      return;
    }

    setSaving(true);

    try {
      const { data, error: updateError } =
        await supabase.auth.updateUser({
          data: {
            full_name: cleanName,
          },
        });

      if (updateError) {
        throw updateError;
      }

      if (data.user) {
        onUpdated(data.user);
      }

      setMessage("Your profile has been updated.");
    } catch {
      setError(
        "Unable to update your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave}>
      <p className="ev-description">
        Update the name displayed on your Eventous account.
      </p>

      <label className="ev-field">
        Full name

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          minLength={2}
          maxLength={100}
          disabled={saving}
          required
        />
      </label>

      <label className="ev-field">
        Email address

        <input
          type="email"
          value={user.email || ""}
          disabled
        />
      </label>

      {error && (
        <div className="ev-alert ev-alert-error" role="alert">
          {error}
        </div>
      )}

      {message && (
        <div className="ev-alert" role="status">
          {message}
        </div>
      )}

      <button
        type="submit"
        className="ev-save"
        disabled={saving}
      >
        {saving ? "Saving changes..." : "Save changes"}
      </button>
    </form>
  );
}

/* ---------- Main navbar ---------- */

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [staffRole,setStaffRole]=useState(null);
  useEffect(()=>{
    let active=true;
    setStaffRole(null);
    if(user?.id) supabase.rpc("current_user_role").then(({data})=>{
      if(active) setStaffRole(data);
    });
    return ()=>{active=false};
  },[user?.id]);
  const [authLoading, setAuthLoading] = useState(true);
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  const [activePanel, setActivePanel] = useState("menu");
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const dialogRef = useRef(null);
  const photoInputRef = useRef(null);
  const drawerBodyRef = useRef(null);
  const headingRef = useRef(null);

  /* ---------- Load theme and authentication ---------- */

  useEffect(() => {
    let mounted = true;
    let authUpdated = false;

    let savedTheme = "light";

    try {
      savedTheme =
        localStorage.getItem("eventous-theme") === "dark"
          ? "dark"
          : "light";
    } catch {
      savedTheme = "light";
    }

    setTheme(savedTheme);

    document.documentElement.setAttribute(
      "data-theme",
      savedTheme
    );

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      authUpdated = true;

      setUser(session?.user || null);
      setAuthLoading(false);

      if (!session?.user) {
        setActivePanel("menu");
        setPhoto("");
      }
    });

    async function loadSession() {
      try {
        const { data, error } =
          await supabase.auth.getSession();

        if (error) throw error;

        if (mounted && !authUpdated) {
          setUser(data.session?.user || null);
          setAuthLoading(false);
        }
      } catch {
        if (mounted && !authUpdated) {
          setUser(null);
          setAuthLoading(false);
        }
      }
    }

    loadSession();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  /* ---------- Load local profile photo ---------- */

  useEffect(() => {
    if (!user?.id) {
      setPhoto("");
      return;
    }

    try {
      const savedPhoto = localStorage.getItem(
        `eventous-avatar-${user.id}`
      );

      setPhoto(
        savedPhoto?.startsWith("data:image/jpeg;base64,")
          ? savedPhoto
          : ""
      );
    } catch {
      setPhoto("");
    }
  }, [user?.id]);

  /* ---------- Prevent background scrolling ---------- */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  /* ---------- Panel navigation ---------- */

  useEffect(() => {
    if (!menuOpen) return;

    drawerBodyRef.current?.scrollTo({
      top: 0,
      behavior: "instant",
    });

    headingRef.current?.focus({
      preventScroll: true,
    });
  }, [activePanel, menuOpen]);

  const openMenu = (panel = "menu") => {
    setActivePanel(panel);
    setPhotoError("");
    setLogoutError("");

    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }

    setMenuOpen(true);
  };

  const closeMenu = () => {
    dialogRef.current?.close();
    setMenuOpen(false);
    setActivePanel("menu");
  };

  const changePanel = (panel) => {
    setPhotoError("");
    setLogoutError("");
    setActivePanel(panel);
  };

  /* ---------- Theme ---------- */

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    document.documentElement.setAttribute(
      "data-theme",
      newTheme
    );

    try {
      localStorage.setItem("eventous-theme", newTheme);
    } catch {
      // The theme remains active in this tab.
    }
  };

  /* ---------- Change profile picture ---------- */

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];

    e.target.value = "";

    if (!file || !user) return;

    setPhotoError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setPhotoError(
        "Please select a JPG, PNG or WebP image."
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(
        "Please select an image smaller than 5 MB."
      );
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    try {
      const image = new window.Image();

      image.src = imageUrl;

      await image.decode();

      const canvas = document.createElement("canvas");

      canvas.width = 320;
      canvas.height = 320;

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Image processing unavailable.");
      }

      const size = Math.min(
        image.naturalWidth,
        image.naturalHeight
      );

      const x = (image.naturalWidth - size) / 2;
      const y = (image.naturalHeight - size) / 2;

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, 320, 320);

      context.drawImage(
        image,
        x,
        y,
        size,
        size,
        0,
        0,
        320,
        320
      );

      const imageData = canvas.toDataURL(
        "image/jpeg",
        0.85
      );

      const { data } = await supabase.auth.getSession();

      if (data.session?.user?.id !== user.id) {
        return;
      }

      localStorage.setItem(
        `eventous-avatar-${user.id}`,
        imageData
      );

      setPhoto(imageData);
    } catch {
      setPhotoError(
        "Unable to save this picture. Please try another image."
      );
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  };

  const removePhoto = () => {
    if (!user) return;

    try {
      localStorage.removeItem(
        `eventous-avatar-${user.id}`
      );

      setPhoto("");
      setPhotoError("");
    } catch {
      setPhotoError("Unable to remove your picture.");
    }
  };

  /* ---------- Logout ---------- */

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const { error } = await supabase.auth.signOut({
        scope: "local",
      });

      if (error) throw error;

      setUser(null);
      setPhoto("");

      closeMenu();

      window.location.assign("/");
    } catch {
      setLogoutError(
        "Unable to log out. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  /* ---------- Sidebar title ---------- */

  const panelTitles = {
    menu: "Menu",
    profile: "My Profile",
    bookings: "My Bookings",
    payments: "Payment History",
    settings: "Account Settings",
  };

  return (
    <>
      <style>{navbarStyles}</style>

      {/* ---------- Main navbar ---------- */}

      <nav
        className={`${font.className} ev-nav`}
        aria-label="Main navigation"
      >
        <div className="ev-container">
          <Logo />

          <div className="ev-desktop-links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="ev-actions">
            {/* Theme */}

            <button
              type="button"
              className="ev-icon-button"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
              title={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
            >
              <Icon
                name={theme === "light" ? "moon" : "sun"}
                size={21}
              />
            </button>

            {/* Guest actions */}

            {!authLoading && !user && (
              <div className="ev-auth">
                <Link
                  href="/login"
                  className="ev-login"
                >
                  Log in
                </Link>

                <Link
                  href="/register"
                  className="ev-start"
                >
                  Get started
                </Link>
              </div>
            )}

            {/* Logged-in avatar */}

            {!authLoading && user && (
              <button
                type="button"
                className="ev-avatar-button"
                onClick={() => openMenu("profile")}
                aria-label="Open my profile"
                aria-haspopup="dialog"
              >
                <Avatar
                  user={user}
                  photo={photo}
                  size="small"
                />
              </button>
            )}

            {/* Hamburger menu */}

            <button
              type="button"
              className="ev-icon-button ev-menu-button"
              onClick={() => openMenu()}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="eventous-sidebar"
            >
              <Icon name="menu" size={25} />
            </button>
          </div>
        </div>
      </nav>

      {/* ---------- Sidebar ---------- */}

      <dialog
        ref={dialogRef}
        id="eventous-sidebar"
        className={`${font.className} ev-drawer`}
        aria-labelledby="eventous-sidebar-title"
        onClose={() => {
          setMenuOpen(false);
          setActivePanel("menu");
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;

          const bounds =
            e.currentTarget.getBoundingClientRect();

          if (
            e.clientX < bounds.left ||
            e.clientX > bounds.right ||
            e.clientY < bounds.top ||
            e.clientY > bounds.bottom
          ) {
            closeMenu();
          }
        }}
      >
        {/* Sidebar heading */}

        <header className="ev-drawer-header">
          <div className="ev-drawer-heading">
            {activePanel !== "menu" && (
              <button
                type="button"
                className="ev-icon-button"
                onClick={() => changePanel("menu")}
                aria-label="Back to menu"
              >
                <Icon name="back" size={20} />
              </button>
            )}

            <h2
              id="eventous-sidebar-title"
              ref={headingRef}
              tabIndex={-1}
            >
              {panelTitles[activePanel]}
            </h2>
          </div>

          <button
            type="button"
            className="ev-icon-button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <Icon name="close" size={23} />
          </button>
        </header>

        <div
          className="ev-drawer-body"
          ref={drawerBodyRef}
        >
          {/* ---------- Main menu ---------- */}

          {activePanel === "menu" && (
            <>
              {authLoading && (
                <p className="ev-description" role="status">
                  Loading account...
                </p>
              )}

              {/* User information */}

              {!authLoading && user && (
                <button
                  type="button"
                  className="ev-profile-card"
                  onClick={() => changePanel("profile")}
                >
                  <Avatar user={user} photo={photo} />

                  <span className="ev-profile-text">
                    <strong>{getUserName(user)}</strong>

                    <small>{user.email}</small>

                    <span className="ev-profile-label">
                      View profile
                    </span>
                  </span>

                  <Icon name="chevron" size={19} />
                </button>
              )}

              {/* Guest information */}

              {!authLoading && !user && (
                <div className="ev-guest">
                  <h3>Welcome to Eventous</h3>

                  <p>
                    Log in to manage your bookings and
                    view your payment history.
                  </p>

                  <div className="ev-guest-actions">
                    <Link
                      href="/login"
                      onClick={closeMenu}
                    >
                      Log in
                    </Link>

                    <Link
                      href="/register"
                      onClick={closeMenu}
                    >
                      Get started
                    </Link>
                  </div>
                </div>
              )}

              {/* Account navigation */}

              {user && (
                <section className="ev-menu-section">
                  <h3>My account</h3>

                  <div className="ev-menu-list">
                    {accountLinks.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        className="ev-menu-item"
                        onClick={() =>
                          changePanel(item.value)
                        }
                      >
                        <Icon name={item.icon} size={21} />

                        <span>{item.label}</span>

                        <Icon
                          name="chevron"
                          size={17}
                        />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Website navigation */}

              <section className="ev-menu-section">
                <h3>Explore</h3>

                <nav
                  className="ev-menu-list"
                  aria-label="Sidebar navigation"
                >
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="ev-menu-item"
                      onClick={closeMenu}
                    >
                      <Icon
                        name={link.icon}
                        size={21}
                      />

                      <span>{link.label}</span>

                      <Icon
                        name="chevron"
                        size={17}
                      />
                    </Link>
                  ))}

                  {["worker","admin"].includes(staffRole) && (
                    <Link href={staffRole==="worker"?"/worker":"/admin"} className="ev-menu-item" onClick={closeMenu}>
                      <Icon name="ticket" size={21}/>
                      <span>{staffRole==="worker"?"Worker Dashboard":"Admin Dashboard"}</span>
                    </Link>
                  )}
                  <Link
                    href="/booking"
                    className="ev-menu-item"
                    onClick={closeMenu}
                  >
                    <Icon name="ticket" size={21} />

                    <span>Book Tickets</span>

                    <Icon name="chevron" size={17} />
                  </Link>
                </nav>
              </section>

              {/* Preferences */}

              <section className="ev-menu-section">
                <h3>Preferences & Support</h3>

                <div className="ev-menu-list">
                  <button
                    type="button"
                    className="ev-menu-item"
                    onClick={toggleTheme}
                    role="switch"
                    aria-checked={theme === "dark"}
                  >
                    <Icon
                      name={
                        theme === "light" ? "moon" : "sun"
                      }
                      size={21}
                    />

                    <span>Dark Mode</span>

                    <i
                      aria-hidden="true"
                      className={`ev-switch ${
                        theme === "dark"
                          ? "ev-switch-on"
                          : ""
                      }`}
                    />
                  </button>

                  <Link
                    href="/contact"
                    className="ev-menu-item"
                    onClick={closeMenu}
                  >
                    <Icon name="message" size={21} />

                    <span>Help & Support</span>

                    <Icon name="chevron" size={17} />
                  </Link>

                  <Link
                    href="/terms"
                    className="ev-menu-item"
                    onClick={closeMenu}
                  >
                    <Icon name="document" size={21} />

                    <span>Terms & Conditions</span>

                    <Icon name="chevron" size={17} />
                  </Link>
                </div>
              </section>

              {/* Logout */}

              {user && (
                <button
                  type="button"
                  className="ev-logout"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  <Icon name="logout" size={20} />

                  {loggingOut ? "Logging out..." : "Log Out"}
                </button>
              )}

              {logoutError && (
                <div
                  className="ev-alert ev-alert-error"
                  role="alert"
                >
                  {logoutError}
                </div>
              )}
            </>
          )}

          {/* ---------- My profile ---------- */}

          {activePanel === "profile" && user && (
            <>
              <div className="ev-profile-view">
                <div className="ev-photo-control">
                  <Avatar
                    user={user}
                    photo={photo}
                    size="large"
                  />

                  <button
                    type="button"
                    className="ev-camera"
                    aria-label="Change profile picture"
                    onClick={() =>
                      photoInputRef.current?.click()
                    }
                  >
                    <Icon name="camera" size={18} />
                  </button>

                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhoto}
                    hidden
                  />
                </div>

                <h3>{getUserName(user)}</h3>

                <p>{user.email}</p>
              </div>

              {photoError && (
                <div
                  className="ev-alert ev-alert-error"
                  role="alert"
                >
                  {photoError}
                </div>
              )}

              <div className="ev-panel-card">
                <h3>Personal information</h3>

                <p>
                  <strong>Full name</strong>
                  <br />
                  {getUserName(user)}
                </p>

                <p>
                  <strong>Email address</strong>
                  <br />
                  {user.email}
                </p>

                {user.created_at && (
                  <p>
                    <strong>Member since</strong>
                    <br />

                    {new Date(
                      user.created_at
                    ).toLocaleDateString("en-PK", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>

              <section className="ev-menu-section">
                <div className="ev-menu-list">
                  <button
                    type="button"
                    className="ev-menu-item"
                    onClick={() =>
                      photoInputRef.current?.click()
                    }
                  >
                    <Icon name="camera" />

                    <span>Change profile picture</span>

                    <Icon name="chevron" size={17} />
                  </button>

                  {photo && (
                    <button
                      type="button"
                      className="ev-menu-item"
                      onClick={removePhoto}
                    >
                      <Icon name="close" />

                      <span>Remove profile picture</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="ev-menu-item"
                    onClick={() =>
                      changePanel("settings")
                    }
                  >
                    <Icon name="settings" />

                    <span>Edit profile</span>

                    <Icon name="chevron" size={17} />
                  </button>
                </div>
              </section>

              <p className="ev-description">
                Profile pictures are saved on this browser.
              </p>
            </>
          )}

          {/* ---------- My bookings ---------- */}

          {activePanel === "bookings" && user && (
            <HistoryPanel
              key={`bookings-${user.id}`}
              user={user}
              type="bookings"
              closeMenu={closeMenu}
            />
          )}

          {/* ---------- Payment history ---------- */}

          {activePanel === "payments" && user && (
            <HistoryPanel
              key={`payments-${user.id}`}
              user={user}
              type="payments"
              closeMenu={closeMenu}
            />
          )}

          {/* ---------- Account settings ---------- */}

          {activePanel === "settings" && user && (
            <SettingsPanel
              key={user.id}
              user={user}
              onUpdated={setUser}
            />
          )}
        </div>

        <div className="ev-drawer-bottom">
          © 2026 Eventous. All rights reserved.
        </div>
      </dialog>
    </>
  );
}