"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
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

.rg-root {
  --rg-bg: #f1f5f9;
  --rg-text: #172033;
  --rg-muted: #526078;
  --rg-accent: #f5a524;
  --rg-icon: #956009;

  --rg-glass: rgba(255,255,255,.65);
  --rg-border: rgba(255,255,255,.85);
  --rg-highlight: rgba(255,255,255,.95);
  --rg-shadow: rgba(15,23,42,.10);
  --rg-rule: rgba(15,23,42,.12);

  --rg-input: rgba(255,255,255,.65);
  --rg-input-border: rgba(15,23,42,.18);
  --rg-placeholder: #64748b;

  --rg-button: #172033;
  --rg-button-hover: #2c3b54;
  --rg-button-text: #ffffff;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--rg-bg);
  color: var(--rg-text);
  -webkit-font-smoothing: antialiased;
}

.rg-root *,
.rg-root *::before,
.rg-root *::after {
  box-sizing: border-box;
}

.rg-root main {
  flex: 1;
}

.rg-main button,
.rg-main input {
  font-family: inherit;
}

.rg-main a,
.rg-main button,
.rg-main input {
  -webkit-tap-highlight-color: transparent;
}

.rg-main :focus-visible {
  outline: 3px solid var(--rg-accent);
  outline-offset: 4px;
}

/* ---------- Main layout ---------- */

.rg-main {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

.rg-layout {
  display: grid;
  grid-template-columns:
    minmax(0,1fr)
    minmax(0,1.08fr);
  align-items: stretch;
  gap: 28px;
  width: 100%;
}

/* ---------- Image panel ---------- */

.rg-visual {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-width: 0;
  min-height: 680px;
  overflow: hidden;
  padding: 46px;
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 26px;
  background: #172033;
  color: #ffffff;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.12),
    0 18px 45px rgba(15,23,42,.16);
  animation: rgFadeUp .55s ease both;
}

.rg-visual-image {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image:
    url("https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1400&q=85");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.rg-visual::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(
      180deg,
      rgba(10,17,32,.22) 0%,
      rgba(10,17,32,.43) 38%,
      rgba(10,17,32,.88) 75%,
      rgba(10,17,32,.97) 100%
    );
  pointer-events: none;
}

.rg-visual-content {
  position: relative;
  max-width: 440px;
}

.rg-visual-eyebrow {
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

.rg-visual-eyebrow::before {
  content: "";
  width: 30px;
  height: 3px;
  border-radius: 999px;
  background: #f5a524;
}

.rg-visual h2 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(34px,3.8vw,49px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.rg-visual h2 span {
  color: #f5a524;
}

.rg-visual p {
  max-width: 415px;
  margin: 20px 0 0;
  color: rgba(255,255,255,.83);
  font-size: 16px;
  font-weight: 450;
  line-height: 1.85;
  text-wrap: pretty;
}

/* ---------- Benefits ---------- */

.rg-benefits {
  display: grid;
  gap: 17px;
  margin-top: 30px;
  padding-top: 28px;
  border-top: 1px solid rgba(255,255,255,.20);
}

.rg-benefit {
  display: flex;
  align-items: center;
  gap: 13px;
  color: rgba(255,255,255,.94);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.6;
}

.rg-benefit-icon {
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

/* ---------- Registration panel ---------- */

.rg-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: clamp(30px,4vw,48px);

  border: 1px solid var(--rg-border);
  border-radius: 26px;

  background: var(--rg-glass);
  color: var(--rg-text);

  -webkit-backdrop-filter: blur(24px) saturate(160%);
  backdrop-filter: blur(24px) saturate(160%);

  box-shadow:
    inset 0 1px 0 var(--rg-highlight),
    0 18px 45px -18px var(--rg-shadow);

  animation: rgFadeUp .55s .08s ease both;
}

/* ---------- Heading ---------- */

.rg-heading {
  margin-bottom: 29px;
}

.rg-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: var(--rg-icon);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.rg-heading h1 {
  margin: 0;
  color: var(--rg-text);
  font-size: clamp(31px,3.3vw,41px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.rg-heading p {
  margin: 13px 0 0;
  color: var(--rg-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.75;
}

/* ---------- Form ---------- */

.rg-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rg-field {
  display: block;
  min-width: 0;
}

.rg-label {
  display: block;
  margin-bottom: 9px;
  color: var(--rg-text);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -.01em;
  line-height: 1.5;
}

.rg-input-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 53px;
  padding: 0 16px;

  border: 1px solid var(--rg-input-border);
  border-radius: 13px;

  background: var(--rg-input);
  color: var(--rg-muted);

  transition:
    border-color .22s ease,
    box-shadow .22s ease;
}

.rg-input-wrap > svg {
  flex-shrink: 0;
}

.rg-input-wrap:hover {
  border-color: #94a3b8;
}

.rg-input-wrap:focus-within {
  border-color: var(--rg-text);
  color: var(--rg-text);
  box-shadow: 0 0 0 3px rgba(100,116,139,.12);
}

.rg-input-wrap input {
  flex: 1;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 14px 0;

  border: 0;
  outline: none;

  background: transparent;
  color: var(--rg-text);

  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
}

.rg-input-wrap input:focus,
.rg-input-wrap input:focus-visible {
  outline: none;
  box-shadow: none;
}

.rg-input-wrap input::placeholder {
  color: var(--rg-placeholder);
  font-weight: 400;
}

.rg-input-wrap input:disabled {
  cursor: wait;
  opacity: .7;
}

/* ---------- Autofill ---------- */

.rg-input-wrap input:-webkit-autofill,
.rg-input-wrap input:-webkit-autofill:hover,
.rg-input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #f8fafc inset;
  -webkit-text-fill-color: #172033;
  caret-color: #172033;
}

/* ---------- Password visibility ---------- */

.rg-password-wrap {
  padding-right: 7px;
}

.rg-eye-button {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  padding: 0;

  border: 0;
  border-radius: 10px;

  background: transparent;
  color: var(--rg-muted);

  cursor: pointer;

  transition:
    background .2s ease,
    color .2s ease;
}

.rg-eye-button:hover {
  background: rgba(100,116,139,.10);
  color: var(--rg-text);
}

/* ---------- Password guidance ---------- */

.rg-hint {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 8px;
  color: var(--rg-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.6;
}

.rg-hint svg {
  flex-shrink: 0;
}

.rg-valid {
  color: #15803d;
}

.rg-invalid {
  color: #b91c1c;
}

.rg-input-error {
  border-color: rgba(220,38,38,.65);
}

/* ---------- Terms ---------- */

.rg-terms {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: var(--rg-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
}

.rg-terms input {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin: 3px 0 0;
  accent-color: #172033;
  cursor: pointer;
}

.rg-terms label {
  cursor: pointer;
}

.rg-terms a {
  color: var(--rg-text);
  font-weight: 750;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color .2s ease;
}

.rg-terms a:hover {
  color: var(--rg-icon);
}

/* ---------- Submit button ---------- */

.rg-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;

  width: 100%;
  min-height: 55px;
  padding: 15px 22px;

  border: 0;
  border-radius: 14px;

  background: var(--rg-button);
  color: var(--rg-button-text);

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

.rg-submit:hover:not(:disabled) {
  background: var(--rg-button-hover);
  color: var(--rg-button-text);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(15,23,42,.15);
}

.rg-submit:active:not(:disabled) {
  transform: translateY(0);
}

.rg-submit:disabled {
  opacity: .65;
  cursor: wait;
}

.rg-submit svg {
  transition: transform .22s ease;
}

.rg-submit:hover:not(:disabled) svg {
  transform: translateX(3px);
}

/* ---------- Login link ---------- */

.rg-login {
  margin: 26px 0 0;
  padding-top: 23px;
  border-top: 1px solid var(--rg-rule);
  color: var(--rg-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.7;
  text-align: center;
}

.rg-login a {
  margin-left: 4px;
  color: var(--rg-text);
  font-weight: 800;
  text-decoration: none;
  transition: color .2s ease;
}

.rg-login a:hover {
  color: var(--rg-icon);
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ---------- Error message ---------- */

.rg-error {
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

.rg-error svg {
  flex-shrink: 0;
  margin-top: 3px;
}

/* ---------- Success screen ---------- */

.rg-success {
  padding: 30px 0;
  text-align: center;
  animation: rgFadeUp .45s ease both;
}

.rg-success-icon {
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

.rg-success h1 {
  margin: 0;
  color: var(--rg-text);
  font-size: clamp(28px,3.3vw,37px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.045em;
}

.rg-success p {
  max-width: 430px;
  margin: 16px auto 26px;
  color: var(--rg-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.rg-success strong {
  color: var(--rg-text);
  font-weight: 750;
}

.rg-success-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 25px;
  padding: 17px;
  border: 1px solid rgba(245,165,36,.25);
  border-radius: 14px;
  background: rgba(245,165,36,.08);
  color: var(--rg-muted);
  font-size: 14px;
  line-height: 1.75;
  text-align: left;
}

.rg-success-note svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--rg-icon);
}

/* ---------- Loading ---------- */

.rg-spinner {
  display: inline-block;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: rgSpin .7s linear infinite;
}

@keyframes rgSpin {
  to {
    transform: rotate(360deg);
  }
}

.rg-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 300px;
  color: var(--rg-muted);
  font-size: 15px;
  font-weight: 600;
}

/* ---------- Footer ---------- */

.rg-root .footer,
html[data-theme="dark"] .rg-root .footer {
  margin-top: auto;
  background: #172033 !important;
  color: #ffffff;
}

.rg-root .footer-container {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 40px;
}

.rg-root .footer-brand .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.025em;
}

.rg-root .footer-brand p {
  max-width: 280px;
  margin-top: 14px;
  color: rgba(255,255,255,.72);
  font-size: 15px;
  line-height: 1.8;
}

.rg-root .footer-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.rg-root .footer-column h4 {
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.015em;
}

.rg-root .footer-column a,
.rg-root .footer-column > span {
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

.rg-root .footer-column a:hover {
  color: #f5a524;
}

.rg-root .footer-column svg {
  flex-shrink: 0;
}

.rg-root .footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255,255,255,.12);
  color: rgba(255,255,255,.68);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .rg-root {
  --rg-bg: #0b0f19;
  --rg-text: #f1f5f9;
  --rg-muted: #b0bdcd;
  --rg-icon: #f5b942;

  --rg-glass: rgba(25,34,50,.65);
  --rg-border: rgba(255,255,255,.12);
  --rg-highlight: rgba(255,255,255,.09);
  --rg-shadow: rgba(0,0,0,.35);
  --rg-rule: rgba(255,255,255,.12);

  --rg-input: rgba(8,15,27,.50);
  --rg-input-border: rgba(255,255,255,.20);
  --rg-placeholder: #94a3b8;

  --rg-button: #f5a524;
  --rg-button-hover: #ffb940;
  --rg-button-text: #172033;
}

:root[data-theme="dark"] .rg-input-wrap:focus-within {
  border-color: #cbd5e1;
  box-shadow: 0 0 0 3px rgba(203,213,225,.10);
}

:root[data-theme="dark"]
.rg-input-wrap input:-webkit-autofill,
:root[data-theme="dark"]
.rg-input-wrap input:-webkit-autofill:hover,
:root[data-theme="dark"]
.rg-input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #101827 inset;
  -webkit-text-fill-color: #f1f5f9;
  caret-color: #f1f5f9;
}

:root[data-theme="dark"] .rg-terms input {
  accent-color: #f5a524;
}

:root[data-theme="dark"] .rg-valid {
  color: #86efac;
}

:root[data-theme="dark"] .rg-invalid {
  color: #fca5a5;
}

:root[data-theme="dark"] .rg-error {
  border-color: rgba(248,113,113,.24);
  background: rgba(239,68,68,.10);
  color: #fca5a5;
}

:root[data-theme="dark"] .rg-success-icon {
  background: rgba(34,197,94,.12);
  color: #4ade80;
}

/* ---------- Animation ---------- */

@keyframes rgFadeUp {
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
  .rg-layout {
    gap: 22px;
  }

  .rg-visual {
    padding: 32px;
  }

  .rg-panel {
    padding: 30px;
  }

  .rg-visual h2 {
    font-size: 36px;
  }
}

@media (max-width: 960px) {
  .rg-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 850px) {
  .rg-main {
    max-width: 700px;
    padding: 36px 24px 65px;
  }

  .rg-layout {
    grid-template-columns: minmax(0,1fr);
    gap: 24px;
  }

  .rg-visual {
    min-height: 310px;
    padding: 36px;
  }

  .rg-visual h2 {
    font-size: 38px;
  }

  .rg-visual p {
    margin-top: 14px;
    font-size: 15px;
  }

  .rg-benefits {
    display: none;
  }

  .rg-panel {
    padding: 36px;
  }
}

/* ---------- Mobile ---------- */

@media (max-width: 620px) {
  .rg-main {
    padding: 24px 16px 60px;
  }

  .rg-layout {
    gap: 20px;
  }

  .rg-visual {
    min-height: 250px;
    padding: 28px 22px;
    border-radius: 20px;
  }

  .rg-visual h2 {
    font-size: 32px;
    line-height: 1.2;
  }

  .rg-visual p {
    margin-top: 13px;
    font-size: 14px;
    line-height: 1.7;
  }

  .rg-visual-eyebrow {
    margin-bottom: 12px;
    font-size: 11px;
  }

  .rg-panel {
    padding: 27px 20px;
    border-radius: 20px;
  }

  .rg-heading {
    margin-bottom: 25px;
  }

  .rg-heading h1 {
    font-size: 31px;
  }

  .rg-heading p {
    font-size: 14px;
  }

  .rg-eyebrow {
    font-size: 11px;
  }

  .rg-form {
    gap: 19px;
  }

  .rg-input-wrap {
    gap: 10px;
    padding-left: 13px;
  }

  .rg-password-wrap {
    padding-right: 5px;
  }

  .rg-label {
    font-size: 14px;
  }

  .rg-submit {
    min-height: 53px;
    font-size: 15px;
  }

  .rg-terms {
    font-size: 13px;
  }

  .rg-login {
    font-size: 14px;
  }
}

@media (max-width: 560px) {
  .rg-root .footer-container {
    grid-template-columns: minmax(0,1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }

  .rg-root .footer-bottom {
    font-size: 13px;
  }
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .rg-visual,
  .rg-panel,
  .rg-success,
  .rg-spinner {
    animation: none;
  }

  .rg-submit,
  .rg-submit svg,
  .rg-eye-button,
  .rg-input-wrap {
    transition: none;
  }

  .rg-submit:hover,
  .rg-submit:hover svg {
    transform: none;
  }
}

`;

/* ---------- SVG icons ---------- */

const iconPaths = {
  user:
    "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

  mail:
    "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",

  lock:
    "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4M12 15v3",

  eye:
    "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  eyeOff:
    "M3 3l18 18M10.6 5.2A10 10 0 0 1 12 5c7 0 10 7 10 7a18 18 0 0 1-3.3 4.5M6.3 6.3A17 17 0 0 0 2 12s3 7 10 7a10 10 0 0 0 5.7-1.7M9.9 9.9a3 3 0 0 0 4.2 4.2",

  arrow:
    "M5 12h14M13 6l6 6-6 6",

  check:
    "M5 12l4 4L19 6",

  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 3v4M8 3v4M3 11h18",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  card:
    "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4",

  info:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 11v6M12 7h.01",

  alert:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 7v6M12 17h.01",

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

/* ---------- Registration benefits ---------- */

const benefits = [
  {
    icon: "calendar",
    text: "Discover events across Pakistan",
  },
  {
    icon: "ticket",
    text: "Manage your ticket reservations",
  },
  {
    icon: "card",
    text: "View your booking and payment history",
  },
];

/* ---------- Image panel ---------- */

function RegisterVisual() {
  return (
    <aside
      className="rg-visual"
      aria-label="Benefits of joining Eventous"
    >
      <div
        className="rg-visual-image"
        aria-hidden="true"
      />

      <div className="rg-visual-content">
        <span className="rg-visual-eyebrow">
          Join Eventous
        </span>

        <h2>
          Your next experience{" "}
          <span>starts here.</span>
        </h2>

        <p>
          From live music to technology conferences,
          discover events that bring people together.
        </p>

        <div className="rg-benefits">
          {benefits.map((benefit) => (
            <div
              key={benefit.text}
              className="rg-benefit"
            >
              <span className="rg-benefit-icon">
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

/* ---------- Reusable password field ---------- */

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  disabled,
  hint,
  valid,
  invalid,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="rg-field">
      <label
        htmlFor={id}
        className="rg-label"
      >
        {label}
      </label>

      <div
        className={`rg-input-wrap rg-password-wrap ${
          invalid ? "rg-input-error" : ""
        }`}
      >
        <Icon name="lock" size={20} />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="new-password"
          minLength={8}
          maxLength={128}
          disabled={disabled}
          aria-invalid={Boolean(invalid)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          required
        />

        <button
          type="button"
          className="rg-eye-button"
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

      {hint && (
        <span
          id={`${id}-hint`}
          className={`rg-hint ${
            valid
              ? "rg-valid"
              : invalid
              ? "rg-invalid"
              : ""
          }`}
        >
          <Icon
            name={
              valid
                ? "check"
                : invalid
                ? "alert"
                : "info"
            }
            size={15}
          />

          {hint}
        </span>
      )}
    </div>
  );
}

/* ---------- Registration form ---------- */

function RegisterForm({ onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [acceptedTerms, setAcceptedTerms] =
    useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const submittingRef = useRef(false);

  const passwordValid = password.length >= 8;

  const passwordsMatch =
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const passwordsDifferent =
    confirmPassword.length > 0 &&
    password !== confirmPassword;

  /* ---------- Registration ---------- */

  const handleRegister = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Your password must contain at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    if (!acceptedTerms) {
      setError(
        "Please accept the Terms and Conditions."
      );
      return;
    }

    submittingRef.current = true;
    setIsLoading(true);

    try {
      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: cleanEmail,
          password,

          options: {
            emailRedirectTo:
              `${window.location.origin}/login`,

            data: {
              full_name: cleanName,
            },
          },
        });

      if (signupError) {
        throw signupError;
      }

      if (!data.user) {
        setError(
          "Registration could not be completed. Please try again."
        );

        return;
      }

      onSuccess({
        email: cleanEmail,
        signedIn: Boolean(data.session),
      });
    } catch (err) {
      if (
        err.code === "user_already_exists" ||
        err.code === "email_exists"
      ) {
        setError(
          "An account already exists with this email. Please sign in."
        );
      } else if (
        err.code === "over_email_send_rate_limit" ||
        err.status === 429
      ) {
        setError(
          "Too many requests. Please wait before trying again."
        );
      } else if (err.code === "weak_password") {
        setError(
          "Please choose a stronger password."
        );
      } else if (
        err.code === "email_address_invalid"
      ) {
        setError(
          "Please enter a valid email address."
        );
      } else {
        setError(
          "Unable to create your account. Please check your details and try again."
        );

        console.error(
          "Registration error:",
          err.code || err.name
        );
      }
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Heading */}

      <header className="rg-heading">
        <span className="rg-eyebrow">
          Get started
        </span>

        <h1>Create your account</h1>

        <p>
          Enter your details to join Eventous and
          start exploring events.
        </p>
      </header>

      {/* Form */}

      <form
        className="rg-form"
        onSubmit={handleRegister}
        aria-busy={isLoading}
      >
        {/* Full name */}

        <div className="rg-field">
          <label
            htmlFor="register-name"
            className="rg-label"
          >
            Full name
          </label>

          <div className="rg-input-wrap">
            <Icon name="user" size={20} />

            <input
              id="register-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              minLength={2}
              maxLength={100}
              disabled={isLoading}
              required
            />
          </div>
        </div>

        {/* Email address */}

        <div className="rg-field">
          <label
            htmlFor="register-email"
            className="rg-label"
          >
            Email address
          </label>

          <div className="rg-input-wrap">
            <Icon name="mail" size={20} />

            <input
              id="register-email"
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

        <PasswordField
          id="register-password"
          label="Password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          disabled={isLoading}
          valid={passwordValid}
          hint={
            passwordValid
              ? "Minimum password length reached."
              : "Use at least 8 characters."
          }
        />

        {/* Confirm password */}

        <PasswordField
          id="register-confirm-password"
          label="Confirm password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setError("");
          }}
          disabled={isLoading}
          valid={passwordsMatch}
          invalid={passwordsDifferent}
          hint={
            passwordsMatch
              ? "Passwords match."
              : passwordsDifferent
              ? "Passwords do not match."
              : ""
          }
        />

        {/* Terms and conditions */}

        <div className="rg-terms">
          <input
            id="register-terms"
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => {
              setAcceptedTerms(e.target.checked);
              setError("");
            }}
            disabled={isLoading}
            required
          />

          <div>
            <label htmlFor="register-terms">
              I agree to the Eventous{" "}
            </label>

            <Link
              href="/terms"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms and Conditions
            </Link>
            .
          </div>
        </div>

        {/* Error message */}

        {error && (
          <div
            className="rg-error"
            role="alert"
          >
            <Icon name="alert" size={20} />

            <span>{error}</span>
          </div>
        )}

        {/* Submit button */}

        <button
          type="submit"
          className="rg-submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span
                className="rg-spinner"
                aria-hidden="true"
              />

              Creating account...
            </>
          ) : (
            <>
              Create Account

              <Icon name="arrow" size={20} />
            </>
          )}
        </button>
      </form>

      {/* Login navigation */}

      <p className="rg-login">
        Already have an account?

        <Link href="/login">
          Sign in
        </Link>
      </p>
    </>
  );
}

/* ---------- Success screen ---------- */

function RegistrationSuccess({ result }) {
  const successRef = useRef(null);

  useEffect(() => {
    successRef.current?.focus();
  }, []);

  return (
    <div
      className="rg-success"
      ref={successRef}
      tabIndex={-1}
      role="status"
    >
      <div className="rg-success-icon">
        <Icon
          name={result.signedIn ? "check" : "mail"}
          size={40}
        />
      </div>

      {result.signedIn ? (
        <>
          <h1>Welcome to Eventous!</h1>

          <p>
            Your account has been created and you are
            signed in. You can now explore events and
            manage your bookings.
          </p>

          <Link
            href="/events"
            className="rg-submit"
          >
            Explore Events
            <Icon name="arrow" size={20} />
          </Link>
        </>
      ) : (
        <>
          <h1>Check your email</h1>

          <p>
            Check <strong>{result.email}</strong> for
            a verification email. Follow the link to
            confirm your account before signing in.
          </p>

          <div className="rg-success-note">
            <Icon name="info" size={19} />

            <span>
              If you cannot find the email, check your
              spam folder. If you already have an
              account, you can sign in directly.
            </span>
          </div>

          <Link
            href="/login"
            className="rg-submit"
          >
            Continue to Login
            <Icon name="arrow" size={20} />
          </Link>
        </>
      )}
    </div>
  );
}

/* ---------- Already logged in ---------- */

function AlreadyLoggedIn() {
  return (
    <div className="rg-success">
      <div className="rg-success-icon">
        <Icon name="check" size={42} />
      </div>

      <h1>You&apos;re signed in</h1>

      <p>
        Your Eventous account is active. Explore events
        or open the menu to manage your profile and
        bookings.
      </p>

      <Link
        href="/events"
        className="rg-submit"
      >
        Explore Events

        <Icon name="arrow" size={20} />
      </Link>
    </div>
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

              <Link href="/login">
                Log in
              </Link>

              <Link
                href="/register"
                aria-current="page"
              >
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

/* ---------- Main registration page ---------- */

export default function RegisterPage() {
  const [authState, setAuthState] = useState("loading");
  const [result, setResult] = useState(null);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      setAuthState(
        session?.user ? "authenticated" : "guest"
      );

      if (event === "SIGNED_OUT") {
        setResult(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div className={`${font.className} rg-root`}>
      <style>{pageStyles}</style>

      {/* Shared glass navbar */}

      <Navbar />

      <main className="rg-main">
        <div className="rg-layout">
          {/* Event photograph */}

          <RegisterVisual />

          {/* Registration panel */}

          <section
            className="rg-panel"
            aria-label="Account registration"
          >
            {authState === "loading" ? (
              <div
                className="rg-loading"
                role="status"
              >
                <span
                  className="rg-spinner"
                  aria-hidden="true"
                />

                Loading account...
              </div>
            ) : result ? (
              <RegistrationSuccess result={result} />
            ) : authState === "authenticated" ? (
              <AlreadyLoggedIn />
            ) : (
              <RegisterForm onSuccess={setResult} />
            )}
          </section>
        </div>
      </main>

      {/* Consistent footer */}

      <Footer authState={authState} />
    </div>
  );
}