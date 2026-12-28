"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

/* ---------- Helpers ---------- */

const rupees = (amount) => `Rs. ${Number(amount).toLocaleString("en-PK")}`;

const startsAt = (e) => Date.parse(e.date + "T" + e.time + "+05:00");
const formatDate = (e) =>
  new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(startsAt(e)) + " PKT";
const snapshot = (e) =>
  JSON.stringify([
    e.id,
    e.title,
    e.date,
    e.time,
    e.venue,
    e.location,
    Number(e.price),
  ]);
async function readJson(response) {
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error(
      "Unexpected server response. Please check your booking before trying again.",
    );
  return response.json();
}
async function loadEvent(id) {
  const response = await fetch("/api/public-events/" + encodeURIComponent(id), {
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (response.status === 404)
    throw new Error("This event has started or is no longer available.");
  if (!response.ok)
    throw new Error("Unable to refresh this event. Please try again.");
  const item = await readJson(response);
  if (
    !item ||
    String(item.id) !== String(id) ||
    !(startsAt(item) > Date.now()) ||
    item.price == null ||
    !Number.isFinite(Number(item.price)) ||
    Number(item.price) < 0
  )
    throw new Error("Event details are unavailable.");
  return item;
}
/* ---------- Icons ---------- */

const paths = {
  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",

  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.9L7.7 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.9-.6l3 .5a2 2 0 0 1 2.1 2.4z",

  card: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4",

  lock: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4M12 15v3",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  plus: "M12 5v14M5 12h14",

  minus: "M5 12h14",

  arrow: "M5 12h14M13 6l6 6-6 6",

  check: "M5 12l4 4L19 6",

  message:
    "M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h6",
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
      <path d={paths[name]} />
    </svg>
  );
}

/* ---------- Page styles ---------- */

const pageStyles = `

.eb-root {
  --eb-bg: #f1f5f9;
  --eb-text: #172033;
  --eb-muted: #526078;
  --eb-icon: #9a6009;
  --eb-glass: rgba(255,255,255,.62);
  --eb-border: rgba(255,255,255,.85);
  --eb-input: rgba(255,255,255,.60);
  --eb-input-border: rgba(15,23,42,.18);
  --eb-rule: rgba(15,23,42,.12);
  --eb-highlight: rgba(255,255,255,.95);
  --eb-shadow: rgba(15,23,42,.09);
  --eb-button: #172033;
  --eb-button-hover: #2c3b54;
  --eb-button-text: #ffffff;

  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--eb-bg);
  color: var(--eb-text);
  -webkit-font-smoothing: antialiased;
}

.eb-root *,
.eb-root *::before,
.eb-root *::after {
  box-sizing: border-box;
}

.eb-root main {
  flex: 1;
}

.eb-root button,
.eb-root input {
  font-family: inherit;
}

.eb-root a,
.eb-root button,
.eb-root input {
  -webkit-tap-highlight-color: transparent;
}

/* ---------- Layout ---------- */

.eb-main {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 58px 24px 80px;
}

/* ---------- Heading ---------- */

.eb-heading {
  max-width: 720px;
  margin: 0 auto 46px;
  text-align: center;
}

.eb-heading h1 {
  margin: 0;
  color: var(--eb-text);
  font-size: clamp(36px,4.8vw,54px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.eb-heading p {
  max-width: 570px;
  margin: 16px auto 0;
  color: var(--eb-muted);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.8;
}

/* ---------- Grid ---------- */

.eb-grid {
  display: grid;
  grid-template-columns:
    minmax(0,1.4fr)
    minmax(0,1fr);
  align-items: start;
  gap: 28px;
}

/* ---------- Glass panels ---------- */

.eb-panel {
  min-width: 0;
  padding: 34px;
  border: 1px solid var(--eb-border);
  border-radius: 24px;
  background: var(--eb-glass);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  backdrop-filter: blur(22px) saturate(160%);
  box-shadow:
    inset 0 1px 0 var(--eb-highlight),
    0 14px 36px -15px var(--eb-shadow);
}

.eb-panel h2 {
  margin: 0;
  color: var(--eb-text);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -.035em;
  line-height: 1.35;
}

.eb-panel-title {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}

.eb-icon-box {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(245,165,36,.22);
  border-radius: 14px;
  background: rgba(245,165,36,.13);
  color: var(--eb-icon);
}

.eb-panel-title p {
  margin: 5px 0 0;
  color: var(--eb-muted);
  font-size: 14px;
  line-height: 1.6;
}

/* ---------- Form ---------- */

.eb-field {
  display: block;
  margin-bottom: 22px;
}

.eb-field-label {
  display: block;
  margin-bottom: 9px;
  color: var(--eb-text);
  font-size: 14px;
  font-weight: 700;
}

.eb-input {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  padding: 0 16px;
  border: 1px solid var(--eb-input-border);
  border-radius: 13px;
  background: var(--eb-input);
  color: var(--eb-muted);
  transition:
    border-color .2s,
    box-shadow .2s;
}

.eb-input:focus-within {
  border-color: var(--eb-text);
  box-shadow: 0 0 0 3px rgba(100,116,139,.12);
}

.eb-input input {
  flex: 1;
  width: 100%;
  min-width: 0;
  padding: 14px 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--eb-text);
  font-size: 16px;
  font-weight: 500;
}

.eb-input input:focus-visible {
  outline: none;
}

.eb-input input::placeholder {
  color: #64748b;
  font-weight: 400;
}

/* ---------- Ticket controls ---------- */

.eb-tickets {
  margin: 28px 0;
  padding-top: 25px;
  border-top: 1px solid var(--eb-rule);
}

.eb-tickets h3 {
  margin: 0;
  color: var(--eb-text);
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.eb-ticket-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-top: 16px;
}

.eb-counter {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px;
  border: 1px solid var(--eb-input-border);
  border-radius: 15px;
  background: var(--eb-input);
}

.eb-counter button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--eb-text);
  cursor: pointer;
}

.eb-counter button:hover:not(:disabled) {
  background: rgba(245,165,36,.18);
}

.eb-counter button:disabled {
  opacity: .3;
  cursor: not-allowed;
}

.eb-counter strong {
  min-width: 36px;
  color: var(--eb-text);
  font-size: 19px;
  font-weight: 800;
  text-align: center;
}

.eb-limit {
  color: var(--eb-muted);
  font-size: 14px;
  font-weight: 500;
}

/* ---------- Payment method ---------- */

.eb-payment {
  margin-bottom: 25px;
  padding-top: 25px;
  border-top: 1px solid var(--eb-rule);
}

.eb-payment h3 {
  margin: 0 0 16px;
  color: var(--eb-text);
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.eb-payment-option {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border: 1px solid rgba(245,165,36,.48);
  border-radius: 15px;
  background: rgba(245,165,36,.07);
}

.eb-payment-option > svg {
  color: var(--eb-icon);
}

.eb-payment-option strong {
  display: block;
  color: var(--eb-text);
  font-size: 15px;
  font-weight: 750;
}

.eb-payment-option p {
  margin: 4px 0 0;
  color: var(--eb-muted);
  font-size: 13px;
  line-height: 1.6;
}

.eb-payment-check {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 23px;
  height: 23px;
  margin-left: auto;
  border-radius: 50%;
  background: #f5a524;
  color: #172033;
}

/* ---------- Button ---------- */

.eb-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 56px;
  padding: 15px 20px;
  border: 0;
  border-radius: 14px;
  background: var(--eb-button);
  color: var(--eb-button-text);
  font-size: 16px;
  font-weight: 750;
  line-height: 1.5;
  text-decoration: none;
  cursor: pointer;
  transition:
    background .22s,
    transform .22s;
}

.eb-button:hover:not(:disabled) {
  background: var(--eb-button-hover);
  transform: translateY(-2px);
}

.eb-button:disabled {
  opacity: .65;
  cursor: wait;
}

.eb-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 15px;
  color: var(--eb-muted);
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
}

/* ---------- Summary ---------- */

.eb-summary {
  position: sticky;
  top: 96px;
}

.eb-event-title {
  margin: 0 0 20px;
  color: var(--eb-text);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: -.035em;
}

.eb-meta {
  display: flex;
  align-items: center;
  gap: 11px;
  margin: 12px 0;
  color: var(--eb-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
}

.eb-meta svg {
  color: var(--eb-icon);
}

.eb-lines {
  display: grid;
  gap: 16px;
  margin: 26px 0 0;
  padding-top: 23px;
  border-top: 1px solid var(--eb-rule);
}

.eb-lines > div {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  color: var(--eb-muted);
  font-size: 15px;
}

.eb-lines dd {
  margin: 0;
  color: var(--eb-text);
  font-weight: 750;
  text-align: right;
  overflow-wrap: anywhere;
}

.eb-lines .eb-total {
  align-items: center;
  padding-top: 20px;
  border-top: 1px dashed var(--eb-rule);
  color: var(--eb-text);
  font-size: 18px;
  font-weight: 800;
}

.eb-lines .eb-total dd {
  color: var(--eb-icon);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -.035em;
}

.eb-demo {
  margin-top: 24px;
  padding: 15px;
  border: 1px solid rgba(245,165,36,.22);
  border-radius: 12px;
  background: rgba(245,165,36,.08);
  color: var(--eb-muted);
  font-size: 13px;
  line-height: 1.7;
}

/* ---------- Errors ---------- */

.eb-error {
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid rgba(220,38,38,.20);
  border-radius: 13px;
  background: rgba(220,38,38,.07);
  color: #b91c1c;
  font-size: 14px;
  line-height: 1.7;
}

.eb-error a {
  color: inherit;
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ---------- Success and loading ---------- */

.eb-result {
  max-width: 590px;
  margin: 35px auto;
  text-align: center;
}

.eb-result h1 {
  margin: 0;
  color: var(--eb-text);
  font-size: clamp(28px,4vw,38px);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -.04em;
}

.eb-result p {
  margin: 15px 0 25px;
  color: var(--eb-muted);
  font-size: 15px;
  line-height: 1.8;
}

.eb-result .eb-lines {
  margin-bottom: 28px;
  text-align: left;
}

.eb-success-icon {
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  margin: 0 auto 22px;
  border-radius: 50%;
  background: rgba(22,163,74,.12);
  color: #15803d;
}

.eb-spinner {
  width: 30px;
  height: 30px;
  margin: 0 auto 20px;
  border: 3px solid var(--eb-rule);
  border-top-color: #f5a524;
  border-radius: 50%;
  animation: ebSpin .7s linear infinite;
}

@keyframes ebSpin {
  to {
    transform: rotate(360deg);
  }
}

/* ---------- Footer ---------- */

.eb-root .footer {
  margin-top: auto;
  color: #ffffff;
}

.eb-root .footer-container {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 40px;
}

.eb-root .footer-brand .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.eb-root .footer-brand p {
  max-width: 280px;
  margin-top: 14px;
  color: rgba(255,255,255,.72);
  font-size: 15px;
  line-height: 1.8;
}

.eb-root .footer-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.eb-root .footer-column h4 {
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
}

.eb-root .footer-column a,
.eb-root .footer-column > span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255,255,255,.75);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.eb-root .footer-column a:hover {
  color: #f5a524;
}

.eb-root .footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255,255,255,.12);
  color: rgba(255,255,255,.68);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .eb-root {
  --eb-bg: #0b0f19;
  --eb-text: #f1f5f9;
  --eb-muted: #b0bdcd;
  --eb-icon: #f5b942;
  --eb-glass: rgba(25,34,50,.65);
  --eb-border: rgba(255,255,255,.12);
  --eb-highlight: rgba(255,255,255,.09);
  --eb-shadow: rgba(0,0,0,.35);
  --eb-rule: rgba(255,255,255,.12);
  --eb-input: rgba(8,15,27,.50);
  --eb-input-border: rgba(255,255,255,.20);
  --eb-button: #f5a524;
  --eb-button-hover: #ffb940;
  --eb-button-text: #172033;
}

:root[data-theme="dark"] .eb-input input::placeholder {
  color: #94a3b8;
}

:root[data-theme="dark"] .eb-error {
  color: #fca5a5;
}

:root[data-theme="dark"] .eb-success-icon {
  color: #4ade80;
}

/* ---------- Responsive ---------- */

@media (max-width: 960px) {
  .eb-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 850px) {
  .eb-grid {
    grid-template-columns: minmax(0,1fr);
    gap: 24px;
  }

  .eb-summary {
    position: static;
    order: -1;
  }
}

@media (max-width: 620px) {
  .eb-main {
    padding: 40px 16px 60px;
  }

  .eb-heading {
    margin-bottom: 32px;
  }

  .eb-heading h1 {
    font-size: 35px;
  }

  .eb-heading p {
    font-size: 15px;
  }

  .eb-panel {
    padding: 24px 20px;
    border-radius: 20px;
  }

  .eb-panel h2 {
    font-size: 20px;
  }

  .eb-panel-title {
    gap: 12px;
  }

  .eb-button {
    font-size: 15px;
  }

  .eb-payment-option {
    padding: 14px;
    gap: 10px;
  }
}

@media (max-width: 560px) {
  .eb-root .footer-container {
    grid-template-columns: minmax(0,1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eb-button {
    transition: none;
  }

  .eb-spinner {
    animation: none;
  }
}

`;

/* ---------- Loading ---------- */

function Loading() {
  return (
    <div className="eb-panel eb-result" role="status">
      <div className="eb-spinner" />
      <p>Loading booking details...</p>
    </div>
  );
}

/* ---------- Booking confirmation ---------- */

// Embed a high-resolution ticket as a single PDF page. All offsets count bytes.
async function ticketPDF(canvas) {
  const jpeg = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.96),
  );
  if (!jpeg || jpeg.type !== "image/jpeg") throw Error("Image export failed");
  const parts = [],
    offsets = [0],
    encoder = new TextEncoder();
  let length = 0;
  function write(value) {
    const bytes = typeof value === "string" ? encoder.encode(value) : value;
    parts.push(bytes);
    length += bytes.size ?? bytes.length;
  }
  function object(id, body) {
    offsets[id] = length;
    write(id + " 0 obj\n" + body);
  }
  write("%PDF-1.4\n%äöüß\n");
  object(1, "<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  object(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  object(
    3,
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 432 612] /Resources << /XObject << /Ticket 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
  );
  object(
    4,
    `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.size} >>\nstream\n`,
  );
  write(jpeg);
  write("\nendstream\nendobj\n");
  const draw = "q 432 0 0 612 0 0 cm /Ticket Do Q\n";
  object(5, `<< /Length ${draw.length} >>\nstream\n${draw}endstream\nendobj\n`);
  const start = length;
  write("xref\n0 6\n0000000000 65535 f \n");
  for (const pos of offsets.slice(1))
    write(String(pos).padStart(10, "0") + " 00000 n \n");
  write(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(parts, { type: "application/pdf" });
}

async function downloadTicket(r) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1728;
  canvas.height = 2448;
  const c = canvas.getContext("2d");
  c.scale(4, 4);
  const navy = "#101d35",
    gold = "#ffb32e",
    muted = "#50617a",
    white = "#ffffff";
  const family = getComputedStyle(
    document.querySelector(".eb-root"),
  ).fontFamily;
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function text(value, x, y, size, color = navy, width = 368, weight = 700) {
    c.fillStyle = color;
    c.font = weight + " " + size + "px " + family;
    c.fillText(String(value), x, y, width);
  }
  function wrap(value, y, size, height, color = navy) {
    let lines = [];
    const chars = Array.from(String(value).trim().replace(/\s+/g, " "));
    do {
      c.font = "700 " + size + "px " + family;
      lines = [];
      let line = "";
      for (const ch of chars) {
        if (c.measureText(line + ch).width > 366) {
          const split = line.lastIndexOf(" ");
          if (split > line.length / 2) {
            lines.push(line.slice(0, split));
            line = line.slice(split + 1);
          } else {
            lines.push(line);
            line = "";
          }
        }
        line += ch;
      }
      lines.push(line);
      if (lines.length * size * 1.25 <= height || size <= 7) break;
      size--;
    } while (true);
    const step = Math.min(size * 1.25, height / lines.length);
    lines.forEach((line, i) =>
      text(line, 32, y + step * (i + 0.8), Math.min(size, step * 0.83), color),
    );
  }
  box(0, 0, 432, 612, "#edf2f9");
  box(0, 0, 432, 186, navy);
  box(32, 29, 28, 18, white);
  for (const x of [32, 60]) {
    c.fillStyle = navy;
    c.beginPath();
    c.arc(x, 38, 3.5, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = gold;
  c.fill(new Path2D("M46 31L48 36L53 38L48 40L46 45L44 40L39 38L44 36Z"));
  text("Eventous", 69, 45, 19, white);
  text("SANDBOX  /  E-TICKET", 270, 42, 10, gold, 130);
  wrap(r.eventTitle, 68, 29, 103, white);
  box(0, 186, 432, 4, gold);
  box(16, 206, 400, 330, white);
  const label = (s, x, y) => text(s, x, y, 10, muted);
  label("DATE & TIME  /  PKT", 32, 231);
  text(
    formatDate({ date: r.date, time: r.time }).replace(/ PKT$/, ""),
    32,
    254,
    16,
  );
  label("VENUE", 32, 281);
  wrap(
    [r.venue, r.location].filter(Boolean).join(", ") || "To be announced",
    288,
    15,
    58,
  );
  label("BOOKED BY", 32, 366);
  wrap(r.customerName || "Eventous guest", 372, 15, 42);
  for (let x = 20; x < 410; x += 9) box(x, 426, 5, 1, "#bdc9db");
  label("BOOKING ID", 32, 469);
  label("TICKETS", 170, 469);
  label("TOTAL PAID", 255, 469);
  text("#" + r.bookingId, 32, 494, 17, navy, 126);
  text(r.quantity, 170, 494, 17);
  text(rupees(r.total), 255, 494, 17, navy, 145);
  box(0, 552, 432, 60, navy);
  text("Safepay Sandbox", 32, 576, 12, gold);
  text(
    "Test payment only. This demo ticket is not valid for entry.",
    32,
    596,
    11,
    white,
    368,
    500,
  );
  const url = URL.createObjectURL(await ticketPDF(canvas));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Eventous-Ticket-" + r.bookingId + ".pdf";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function Poster({ item }) {
  if (!item?.image?.startsWith("https://")) return null;
  return (
    <div
      role="img"
      aria-label="Event poster"
      style={{
        height: 200,
        borderRadius: 15,
        margin: "12px 0 18px",
        background:
          'center/contain no-repeat #101828 url("' +
          encodeURI(item.image) +
          '")',
      }}
    />
  );
}
function PaymentSuccess({ event, receipt }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const eligible =
    receipt.paymentStatus === "sandbox_paid" &&
    receipt.bookingId &&
    receipt.eventTitle &&
    Number.isFinite(startsAt(receipt)) &&
    !["cancelled", "canceled", "refunded", "rejected"].includes(
      String(receipt.bookingStatus).toLowerCase(),
    );
  async function saveTicket() {
    if (!eligible || busy) return;
    setBusy(true);
    setError("");
    try {
      await downloadTicket(receipt);
    } catch {
      setError("Unable to download the PDF. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="eb-panel eb-result">
      <div className="eb-success-icon">
        <Icon name="check" size={42} />
      </div>

      <h1>Test Payment Successful!</h1>
      <Poster item={receipt} />

      <p>
        Your sandbox payment has been verified and your booking has been saved.
      </p>

      <dl className="eb-lines">
        <div>
          <dt>Booking ID</dt>
          <dd>#{receipt.bookingId}</dd>
        </div>

        <div>
          <dt>Event</dt>
          <dd>{event.title}</dd>
        </div>

        <div>
          <dt>Tickets</dt>
          <dd>{receipt.quantity}</dd>
        </div>

        <div>
          <dt>Payment</dt>
          <dd>Safepay Sandbox</dd>
        </div>


        <div className="eb-total">
          <dt>Total</dt>
          <dd>{rupees(receipt.total)}</dd>
        </div>
      </dl>

      {eligible ? (
        <button
          type="button"
          className="eb-button"
          style={{ background: "#ffb32e", color: "#101d35", marginBottom: 12 }}
          onClick={saveTicket}
          disabled={busy}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
          </svg>
          {busy ? "Preparing PDF…" : "Download ticket (PDF)"}
        </button>
      ) : (
        <p>Ticket download unavailable for this booking.</p>
      )}
      {error && <p role="alert">{error}</p>}
      <Link href="/events" className="eb-button">
        Explore more events
        <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}

/* ---------- Booking form ---------- */

function BookingForm({ event: initialEvent, paymentStatus }) {
  const [event, setEvent] = useState(initialEvent);
  const [approved, setApproved] = useState(snapshot(initialEvent));
  const [warning, setWarning] = useState("");
  const changed = approved !== snapshot(event);
  const [quantity, setQuantity] = useState(1);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);

  const [error, setError] = useState(
    paymentStatus === "cancelled"
      ? "Payment was cancelled. You can try again."
      : "",
  );

  const submittingRef = useRef(false);

  const total = (Math.round(Number(event.price) * 100) * quantity) / 100;
  useEffect(() => {
    let active = true,
      pending = false;
    async function refresh() {
      if (document.hidden || pending || submittingRef.current) return;
      pending = true;
      try {
        const next = await loadEvent(initialEvent.id);
        if (active && !submittingRef.current) {
          setEvent(next);
          setWarning("");
        }
      } catch (err) {
        if (active && !submittingRef.current) setWarning(err.message);
      } finally {
        pending = false;
      }
    }
    const timer = setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [initialEvent.id]);

  const loginUrl = `/login?next=${encodeURIComponent(`/booking/${event.id}`)}`;

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;

      if (mounted && user) {
        setCustomer((current) => ({
          ...current,
          name: current.name || user.user_metadata?.full_name || "",
          email: current.email || user.email || "",
        }));
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const updateCustomer = (e) => {
    const { name, value } = e.target;

    setCustomer((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
    setNeedsLogin(false);
  };

  const handlePayment = async (e) => {
    e.preventDefault();

    if (submittingRef.current || changed || warning) return;

    setError("");
    setNeedsLogin(false);

    const name = customer.name.trim();
    const email = customer.email.trim();
    const phone = customer.phone.replace(/[\s()-]/g, "");

    if (name.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^\+?[0-9]{10,15}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        setNeedsLogin(true);

        throw new Error("Please log in to continue with payment.");
      }

      const next = await loadEvent(event.id);
      if (snapshot(next) !== snapshot(event)) {
        setEvent(next);
        throw new Error(
          "The event changed before checkout. Review the updated booking summary.",
        );
      }
      const response = await fetch("/api/checkout", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },

        body: JSON.stringify({
          eventId: event.id,
          expectedEvent: snapshot(event),
          quantity,
          name,
          email,
          phone,
        }),
      });

      const data = await readJson(response);

      if (!response.ok) {
        if (response.status === 409 || response.status === 404) {
          setEvent(await loadEvent(event.id));
        }
        if (response.status === 401) {
          setNeedsLogin(true);
        }

        throw new Error(data.error || "Unable to start payment.");
      }

      if (!data.checkoutUrl) {
        throw new Error("Payment link was not generated.");
      }

      window.location.assign(data.checkoutUrl);
    } catch (err) {
      setError(err.message || "Please try again.");

      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="eb-heading">
        <h1>Book your tickets</h1>

        <p>
          Enter your contact details and choose how many tickets you would like
          to reserve.
        </p>
      </header>

      <div className="eb-grid">
        <form className="eb-panel" onSubmit={handlePayment}>
          <div className="eb-panel-title">
            <span className="eb-icon-box">
              <Icon name="user" size={24} />
            </span>

            <div>
              <h2>Your information</h2>
              <p>Enter the ticket holder’s details.</p>
            </div>
          </div>

          <label className="eb-field">
            <span className="eb-field-label">Full name</span>

            <span className="eb-input">
              <Icon name="user" />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                autoComplete="name"
                value={customer.name}
                onChange={updateCustomer}
                minLength={2}
                maxLength={100}
                disabled={submitting}
                required
              />
            </span>
          </label>

          <label className="eb-field">
            <span className="eb-field-label">Email address</span>

            <span className="eb-input">
              <Icon name="mail" />

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={customer.email}
                onChange={updateCustomer}
                maxLength={254}
                disabled={submitting}
                required
              />
            </span>
          </label>

          <label className="eb-field">
            <span className="eb-field-label">Phone number</span>

            <span className="eb-input">
              <Icon name="phone" />

              <input
                type="tel"
                name="phone"
                placeholder="0300 1234567"
                autoComplete="tel"
                value={customer.phone}
                onChange={updateCustomer}
                maxLength={20}
                disabled={submitting}
                required
              />
            </span>
          </label>

          <div className="eb-tickets">
            <h3>Number of tickets</h3>

            <div className="eb-ticket-row">
              <div className="eb-counter">
                <button
                  type="button"
                  disabled={quantity <= 1 || submitting}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Remove one ticket"
                >
                  <Icon name="minus" />
                </button>

                <strong aria-live="polite">{quantity}</strong>

                <button
                  type="button"
                  disabled={quantity >= 10 || submitting}
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Add one ticket"
                >
                  <Icon name="plus" />
                </button>
              </div>

              <span className="eb-limit">Maximum 10 tickets</span>
            </div>
          </div>

          <section className="eb-payment">
            <h3>Payment method</h3>

            <div className="eb-payment-option">
              <Icon name="card" size={26} />

              <div>
                <strong>Safepay Checkout</strong>
                <p>Debit or credit card · Test mode</p>
              </div>

              <span className="eb-payment-check">
                <Icon name="check" size={16} />
              </span>
            </div>
          </section>
          {warning && (
            <div className="eb-error" role="alert">
              {warning} <Link href="/booking">Choose another event</Link>
            </div>
          )}
          {changed && !warning && (
            <div className="eb-error" role="alert">
              The event details have changed. Check the date, venue and total of{" "}
              {rupees(total)} before continuing.
              <button
                type="button"
                className="eb-button"
                onClick={() => {
                  setApproved(snapshot(event));
                  setError("");
                }}
              >
                Accept updated details
              </button>
            </div>
          )}
          {error && (
            <div className="eb-error" role="alert">
              {error}

              {needsLogin && (
                <>
                  {" "}
                  <Link href={loginUrl}>Log in</Link>
                </>
              )}
            </div>
          )}

          <button
            type="submit"
            className="eb-button"
            disabled={submitting || changed || Boolean(warning)}
          >
            {submitting ? (
              "Opening Safepay..."
            ) : (
              <>
                Proceed to Payment · {rupees(total)}
                <Icon name="arrow" size={19} />
              </>
            )}
          </button>

          <p className="eb-note">
            <Icon name="lock" size={16} />
            Card details are entered on Safepay.
          </p>
        </form>

        <aside className="eb-panel eb-summary">
          <div className="eb-panel-title">
            <span className="eb-icon-box">
              <Icon name="ticket" size={24} />
            </span>

            <h2>Booking summary</h2>
          </div>

          <Poster item={event} />
          <h3 className="eb-event-title">{event.title}</h3>

          <p className="eb-meta">
            <Icon name="calendar" size={19} />
            {formatDate(event)}
          </p>

          <p className="eb-meta">
            <Icon name="pin" size={19} />
            {[event.venue, event.location].filter(Boolean).join(", ")}
          </p>

          <dl className="eb-lines">
            <div>
              <dt>Ticket price</dt>
              <dd>{rupees(event.price)}</dd>
            </div>

            <div>
              <dt>Quantity</dt>
              <dd>{quantity}</dd>
            </div>

            <div>
              <dt>Payment method</dt>
              <dd>Safepay</dd>
            </div>

            <div className="eb-total">
              <dt>Total</dt>

              <dd aria-live="polite">{rupees(total)}</dd>
            </div>
          </dl>

          <div className="eb-demo">
            <strong>Sandbox payment</strong>
            <br />
            This checkout is for demonstration purposes. No real money will be
            charged.
          </div>
        </aside>
      </div>
    </>
  );
}

/* ---------- Load event and receipt ---------- */

function BookingContent({ id }) {
  const searchParams = useSearchParams();

  const orderId = searchParams.get("order");
  const paymentStatus = searchParams.get("payment");

  const [event, setEvent] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError("");
      setReceipt(null);

      try {
        if (!/^[1-9]\d*$/.test(String(id))) {
          throw new Error("Invalid event.");
        }

        if (paymentStatus === "review") return;
        if (!orderId) {
          if (paymentStatus === "success")
            throw new Error(
              "Missing receipt reference. Contact support before paying again.",
            );
          const item = await loadEvent(id);
          if (mounted) setEvent(item);
          return;
        }
        if (orderId) {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (!session) {
            throw new Error("Please log in to view your booking receipt.");
          }

          const response = await fetch(
            `/api/checkout?order=${encodeURIComponent(orderId)}`,
            {
              headers: {
                Authorization: `Bearer ${session.access_token}`,
              },
              cache: "no-store",
            },
          );

          const result = await readJson(response);

          if (!response.ok || String(result.eventId) !== String(id)) {
            throw new Error("Your payment receipt could not be verified.");
          }

          let titleResult;
          try {
            titleResult = await supabase
              .from("events")
              .select("title")
              .eq("id", id)
              .maybeSingle();
          } catch {
            titleResult = null;
          }
          if (mounted) {
            setEvent({
              id,
              title:
                result.eventTitle || titleResult?.data?.title || "Event #" + id,
            });
            setReceipt(result);
          }
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [id, orderId, paymentStatus]);

  if (loading) {
    return <Loading />;
  }

  if (paymentStatus === "review") {
    return (
      <section className="eb-panel eb-result">
        <h1>Payment needs review</h1>

        <p>
          Your payment return was received, but the booking could not be saved.
          Please contact support before attempting another payment.
        </p>

        <Link href="/contact" className="eb-button">
          Contact support
        </Link>
      </section>
    );
  }

  if (error || !event) {
    return (
      <section className="eb-panel eb-result">
        <h1>Booking unavailable</h1>

        <p>{error || "Event not found."}</p>

        <Link href="/events" className="eb-button">
          Explore events
        </Link>
      </section>
    );
  }

  if (receipt) {
    return <PaymentSuccess event={event} receipt={receipt} />;
  }

  return (
    <BookingForm key={event.id} event={event} paymentStatus={paymentStatus} />
  );
}

/* ---------- Main page ---------- */

export default function BookingClient({ id }) {
  return (
    <div className={`${font.className} eb-root`}>
      <style>{pageStyles}</style>

      <Navbar />

      <main className="eb-main">
        <Suspense fallback={<Loading />}>
          <BookingContent key={id} id={id} />
        </Suspense>
      </main>
    </div>
  );
}
