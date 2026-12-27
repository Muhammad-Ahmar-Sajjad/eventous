"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

/* ---------- Page styles ---------- */

const pageStyles = `

/* ---------- Base ---------- */

.lg-root {

  --lg-bg: #f1f5f9;
  --lg-text: #172033;
  --lg-muted: #526078;
  --lg-accent: #f5a524;
  --lg-icon: #956009;

  --lg-glass: rgba(255,255,255,.65);
  --lg-border: rgba(255,255,255,.85);
  --lg-highlight: rgba(255,255,255,.95);
  --lg-shadow: rgba(15,23,42,.10);
  --lg-rule: rgba(15,23,42,.12);

  --lg-input: rgba(255,255,255,.65);
  --lg-input-border: rgba(15,23,42,.18);
  --lg-placeholder: #64748b;

  --lg-button: #172033;
  --lg-button-hover: #2c3b54;
  --lg-button-text: #ffffff;

  display: flex;
  flex-direction: column;
  min-height: 100vh;

  background: var(--lg-bg);
  color: var(--lg-text);

  -webkit-font-smoothing: antialiased;
}

.lg-root *,
.lg-root *::before,
.lg-root *::after {
  box-sizing: border-box;
}

.lg-root main {
  flex: 1;
}

.lg-main button,
.lg-main input {
  font-family: inherit;
}

.lg-main a,
.lg-main button,
.lg-main input {
  -webkit-tap-highlight-color: transparent;
}

.lg-main :focus-visible {
  outline: 3px solid var(--lg-accent);
  outline-offset: 4px;
}

/* ---------- Layout ---------- */

.lg-main {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  max-width: 1200px;

  margin: 0 auto;
  padding: 48px 24px 80px;
}

.lg-layout {
  display: grid;
  grid-template-columns:
    minmax(0,1fr)
    minmax(0,1.08fr);

  align-items: stretch;
  gap: 28px;
  width: 100%;
}

/* ---------- Login Image ---------- */

.lg-visual {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  width: 100%;
  min-height: 0;
  aspect-ratio: 1 / 1;
  align-self: center;
  padding: 0;
  border-radius: 24px;
  background: #020d23;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.15);
}

.lg-visual-image {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image: url("/login.png");
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
}

.lg-visual::before,
.lg-visual::after,
.lg-visual-content {
  display: none;
}

/* ---------- Event photograph ---------- */

.lg-visual {
  position: relative;
  isolation: isolate;

  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  min-width: 0;
  min-height: 615px;
  overflow: hidden;
  padding: 46px;

  border: 1px solid rgba(255,255,255,.15);
  border-radius: 26px;

  background: #172033;
  color: #ffffff;

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.12),
    0 18px 45px rgba(15,23,42,.16);

  animation: lgFadeUp .55s ease both;
}

.lg-visual-image {
  position: absolute;
  inset: 0;
 z-index: -2;
background-image: url("/login.png");
background-size: cover;
background-position: center;
background-repeat: no-repeat;
}

.lg-visual::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;

  background:
    linear-gradient(
      180deg,
      rgba(10,17,32,.18) 0%,
      rgba(10,17,32,.40) 35%,
      rgba(10,17,32,.88) 75%,
      rgba(10,17,32,.97) 100%
    );

  pointer-events: none;
}

.lg-visual-content {
  position: relative;
  max-width: 440px;
}

.lg-visual-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  margin-bottom: 19px;

  color: #f5b942;

  font-size: 12px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.lg-visual-eyebrow::before {
  content: "";
  width: 30px;
  height: 3px;
  border-radius: 999px;
  background: #f5a524;
}

.lg-visual h2 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(34px,3.8vw,49px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.lg-visual h2 span {
  color: #f5a524;
}

.lg-visual p {
  max-width: 415px;
  margin: 20px 0 0;
  color: rgba(255,255,255,.83);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.85;
  text-wrap: pretty;
}

/* ---------- Benefits ---------- */

.lg-benefits {
  display: grid;
  gap: 17px;

  margin-top: 30px;
  padding-top: 28px;

  border-top: 1px solid rgba(255,255,255,.20);
}

.lg-benefit {
  display: flex;
  align-items: center;
  gap: 13px;

  color: rgba(255,255,255,.94);

  font-size: 14px;
  font-weight: 600;
  line-height: 1.6;
}

.lg-benefit-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 38px;
  height: 38px;

  border: 1px solid rgba(255,255,255,.18);
  border-radius: 11px;

  background: rgba(255,255,255,.10);
  color: #f5b942;

  -webkit-backdrop-filter: blur(15px);
  backdrop-filter: blur(15px);
}

/* ---------- Login glass panel ---------- */

.lg-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;

  min-width: 0;
  padding: clamp(30px,4vw,48px);

  border: 1px solid var(--lg-border);
  border-radius: 26px;

  background: var(--lg-glass);
  color: var(--lg-text);

  -webkit-backdrop-filter: blur(24px) saturate(160%);
  backdrop-filter: blur(24px) saturate(160%);

  box-shadow:
    inset 0 1px 0 var(--lg-highlight),
    0 18px 45px -18px var(--lg-shadow);

  animation: lgFadeUp .55s .08s ease both;
}

/* ---------- Heading ---------- */

.lg-heading {
  margin-bottom: 31px;
}

.lg-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 12px;

  color: var(--lg-icon);

  font-size: 12px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.lg-heading h1 {
  margin: 0;

  color: var(--lg-text);

  font-size: clamp(31px,3.3vw,41px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.lg-heading p {
  margin: 13px 0 0;
  color: var(--lg-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.75;
}

/* ---------- Form ---------- */

.lg-form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.lg-field {
  display: block;
  min-width: 0;
}

.lg-label {
  display: block;
  margin-bottom: 9px;
  color: var(--lg-text);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -.01em;
  line-height: 1.5;
}

.lg-input-wrap {
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  min-height: 54px;
  padding: 0 16px;

  border: 1px solid var(--lg-input-border);
  border-radius: 13px;

  background: var(--lg-input);
  color: var(--lg-muted);

  transition:
    border-color .22s ease,
    box-shadow .22s ease;
}

.lg-input-wrap > svg {
  flex-shrink: 0;
}

.lg-input-wrap:hover {
  border-color: #94a3b8;
}

.lg-input-wrap:focus-within {
  border-color: var(--lg-text);
  color: var(--lg-text);
  box-shadow: 0 0 0 3px rgba(100,116,139,.12);
}

.lg-input-wrap input {
  flex: 1;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 14px 0;

  border: 0;
  outline: none;

  background: transparent;
  color: var(--lg-text);

  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
}

.lg-input-wrap input:focus,
.lg-input-wrap input:focus-visible {
  outline: none;
  box-shadow: none;
}

.lg-input-wrap input::placeholder {
  color: var(--lg-placeholder);
  font-weight: 400;
}

.lg-input-wrap input:disabled {
  opacity: .7;
  cursor: wait;
}

/* ---------- Browser autofill ---------- */

.lg-input-wrap input:-webkit-autofill,
.lg-input-wrap input:-webkit-autofill:hover,
.lg-input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #f8fafc inset;
  -webkit-text-fill-color: #172033;
  caret-color: #172033;
}

/* ---------- Password visibility ---------- */

.lg-password-wrap {
  padding-right: 7px;
}

.lg-eye {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 40px;
  height: 40px;
  padding: 0;

  border: 0;
  border-radius: 10px;

  background: transparent;
  color: var(--lg-muted);

  cursor: pointer;

  transition:
    background .2s ease,
    color .2s ease;
}

.lg-eye:hover {
  background: rgba(100,116,139,.10);
  color: var(--lg-text);
}

/* ---------- Forgot password ---------- */

.lg-forgot-row {
  display: flex;
  justify-content: flex-end;
  margin-top: -7px;
}

.lg-text-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  padding: 0;
  border: 0;
  background: transparent;

  color: var(--lg-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.6;
  text-decoration: none;

  cursor: pointer;
  transition: color .2s ease;
}

.lg-text-button:hover {
  color: var(--lg-icon);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.lg-text-button:disabled {
  opacity: .6;
  cursor: wait;
}

/* ---------- Primary button ---------- */

.lg-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;

  width: 100%;
  min-height: 55px;
  padding: 15px 22px;

  border: 0;
  border-radius: 14px;

  background: var(--lg-button);
  color: var(--lg-button-text);

  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.015em;
  line-height: 1.4;

  cursor: pointer;
  text-decoration: none;

  transition:
    background .22s ease,
    transform .22s ease,
    box-shadow .22s ease;
}

.lg-submit:hover:not(:disabled) {
  background: var(--lg-button-hover);
  color: var(--lg-button-text);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(15,23,42,.15);
}

.lg-submit:active:not(:disabled) {
  transform: translateY(0);
}

.lg-submit:disabled {
  opacity: .65;
  cursor: wait;
}

.lg-submit svg {
  transition: transform .22s ease;
}

.lg-submit:hover:not(:disabled) svg {
  transform: translateX(3px);
}

/* ---------- Register link ---------- */

.lg-register {
  margin: 27px 0 0;
  padding-top: 24px;
  border-top: 1px solid var(--lg-rule);
  color: var(--lg-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
  text-align: center;
}

.lg-register a {
  margin-left: 4px;
  color: var(--lg-text);
  font-weight: 800;
  text-decoration: none;
  transition: color .2s ease;
}

.lg-register a:hover {
  color: var(--lg-icon);
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ---------- Error messages ---------- */

.lg-error {
  display: flex;
  align-items: flex-start;
  gap: 11px;

  padding: 15px 16px;

  border: 1px solid rgba(220,38,38,.20);
  border-radius: 13px;

  background: rgba(220,38,38,.07);
  color: #b91c1c;

  font-size: 14px;
  font-weight: 550;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.lg-error svg {
  flex-shrink: 0;
  margin-top: 3px;
}

/* ---------- Success screen ---------- */

.lg-success {
  padding: 30px 0;
  text-align: center;
  animation: lgFadeUp .45s ease both;
}

.lg-success-icon {
  display: grid;
  place-items: center;

  width: 85px;
  height: 85px;

  margin: 0 auto 25px;

  border: 1px solid rgba(22,163,74,.22);
  border-radius: 50%;

  background: rgba(22,163,74,.10);
  color: #15803d;
}

.lg-success h1 {
  margin: 0;
  color: var(--lg-text);
  font-size: clamp(28px,3.3vw,37px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.045em;
}

.lg-success p {
  max-width: 430px;
  margin: 16px auto 26px;
  color: var(--lg-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.lg-success strong {
  color: var(--lg-text);
  font-weight: 750;
}

.lg-hint {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 8px;
  color: var(--lg-muted);
  font-size: 13px;
  line-height: 1.6;
}

/* ---------- Loading ---------- */

.lg-spinner {
  display: inline-block;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: lgSpin .7s linear infinite;
}

@keyframes lgSpin {
  to {
    transform: rotate(360deg);
  }
}

.lg-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 300px;
  color: var(--lg-muted);
  font-size: 15px;
  font-weight: 600;
}

/* ---------- Footer ---------- */

.lg-root .footer,
html[data-theme="dark"] .lg-root .footer {
  margin-top: auto;
  background: #172033 !important;
  color: #ffffff;
}

.lg-root .footer-container {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 40px;
}

.lg-root .footer-brand .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.lg-root .footer-brand p {
  max-width: 280px;
  margin-top: 14px;
  color: rgba(255,255,255,.72);
  font-size: 15px;
  line-height: 1.8;
}

.lg-root .footer-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.lg-root .footer-column h4 {
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.015em;
}

.lg-root .footer-column a,
.lg-root .footer-column > span {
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

.lg-root .footer-column a:hover {
  color: #f5a524;
}

.lg-root .footer-column svg {
  flex-shrink: 0;
}

.lg-root .footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255,255,255,.12);
  color: rgba(255,255,255,.68);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .lg-root {
  --lg-bg: #0b0f19;
  --lg-text: #f1f5f9;
  --lg-muted: #b0bdcd;
  --lg-icon: #f5b942;

  --lg-glass: rgba(25,34,50,.65);
  --lg-border: rgba(255,255,255,.12);
  --lg-highlight: rgba(255,255,255,.09);
  --lg-shadow: rgba(0,0,0,.35);
  --lg-rule: rgba(255,255,255,.12);

  --lg-input: rgba(8,15,27,.50);
  --lg-input-border: rgba(255,255,255,.20);
  --lg-placeholder: #94a3b8;

  --lg-button: #f5a524;
  --lg-button-hover: #ffb940;
  --lg-button-text: #172033;
}

:root[data-theme="dark"] .lg-input-wrap:focus-within {
  border-color: #cbd5e1;
  box-shadow: 0 0 0 3px rgba(203,213,225,.10);
}

:root[data-theme="dark"]
.lg-input-wrap input:-webkit-autofill,
:root[data-theme="dark"]
.lg-input-wrap input:-webkit-autofill:hover,
:root[data-theme="dark"]
.lg-input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #101827 inset;
  -webkit-text-fill-color: #f1f5f9;
  caret-color: #f1f5f9;
}

:root[data-theme="dark"] .lg-error {
  border-color: rgba(248,113,113,.24);
  background: rgba(239,68,68,.10);
  color: #fca5a5;
}

:root[data-theme="dark"] .lg-success-icon {
  background: rgba(34,197,94,.12);
  color: #4ade80;
}

/* ---------- Animation ---------- */

@keyframes lgFadeUp {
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

@media (max-width: 1000px) {
  .lg-layout {
    gap: 22px;
  }

  .lg-visual {
    padding: 32px;
  }

  .lg-panel {
    padding: 30px;
  }

  .lg-visual h2 {
    font-size: 36px;
  }
}

@media (max-width: 960px) {
  .lg-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 850px) {
  .lg-main {
    max-width: 700px;
    padding: 36px 24px 65px;
  }

  .lg-layout {
    grid-template-columns: minmax(0,1fr);
    gap: 24px;
  }

  .lg-visual {
    min-height: 300px;
    padding: 36px;
  }

  .lg-visual h2 {
    font-size: 38px;
  }

  .lg-visual p {
    margin-top: 14px;
    font-size: 15px;
  }

  .lg-benefits {
    display: none;
  }

  .lg-panel {
    padding: 36px;
  }
}

/* ---------- Mobile ---------- */

@media (max-width: 620px) {
  .lg-main {
    padding: 24px 16px 60px;
  }

  .lg-layout {
    gap: 20px;
  }

  .lg-visual {
    min-height: 235px;
    padding: 28px 22px;
    border-radius: 20px;
  }

  .lg-visual h2 {
    font-size: 32px;
    line-height: 1.2;
  }

  .lg-visual p {
    margin-top: 13px;
    font-size: 14px;
    line-height: 1.7;
  }

  .lg-visual-eyebrow {
    margin-bottom: 12px;
    font-size: 11px;
  }

  .lg-panel {
    padding: 27px 20px;
    border-radius: 20px;
  }

  .lg-heading {
    margin-bottom: 25px;
  }

  .lg-heading h1 {
    font-size: 31px;
  }

  .lg-heading p {
    font-size: 14px;
  }

  .lg-eyebrow {
    font-size: 11px;
  }

  .lg-form {
    gap: 20px;
  }

  .lg-input-wrap {
    gap: 10px;
    padding-left: 13px;
  }

  .lg-password-wrap {
    padding-right: 5px;
  }

  .lg-submit {
    min-height: 53px;
    font-size: 15px;
  }
}

@media (max-width: 560px) {
  .lg-root .footer-container {
    grid-template-columns: minmax(0,1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }

  .lg-root .footer-bottom {
    font-size: 13px;
  }
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .lg-visual,
  .lg-panel,
  .lg-success,
  .lg-spinner {
    animation: none;
  }

  .lg-submit,
  .lg-submit svg,
  .lg-eye,
  .lg-input-wrap {
    transition: none;
  }

  .lg-submit:hover,
  .lg-submit:hover svg {
    transform: none;
  }
}

`;

/* ---------- SVG icons ---------- */

const iconPaths = {
  mail:
    "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",

  lock:
    "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4M12 15v3",

  eye:
    "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  eyeOff:
    "M3 3l18 18M10.6 5.2A10 10 0 0 1 12 5c7 0 10 7 10 7a18 18 0 0 1-3.3 4.5M6.3 6.3A17 17 0 0 0 2 12s3 7 10 7a10 10 0 0 0 5.7-1.7M9.9 9.9a3 3 0 0 0 4.2 4.2",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  card:
    "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4",

  arrow:
    "M5 12h14M13 6l6 6-6 6",

  back:
    "M19 12H5M11 6l-6 6 6 6",

  check:
    "M5 12l4 4L19 6",

  alert:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 7v6M12 17h.01",

  info:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 11v6M12 7h.01",

  message:
    "M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h6",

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

/* ---------- Benefits ---------- */

const benefits = [
  {
    icon: "calendar",
    text: "Discover events across Pakistan",
  },
  {
    icon: "ticket",
    text: "Access your ticket reservations",
  },
  {
    icon: "card",
    text: "Review your payment history",
  },
];

/* ---------- Login photograph ---------- */

function LoginVisual() {
  return (
    <aside
      className="lg-visual"
      aria-label="Eventous account benefits"
    >
      <div
        className="lg-visual-image"
        aria-hidden="true"
      />

      <div className="lg-visual-content">
        <span className="lg-visual-eyebrow">
          Welcome to Eventous
        </span>

        <h2>
          Every event has{" "}
          <span>a story.</span>
        </h2>

        <p>
          Discover upcoming events, manage your tickets
          and pick up where you left off.
        </p>

        <div className="lg-benefits">
          {benefits.map((benefit) => (
            <div
              className="lg-benefit"
              key={benefit.text}
            >
              <span className="lg-benefit-icon">
                <Icon
                  name={benefit.icon}
                  size={20}
                />
              </span>

              <span>{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ---------- Password field ---------- */

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  disabled,
  newPassword = false,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="lg-field">
      <label htmlFor={id} className="lg-label">
        {label}
      </label>

      <div className="lg-input-wrap lg-password-wrap">
        <Icon name="lock" size={20} />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={
            newPassword
              ? "new-password"
              : "current-password"
          }
          minLength={newPassword ? 8 : undefined}
          maxLength={newPassword ? 128 : undefined}
          disabled={disabled}
          required
        />

        <button
          type="button"
          className="lg-eye"
          onClick={() =>
            setVisible((current) => !current)
          }
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
          aria-pressed={visible}
          disabled={disabled}
        >
          <Icon
            name={visible ? "eyeOff" : "eye"}
            size={20}
          />
        </button>
      </div>

      {newPassword && id === "new-password" && (
        <span className="lg-hint">
          <Icon name="info" size={15} />
          Use at least 8 characters.
        </span>
      )}
    </div>
  );
}

/* ---------- Safe login destination ---------- */

function getLoginDestination() {
  const requestedDestination = new URLSearchParams(
    window.location.search
  ).get("next");

  if (!requestedDestination) {
    return "/";
  }

  try {
    const destination = new URL(
      requestedDestination,
      window.location.origin
    );

    if (
      destination.origin !== window.location.origin ||
      !requestedDestination.startsWith("/") ||
      requestedDestination.startsWith("//") ||
      requestedDestination.includes("\\") ||
      destination.pathname === "/login" ||
      destination.pathname === "/register"
    ) {
      return "/";
    }

    return (
      destination.pathname +
      destination.search +
      destination.hash
    );
  } catch {
    return "/";
  }
}

/* ---------- Authentication form ---------- */

function LoginForm({ mode, setMode }) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submittingRef = useRef(false);

  const changeMode = (nextMode) => {
    setError("");
    setPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setMode(nextMode);
  };

  /* ---------- Sign in ---------- */

  const handleLogin = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    setError("");

    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      setError(
        "Please enter your email address and password."
      );
      return;
    }

    submittingRef.current = true;
    setIsLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

      if (loginError) {
        throw loginError;
      }

      if (!data.session || !data.user) {
        setError(
          "Unable to establish your session. Please try again."
        );

        return;
      }

      const destination = getLoginDestination();

      router.replace(destination);
      router.refresh();
    } catch (err) {
      if (err.code === "invalid_credentials") {
        setError(
          "Incorrect email address or password."
        );
      } else if (err.code === "email_not_confirmed") {
        setError(
          "Please verify your email address before signing in."
        );
      } else if (err.status === 429) {
        setError(
          "Too many login attempts. Please wait and try again."
        );
      } else {
        setError(
          "Unable to sign in. Please check your connection and try again."
        );

        console.error(
          "Login error:",
          err.code || err.name
        );
      }
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  /* ---------- Request password reset ---------- */

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    setError("");

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    submittingRef.current = true;
    setIsLoading(true);

    try {
      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(
          cleanEmail,
          {
            redirectTo:
              `${window.location.origin}/login?recovery=1`,
          }
        );

      if (resetError) {
        throw resetError;
      }

      changeMode("emailSent");
    } catch (err) {
      if (err.status === 429) {
        setError(
          "Too many requests. Please wait before trying again."
        );
      } else {
        setError(
          "Unable to request a password reset. Please try again."
        );
      }
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  /* ---------- Update password ---------- */

  const handleNewPassword = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    setError("");

    if (newPassword.length < 8) {
      setError(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    submittingRef.current = true;
    setIsLoading(true);

    try {
      const { error: updateError } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      if (updateError) {
        throw updateError;
      }

      setNewPassword("");
      setConfirmPassword("");

      window.history.replaceState(
        window.history.state,
        "",
        "/login"
      );

      setMode("passwordUpdated");
    } catch (err) {
      if (err.code === "same_password") {
        setError(
          "Choose a password different from your current password."
        );
      } else if (err.code === "weak_password") {
        setError("Please choose a stronger password.");
      } else {
        setError(
          "Unable to update your password. Request a new recovery link if the previous one has expired."
        );
      }
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  /* ---------- Reset email sent ---------- */

  if (mode === "emailSent") {
    return (
      <div className="lg-success" role="status">
        <div className="lg-success-icon">
          <Icon name="mail" size={39} />
        </div>

        <h1>Check your email</h1>

        <p>
          If an account exists for{" "}
          <strong>{email.trim()}</strong>, you will
          receive a link to reset your password.
        </p>

        <button
          type="button"
          className="lg-submit"
          onClick={() => changeMode("login")}
        >
          <Icon name="back" size={19} />
          Back to Login
        </button>
      </div>
    );
  }

  /* ---------- Password updated ---------- */

  if (mode === "passwordUpdated") {
    return (
      <div className="lg-success" role="status">
        <div className="lg-success-icon">
          <Icon name="check" size={42} />
        </div>

        <h1>Password updated</h1>

        <p>
          Your password has been changed successfully.
          You can continue using your account.
        </p>

        <Link href="/events" className="lg-submit">
          Explore Events
          <Icon name="arrow" size={19} />
        </Link>
      </div>
    );
  }

  /* ---------- Expired recovery link ---------- */

  if (mode === "expired") {
    return (
      <div className="lg-success">
        <div className="lg-success-icon">
          <Icon name="alert" size={40} />
        </div>

        <h1>Recovery link unavailable</h1>

        <p>
          Your password recovery link may have expired
          or already been used.
        </p>

        <button
          type="button"
          className="lg-submit"
          onClick={() => {
            window.history.replaceState(
              window.history.state,
              "",
              "/login"
            );

            changeMode("forgot");
          }}
        >
          Request a new link
          <Icon name="arrow" size={19} />
        </button>
      </div>
    );
  }

  /* ---------- Already logged in ---------- */

  if (mode === "authenticated") {
    return (
      <div className="lg-success">
        <div className="lg-success-icon">
          <Icon name="check" size={42} />
        </div>

        <h1>Welcome back!</h1>

        <p>
          You are already signed in. Explore events
          or open the menu to manage your account.
        </p>

        <Link
          href="/events"
          className="lg-submit"
        >
          Explore Events
          <Icon name="arrow" size={19} />
        </Link>
      </div>
    );
  }

  /* ---------- Set a new password ---------- */

  if (mode === "reset") {
    return (
      <>
        <header className="lg-heading">
          <span className="lg-eyebrow">
            Account Security
          </span>

          <h1>Create a new password</h1>

          <p>
            Choose a new password for your Eventous
            account.
          </p>
        </header>

        <form
          className="lg-form"
          onSubmit={handleNewPassword}
          aria-busy={isLoading}
        >
          <PasswordField
            id="new-password"
            label="New password"
            placeholder="Enter a new password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setError("");
            }}
            disabled={isLoading}
            newPassword
          />

          <PasswordField
            id="confirm-password"
            label="Confirm password"
            placeholder="Re-enter your new password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
            disabled={isLoading}
            newPassword
          />

          {error && (
            <div className="lg-error" role="alert">
              <Icon name="alert" size={20} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="lg-submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span
                  className="lg-spinner"
                  aria-hidden="true"
                />

                Updating password...
              </>
            ) : (
              <>
                Update Password
                <Icon name="arrow" size={19} />
              </>
            )}
          </button>
        </form>
      </>
    );
  }

  /* ---------- Login and forgot password ---------- */

  const isForgot = mode === "forgot";

  return (
    <>
      <header className="lg-heading">
        <span className="lg-eyebrow">
          {isForgot
            ? "Account Recovery"
            : "Sign In"}
        </span>

        <h1>
          {isForgot
            ? "Forgot your password?"
            : "Welcome back"}
        </h1>

        <p>
          {isForgot
            ? "Enter your registered email address to receive a password reset link."
            : "Sign in to manage your bookings and explore upcoming events."}
        </p>
      </header>

      <form
        className="lg-form"
        onSubmit={
          isForgot
            ? handleForgotPassword
            : handleLogin
        }
        aria-busy={isLoading}
      >
        {/* Email address */}

        <div className="lg-field">
          <label
            htmlFor="login-email"
            className="lg-label"
          >
            Email address
          </label>

          <div className="lg-input-wrap">
            <Icon name="mail" size={20} />

            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              maxLength={254}
              disabled={isLoading}
              required
            />
          </div>
        </div>

        {/* Password */}

        {!isForgot && (
          <PasswordField
            id="login-password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            disabled={isLoading}
          />
        )}

        {/* Forgot password */}

        {!isForgot && (
          <div className="lg-forgot-row">
            <button
              type="button"
              className="lg-text-button"
              onClick={() => changeMode("forgot")}
              disabled={isLoading}
            >
              Forgot password?
            </button>
          </div>
        )}

        {/* Error */}

        {error && (
          <div className="lg-error" role="alert">
            <Icon name="alert" size={20} />

            <span>{error}</span>
          </div>
        )}

        {/* Submit */}

        <button
          type="submit"
          className="lg-submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span
                className="lg-spinner"
                aria-hidden="true"
              />

              {isForgot
                ? "Sending reset link..."
                : "Signing in..."}
            </>
          ) : (
            <>
              {isForgot
                ? "Send Reset Link"
                : "Sign In"}

              <Icon name="arrow" size={20} />
            </>
          )}
        </button>
      </form>

      {/* Alternative navigation */}

      <div className="lg-register">
        {isForgot ? (
          <button
            type="button"
            className="lg-text-button"
            onClick={() => changeMode("login")}
            disabled={isLoading}
          >
            <Icon name="back" size={17} />
            Back to Login
          </button>
        ) : (
          <>
            New to Eventous?{" "}

            <Link href="/register">
              Create an account
            </Link>
          </>
        )}
      </div>
    </>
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

          <Link href="/events">
            All events
          </Link>

          <Link href="/about">
            About us
          </Link>

          <Link href="/contact">
            Contact
          </Link>
        </div>

        <div className="footer-column">
          {authState === "guest" ? (
            <>
              <h4>Account</h4>

              <Link
                href="/login"
                aria-current="page"
              >
                Log in
              </Link>

              <Link href="/register">
                Register
              </Link>
            </>
          ) : (
            <>
              <h4>Information</h4>

              <Link href="/terms">
                Terms & Conditions
              </Link>

              <Link href="/contact">
                Get help
              </Link>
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

/* ---------- Main login page ---------- */

export default function LoginPage() {
  const [authState, setAuthState] = useState("loading");
  const [mode, setMode] = useState("login");

  useEffect(() => {
    let mounted = true;
    let recoveryDetected = false;

    const params = new URLSearchParams(
      window.location.search
    );

    const hashParams = new URLSearchParams(
      window.location.hash.slice(1)
    );

    const recoveryRequested =
      params.get("recovery") === "1";

    const hasError =
      params.has("error") ||
      hashParams.has("error") ||
      hashParams.has("error_code");

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!mounted) return;

        setAuthState(
          session?.user ? "authenticated" : "guest"
        );

        if (
          event === "PASSWORD_RECOVERY" &&
          session?.user
        ) {
          recoveryDetected = true;
          setMode("reset");
          return;
        }

        if (event === "SIGNED_OUT") {
          setMode("login");
        }
      }
    );

    async function loadSession() {
      try {
        const { data, error } =
          await supabase.auth.getSession();

        if (!mounted || recoveryDetected) return;

        const session = data?.session;

        setAuthState(
          session?.user ? "authenticated" : "guest"
        );

        if (recoveryRequested) {
          if (hasError || error || !session?.user) {
            setMode("expired");
          } else {
            setMode("reset");
          }

          return;
        }

        if (session?.user) {
          setMode("authenticated");
        }
      } catch {
        if (!mounted) return;

        setAuthState("guest");

        if (recoveryRequested) {
          setMode("expired");
        }
      }
    }

    loadSession();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div className={`${font.className} lg-root`}>
      <style>{pageStyles}</style>

      {/* Shared navbar */}

      <Navbar />

      <main className="lg-main">
        <div className="lg-layout">
          {/* Event photograph */}

          <LoginVisual />

          {/* Login form */}

          <section
            className="lg-panel"
            aria-label="Account access"
          >
            {authState === "loading" ? (
              <div
                className="lg-loading"
                role="status"
              >
                <span
                  className="lg-spinner"
                  aria-hidden="true"
                />

                Loading account...
              </div>
            ) : (
              <LoginForm
                mode={mode}
                setMode={setMode}
              />
            )}
          </section>
        </div>
      </main>

      {/* Shared footer design */}

      <Footer authState={authState} />
    </div>
  );
}