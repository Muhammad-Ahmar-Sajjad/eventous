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

/* ---------- Page styles ---------- */

const pageStyles = `
.ct-choice{display:flex;gap:6px;max-width:510px;margin:30px auto 0;padding:6px;border-radius:20px;background:var(--ct-glass);border:1px solid var(--ct-border)}
.ct-choice a{flex:1;display:grid;place-items:center;text-align:center;font-weight:750;font-size:.95rem;padding:12px 5px;border-radius:15px}
.ct-choice a[aria-current]{background:#172033;color:#fff;box-shadow:inset 0 -3px #f5a524}
.contact-root .ct-form h3{margin:12px 0 16px}
.contact-root .ct-content>div{min-width:0}
.contact-root .ct-content [hidden]{display:none}
.contact-root .ct-side,.contact-root .contact-hero{background:#0b1322}


.contact-root {
  --ct-bg: #f1f5f9;
  --ct-text: #172033;
  --ct-muted: #526078;
  --ct-icon: #9a6009;
  --ct-accent: #f5a524;
  --ct-glass: rgba(255,255,255,.62);
  --ct-border: rgba(255,255,255,.85);
  --ct-highlight: rgba(255,255,255,.95);
  --ct-shadow: rgba(15,23,42,.09);
  --ct-input: rgba(255,255,255,.60);
  --ct-input-border: rgba(15,23,42,.18);
  --ct-placeholder: #64748b;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--ct-bg);
  color: var(--ct-text);
  -webkit-font-smoothing: antialiased;
}

.contact-root *,
.contact-root *::before,
.contact-root *::after {
  box-sizing: border-box;
}

.contact-root main {
  flex: 1;
}

.contact-root a,
.contact-root button,
.contact-root input,
.contact-root select,
.contact-root textarea {
  -webkit-tap-highlight-color: transparent;
}

.contact-root button,
.contact-root input,
.contact-root select,
.contact-root textarea {
  font-family: inherit;
}

.contact-root main :focus-visible {
  outline: 2px solid var(--ct-text);
  outline-offset: 4px;
}

/* ---------- Page layout ---------- */

.contact-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 80px;
}

/* ---------- Hero ---------- */

.contact-hero {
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
  animation: ctFadeUp .55s ease both;
}

.contact-hero-content {
  max-width: 840px;
  margin: 0 auto;
}

.ct-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
  color: #f5a524;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.contact-hero h1 {
  max-width: 800px;
  margin: 0 auto;
  color: #ffffff;
  font-size: clamp(36px,4.8vw,58px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.048em;
  text-wrap: balance;
}

.contact-hero h1 span {
  color: #f5a524;
}

.contact-hero p {
  max-width: 620px;
  margin: 22px auto 0;
  color: rgba(255,255,255,.82);
  font-size: 17px;
  font-weight: 450;
  line-height: 1.8;
}

/* ---------- Contact layout ---------- */

.ct-content {
  display: grid;
  grid-template-columns:
    minmax(0,1.45fr)
    minmax(0,1fr);
  align-items: start;
  gap: 28px;
  margin-top: 42px;
}

/* ---------- Glass panel ---------- */

.ct-panel {
  min-width: 0;
  padding: 36px;
  border: 1px solid var(--ct-border);
  border-radius: 24px;
  background: var(--ct-glass);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  backdrop-filter: blur(22px) saturate(160%);
  color: var(--ct-text);
  box-shadow:
    inset 0 1px 0 var(--ct-highlight),
    0 14px 36px -15px var(--ct-shadow);
  animation: ctFadeUp .55s .08s ease both;
}

.ct-panel-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 30px;
}

.ct-panel-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border: 1px solid rgba(245,165,36,.22);
  border-radius: 15px;
  background: rgba(245,165,36,.13);
  color: var(--ct-icon);
}

.ct-panel-header h2 {
  margin: 0;
  color: var(--ct-text);
  font-size: 25px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -.04em;
}

.ct-panel-header p {
  margin: 6px 0 0;
  color: var(--ct-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.65;
}

/* ---------- Form ---------- */

.ct-form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.ct-field {
  display: block;
  min-width: 0;
}

.ct-field-label {
  display: block;
  margin-bottom: 9px;
  color: var(--ct-text);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -.01em;
}

.ct-input-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 54px;
  padding: 0 16px;
  border: 1px solid var(--ct-input-border);
  border-radius: 13px;
  background: var(--ct-input);
  color: var(--ct-muted);
  transition:
    border-color .22s ease,
    box-shadow .22s ease;
}

.ct-input-wrap svg {
  flex-shrink: 0;
}

.ct-input-wrap:hover {
  border-color: #94a3b8;
}

.ct-input-wrap:focus-within {
  border-color: var(--ct-text);
  color: var(--ct-text);
  box-shadow: 0 0 0 3px rgba(100,116,139,.12);
}

.ct-input-wrap input,
.ct-input-wrap select,
.ct-input-wrap textarea {
  flex: 1;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 14px 0;
  border: 0;
  border-radius: 0;
  outline: none;
  background: transparent;
  color: var(--ct-text);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.55;
}

.ct-input-wrap input:focus,
.ct-input-wrap select:focus,
.ct-input-wrap textarea:focus,
.ct-input-wrap input:focus-visible,
.ct-input-wrap select:focus-visible,
.ct-input-wrap textarea:focus-visible {
  outline: none;
  box-shadow: none;
}

.ct-input-wrap input::placeholder,
.ct-input-wrap textarea::placeholder {
  color: var(--ct-placeholder);
  font-weight: 400;
}

.ct-input-wrap select {
  cursor: pointer;
}

.ct-input-wrap select:invalid {
  color: var(--ct-placeholder);
  font-weight: 400;
}

.ct-input-wrap select option {
  background: #ffffff;
  color: #172033;
}

.ct-textarea-wrap {
  align-items: flex-start;
}

.ct-textarea-wrap > svg {
  margin-top: 17px;
}

.ct-input-wrap textarea {
  min-height: 155px;
  resize: vertical;
}

.ct-character-count {
  display: flex;
  justify-content: flex-end;
  margin-top: 7px;
  color: var(--ct-muted);
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

/* ---------- Autofill ---------- */

.ct-input-wrap input:-webkit-autofill,
.ct-input-wrap input:-webkit-autofill:hover,
.ct-input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #f8fafc inset;
  -webkit-text-fill-color: #172033;
  caret-color: #172033;
}

/* ---------- Button ---------- */

.ct-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  width: 100%;
  min-height: 55px;
  padding: 15px 24px;
  border: 0;
  border-radius: 14px;
  background: #f5a524;
  color: #172033;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -.015em;
  line-height: 1.4;
  cursor: pointer;
  transition:
    background .22s ease,
    transform .22s ease,
    box-shadow .22s ease;
}

.ct-submit:hover:not(:disabled) {
  background: #ffb940;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(245,165,36,.2);
}

.ct-submit:disabled {
  opacity: .65;
  cursor: wait;
}

.ct-submit svg {
  transition: transform .22s ease;
}

.ct-submit:hover:not(:disabled) svg {
  transform: translateX(3px);
}

/* ---------- Loading ---------- */

.ct-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ctSpin .7s linear infinite;
}

@keyframes ctSpin {
  to {
    transform: rotate(360deg);
  }
}

/* ---------- Error ---------- */

.ct-error {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 16px;
  border: 1px solid rgba(220,38,38,.2);
  border-radius: 13px;
  background: rgba(220,38,38,.07);
  color: #b91c1c;
  font-size: 14px;
  font-weight: 550;
  line-height: 1.7;
}

.ct-error svg {
  flex-shrink: 0;
  margin-top: 3px;
}

/* ---------- Success ---------- */

.ct-success {
  padding: 48px 10px;
  text-align: center;
  animation: ctFadeUp .45s ease both;
}

.ct-success-icon {
  display: grid;
  place-items: center;
  width: 82px;
  height: 82px;
  margin: 0 auto 24px;
  border: 1px solid rgba(22,163,74,.22);
  border-radius: 50%;
  background: rgba(22,163,74,.10);
  color: #15803d;
}

.ct-success h2 {
  margin: 0;
  color: var(--ct-text);
  font-size: clamp(27px,3vw,35px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.04em;
}

.ct-success p {
  max-width: 420px;
  margin: 16px auto 28px;
  color: var(--ct-muted);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.ct-success .ct-submit {
  width: auto;
  max-width: 100%;
  padding: 14px 26px;
}

/* ---------- Side panel ---------- */

.ct-side {
  position: sticky;
  top: 96px;
  min-width: 0;
  overflow: hidden;
  padding: 36px;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 24px;
  background: rgba(23,32,51,.96);
  color: #ffffff;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.12),
    0 16px 40px rgba(15,23,42,.16);
  animation: ctFadeUp .55s .15s ease both;
}

.ct-side h2 {
  margin: 0;
  color: #ffffff;
  font-size: 29px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -.04em;
}

.ct-side-description {
  margin: 14px 0 0;
  color: rgba(255,255,255,.78);
  font-size: 15px;
  font-weight: 450;
  line-height: 1.8;
}

.ct-side-list {
  display: grid;
  gap: 25px;
  margin-top: 32px;
}

.ct-side-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.ct-side-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 45px;
  height: 45px;
  border: 1px solid rgba(255,255,255,.13);
  border-radius: 13px;
  background: rgba(255,255,255,.08);
  color: #f5a524;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.ct-side-item > div:last-child {
  min-width: 0;
}

.ct-side-item h3 {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  line-height: 1.5;
  letter-spacing: -.015em;
}

.ct-side-item p {
  margin: 5px 0 0;
  color: rgba(255,255,255,.76);
  font-size: 14px;
  font-weight: 450;
  line-height: 1.75;
}

.ct-side-divider {
  height: 1px;
  margin: 30px 0;
  background: rgba(255,255,255,.15);
}

.ct-side-message {
  padding: 20px;
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 16px;
  background: rgba(255,255,255,.07);
  -webkit-backdrop-filter: blur(15px);
  backdrop-filter: blur(15px);
}

.ct-side-message h3 {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 9px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -.02em;
}

.ct-side-message h3 svg {
  flex-shrink: 0;
  color: #f5a524;
}

.ct-side-message p {
  margin: 0;
  color: rgba(255,255,255,.76);
  font-size: 14px;
  font-weight: 450;
  line-height: 1.8;
}

/* ---------- Dark mode ---------- */

:root[data-theme="dark"] .contact-root {
  --ct-bg: #0b0f19;
  --ct-text: #f1f5f9;
  --ct-muted: #b0bdcd;
  --ct-icon: #f5b942;
  --ct-glass: rgba(25,34,50,.65);
  --ct-border: rgba(255,255,255,.12);
  --ct-highlight: rgba(255,255,255,.09);
  --ct-shadow: rgba(0,0,0,.35);
  --ct-input: rgba(8,15,27,.50);
  --ct-input-border: rgba(255,255,255,.20);
  --ct-placeholder: #94a3b8;
}

:root[data-theme="dark"] .contact-hero,
:root[data-theme="dark"] .ct-side {
  background: #172033;
  border-color: rgba(255,255,255,.14);
}

:root[data-theme="dark"] .ct-input-wrap select option {
  background: #172033;
  color: #f1f5f9;
}

:root[data-theme="dark"] .ct-input-wrap input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px #101827 inset;
  -webkit-text-fill-color: #f1f5f9;
  caret-color: #f1f5f9;
}

:root[data-theme="dark"] .ct-error {
  background: rgba(239,68,68,.10);
  border-color: rgba(248,113,113,.24);
  color: #fca5a5;
}

:root[data-theme="dark"] .ct-success-icon {
  background: rgba(34,197,94,.12);
  color: #4ade80;
}

/* ---------- Animation ---------- */

@keyframes ctFadeUp {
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
  .contact-root .footer-container {
    grid-template-columns: 1fr 1fr;
  }

  .ct-panel,
  .ct-side {
    padding: 28px;
  }
}

@media (max-width: 850px) {
  .ct-content {
    grid-template-columns: minmax(0,1fr);
    gap: 24px;
    margin-top: 32px;
  }

  .ct-side {
    position: static;
  }
}

@media (max-width: 620px) {
  .contact-page {
    padding: 24px 16px 60px;
  }

  .contact-hero {
    padding: 58px 20px;
    border-radius: 20px;
  }

  .contact-hero h1 {
    font-size: clamp(31px,8vw,39px);
    line-height: 1.2;
  }

  .contact-hero p {
    margin-top: 18px;
    font-size: 15px;
  }

  .ct-eyebrow {
    margin-bottom: 12px;
    font-size: 11px;
  }

  .ct-content {
    gap: 20px;
    margin-top: 26px;
  }

  .ct-panel,
  .ct-side {
    padding: 25px 20px;
    border-radius: 20px;
  }

  .ct-panel-header {
    gap: 12px;
    margin-bottom: 25px;
  }

  .ct-panel-icon {
    width: 45px;
    height: 45px;
    border-radius: 13px;
  }

  .ct-panel-header h2 {
    font-size: 21px;
  }

  .ct-panel-header p {
    font-size: 13px;
  }

  .ct-form {
    gap: 20px;
  }

  .ct-input-wrap {
    gap: 10px;
    padding: 0 13px;
  }

  .ct-input-wrap textarea {
    min-height: 135px;
  }

  .ct-submit {
    min-height: 52px;
    font-size: 15px;
  }

  .ct-side h2 {
    font-size: 25px;
  }

  .ct-side-item {
    gap: 12px;
  }

  .ct-side-message {
    padding: 17px;
  }

  .ct-success {
    padding: 30px 0;
  }
}

@media (max-width: 560px) {
  .contact-root .footer-container {
    grid-template-columns: minmax(0,1fr);
    gap: 30px;
    padding: 42px 24px 34px;
  }

  .contact-root .footer-bottom {
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-hero,
  .ct-panel,
  .ct-side,
  .ct-success {
    animation: none;
  }

  .ct-submit,
  .ct-submit svg,
  .ct-input-wrap {
    transition: none;
  }

  .ct-submit:hover,
  .ct-submit:hover svg {
    transform: none;
  }
}

`;

/* ---------- Icons ---------- */

const iconPaths = {
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",

  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

  message:
    "M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h6",

  subject: "M4 6h16M4 12h16M4 18h10",

  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",

  ticket:
    "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2M15 11v2M15 17v2",

  help: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM9.1 9a3 3 0 1 1 5.8 1c-.9 1.5-2.9 1.5-2.9 3M12 17h.01",

  info: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 11v6M12 7h.01",

  alert: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 7v6M12 17h.01",

  check: "M5 12l4 4L19 6",

  arrow: "M5 12h14M13 6l6 6-6 6",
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
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

const subjects = [
  "General Inquiry",
  "Booking Support",

  "Technical Issue",
  "Feedback",
  "Other",
];

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const contactDetails = [
  {
    icon: "ticket",
    title: "Booking Assistance",
    description: "Get help with ticket reservations and booking details.",
  },
  {
    icon: "help",
    title: "General Inquiries",
    description: "Ask about events, account access or technical issues.",
  },
  {
    icon: "message",
    title: "Feedback",
    description: "Share your suggestions and help us improve Eventous.",
  },
  {
    icon: "pin",
    title: "Location",
    description: "Pakistan",
  },
];

/* ---------- Contact form ---------- */

function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const submittingRef = useRef(false);
  const successRef = useRef(null);

  useEffect(() => {
    if (submitted) {
      successRef.current?.focus();
    }
  }, [submitted]);

  const updateForm = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  /* ---------- Save message to Supabase ---------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingRef.current || submitted) {
      return;
    }

    setError("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject;
    const message = formData.message.trim();

    if (name.length < 2 || name.length > 100) {
      setError("Please enter a valid full name.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email) || email.length > 254) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!subjects.includes(subject)) {
      setError("Please select a subject.");
      return;
    }

    if (message.length < 10) {
      setError("Your message must contain at least 10 characters.");
      return;
    }

    if (message.length > 1000) {
      setError("Your message cannot exceed 1,000 characters.");
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const { error: databaseError } = await supabase
        .from("contact_messages")
        .insert({
          name,
          email,
          subject,
          message,
        });

      if (databaseError) {
        throw databaseError;
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Contact submission error:", err);

      if (err?.code === "23514") {
        setError("Please check your details and try again.");
      } else if (err?.code === "42501") {
        setError("Message submission is currently unavailable.");
      } else {
        setError(
          "We could not confirm your submission. Please check your connection and try again.",
        );
      }
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(initialForm);
    setError("");
    setSubmitted(false);
  };

  /* ---------- Success screen ---------- */

  if (submitted) {
    return (
      <section className="ct-panel">
        <div
          className="ct-success"
          ref={successRef}
          tabIndex={-1}
          role="status"
        >
          <div className="ct-success-icon">
            <Icon name="check" size={42} />
          </div>

          <h2>Message Received!</h2>

          <p>
            Thank you, <strong>{formData.name.trim()}</strong>. Your message has
            been received and saved for our team to review.
          </p>

          <button type="button" className="ct-submit" onClick={resetForm}>
            Send Another Message
            <Icon name="arrow" size={19} />
          </button>
        </div>
      </section>
    );
  }

  /* ---------- Form interface ---------- */

  return (
    <section className="ct-panel" aria-labelledby="contact-form-title">
      <div className="ct-panel-header">
        <div className="ct-panel-icon">
          <Icon name="message" size={26} />
        </div>

        <div>
          <h2 id="contact-form-title">Send Us a Message</h2>

          <p>All fields are required.</p>
        </div>
      </div>

      <form className="ct-form" onSubmit={handleSubmit} aria-busy={submitting}>
        {/* Full name */}

        <label className="ct-field">
          <span className="ct-field-label">Full name</span>

          <span className="ct-input-wrap">
            <Icon name="user" />

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={updateForm}
              placeholder="Enter your full name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              disabled={submitting}
              required
            />
          </span>
        </label>

        {/* Email */}

        <label className="ct-field">
          <span className="ct-field-label">Email address</span>

          <span className="ct-input-wrap">
            <Icon name="mail" />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={updateForm}
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={254}
              disabled={submitting}
              required
            />
          </span>
        </label>

        {/* Subject */}

        <label className="ct-field">
          <span className="ct-field-label">Subject</span>

          <span className="ct-input-wrap">
            <Icon name="subject" />

            <select
              name="subject"
              value={formData.subject}
              onChange={updateForm}
              disabled={submitting}
              required
            >
              <option value="" disabled>
                Select a subject
              </option>

              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </span>
        </label>

        {/* Message */}

        <label className="ct-field">
          <span className="ct-field-label">Your message</span>

          <span className="ct-input-wrap ct-textarea-wrap">
            <Icon name="message" />

            <textarea
              name="message"
              value={formData.message}
              onChange={updateForm}
              placeholder="Tell us how we can help..."
              minLength={10}
              maxLength={1000}
              aria-describedby="message-count"
              disabled={submitting}
              required
            />
          </span>

          <span className="ct-character-count" id="message-count">
            {formData.message.length} / 1,000
          </span>
        </label>

        {/* Error */}

        {error && (
          <div className="ct-error" role="alert">
            <Icon name="alert" />

            <span>{error}</span>
          </div>
        )}

        {/* Submit */}

        <button type="submit" className="ct-submit" disabled={submitting}>
          {submitting ? (
            <>
              <span className="ct-spinner" aria-hidden="true" />
              Sending message...
            </>
          ) : (
            <>
              Send Message
              <Icon name="send" size={19} />
            </>
          )}
        </button>
      </form>
    </section>
  );
}

/* ---------- Contact sidebar ---------- */

function ContactSidebar() {
  return (
    <aside className="ct-side" aria-labelledby="contact-info-title">
      <span className="ct-eyebrow">Contact information</span>

      <h2 id="contact-info-title">Get in Touch</h2>

      <p className="ct-side-description">
        Need help with an event or your account? Send us a message and let us
        know how we can assist you.
      </p>

      <div className="ct-side-list">
        {contactDetails.map((item) => (
          <div className="ct-side-item" key={item.title}>
            <div className="ct-side-icon">
              <Icon name={item.icon} size={21} />
            </div>

            <div>
              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="ct-side-divider" aria-hidden="true" />

      <div className="ct-side-message">
        <h3>
          <Icon name="info" size={19} />
          Booking inquiries
        </h3>

        <p>
          Include your booking ID and event name so we can identify your
          reservation. Please keep passwords and payment details private.
        </p>
      </div>
    </aside>
  );
}

const fields = [
  ["organizer", "Organizer or organization", "text", 100],
  ["email", "Contact email", "email", 254],
  ["phone", "Phone number", "tel", 20],
  ["title", "Event title", "text", 120],
  ["location", "City", "text", 70],
  ["venue", "Venue and address", "text", 100],
  ["event_date", "Event date", "date"],
  ["event_time", "Start time (PKT)", "time"],
  ["price", "Price per ticket (PKR)", "number"],
  ["capacity", "Ticket capacity", "number"],
];
function OrganizerForm() {
  const [categories, setCategories] = useState([]);
  const [load, setLoad] = useState(0);
  const [problem, setProblem] = useState(false);
  const [busy, setBusy] = useState(false);
  const guard = useRef(false);
  const [poster, setPoster] = useState(null);
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (!poster) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(poster);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [poster]);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef(null);
  useEffect(() => {
    let active = true;
    async function fetchCategories() {
      try {
        const result = await supabase
          .from("categories")
          .select("id,name")
          .order("name");
        if (result.error || !result.data?.length) throw Error();
        if (active) setCategories(result.data);
      } catch {
        if (active) setProblem(true);
      }
    }
    fetchCategories();
    return () => {
      active = false;
    };
  }, [load]);
  useEffect(() => {
    if (done) heading.current?.focus();
  }, [done]);
  async function send(e) {
    e.preventDefault();
    if (guard.current) return;
    const row = Object.fromEntries(
      [...new FormData(e.currentTarget)].map(([k, v]) => [k, v.trim()]),
    );
    if (
      fields.some(
        ([k, , t]) =>
          !row[k] || (t === "text" && row[k].length < (k === "title" ? 3 : 2)),
      ) ||
      row.description.length < 10
    )
      return setError(
        "Complete all fields and provide a description of at least 10 characters.",
      );
    row.phone = row.phone.replace(/[ ()-]/g, "");
    if (!/^\+?[0-9]{10,15}$/.test(row.phone))
      return setError("Enter a valid phone number with 10–15 digits.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email))
      return setError("Enter a valid email address.");
    if (
      !(
        Date.parse(row.event_date + "T" + row.event_time + "+05:00") >
        Date.now()
      )
    )
      return setError("Choose a future date and time in Pakistan.");
    guard.current = true;
    setBusy(true);
    setError("");
    try {
      if (poster) {
        const payload = new FormData();
        for (const [k, v] of Object.entries(row)) payload.set(k, v);
        payload.set("poster", poster);
        const res = await fetch("/api/organizer", {
          method: "POST",
          body: payload,
        });
        const result = await res.json().catch(() => null);
        if (!res.ok || !result?.ok) {
          setError(result?.error || "Upload failed. Please try again.");
          return;
        }
        setPoster(null);
      } else {
        const { error } = await supabase.from("event_requests").insert(row);
        if (error) throw error;
      }
      setDone(true);
    } catch {
      setError(
        "We could not submit the request. Check your details and connection, then retry.",
      );
    } finally {
      guard.current = false;
      setBusy(false);
    }
  }
  if (done)
    return (
      <section className="ct-panel" role="status">
        <h2 ref={heading} tabIndex={-1}>
          Event submitted for review
        </h2>
        <p>Your listing will appear on Eventous once an admin approves it.</p>
        <button
          type="button"
          className="ct-submit"
          onClick={() => setDone(false)}
        >
          Submit another event
        </button>
      </section>
    );
  return (
    <section className="ct-panel">
      <div className="ct-panel-header">
        <div className="ct-panel-icon">
          <Icon name="ticket" />
        </div>
        <div>
          <h2>Submit an event</h2>
          <p>The poster is optional. Times are in Pakistan Standard Time.</p>
        </div>
      </div>
      <form onSubmit={send} className="ct-form" aria-busy={busy}>
        {fields.map(([name, label, type, max], i) => (
          <div key={name}>
            {i === 0 && <h3>Organizer details</h3>}
            {i === 3 && <h3>Event details</h3>}
            <label className="ct-field">
              <span className="ct-field-label">{label}</span>
              <span className="ct-input-wrap">
                <input
                  name={name}
                  required
                  disabled={busy}
                  type={type}
                  maxLength={max}
                  minLength={
                    type === "text" ? (name === "title" ? 3 : 2) : undefined
                  }
                  min={
                    name === "price"
                      ? 0.01
                      : name === "capacity"
                        ? 1
                        : undefined
                  }
                  max={
                    name === "price"
                      ? 9999999
                      : name === "capacity"
                        ? 1000000
                        : undefined
                  }
                  step={name === "price" ? "0.01" : undefined}
                />
              </span>
            </label>
          </div>
        ))}
        <label className="ct-field">
          <span className="ct-field-label">Category</span>
          <span className="ct-input-wrap">
            <select
              name="category_id"
              required
              defaultValue=""
              disabled={busy || !categories.length}
            >
              <option disabled value="">
                Choose a category
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </span>
        </label>
        {problem && (
          <button
            type="button"
            onClick={() => {
              setProblem(false);
              setLoad((n) => n + 1);
            }}
          >
            Retry loading categories
          </button>
        )}
        <div className="ct-field">
          <label className="ct-field-label" htmlFor="event-poster">
            Event poster (optional)
          </label>
          <p style={{ color: "var(--ct-muted)", marginBottom: 10 }}>
            JPG, PNG or WebP up to 3 MB. A landscape photo works best.
          </p>
          <input
            style={{ maxWidth: "100%", font: "inherit" }}
            id="event-poster"
            type="file"
            disabled={busy}
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              e.target.value = "";
              setError("");
              if (
                f.size > 3000000 ||
                !["image/jpeg", "image/png", "image/webp"].includes(f.type)
              ) {
                setPoster(null);
                setError("Choose JPG, PNG or WebP up to 3 MB.");
                return;
              }
              setPoster(f);
            }}
          />
          {preview && (
            <div style={{ marginTop: 12 }}>
              <div
                role="img"
                aria-label="Selected poster preview"
                style={{
                  background:
                    'center/contain no-repeat #101828 url("' + preview + '")',
                  height: 230,
                  borderRadius: 14,
                }}
              />
              <p style={{ overflowWrap: "anywhere" }}>{poster?.name}</p>
              <button
                type="button"
                disabled={busy}
                onClick={() => setPoster(null)}
                style={{
                  font: "inherit",
                  textDecoration: "underline",
                  background: "transparent",
                  border: 0,
                }}
              >
                Remove poster
              </button>
            </div>
          )}
        </div>
        <label className="ct-field">
          <span className="ct-field-label">Public event description</span>
          <span className="ct-input-wrap">
            <textarea
              name="description"
              rows={6}
              minLength={10}
              maxLength={3000}
              required
              disabled={busy}
              placeholder="Describe the schedule, speakers, activities and entry requirements."
            />
          </span>
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="ct-submit" disabled={busy || !categories.length}>
          {busy ? "Submitting…" : "Submit for review"}
          <Icon name="arrow" />
        </button>
      </form>
    </section>
  );
}
function ContactChoice() {
  const params = useSearchParams();
  const organizer = params.get("role") === "organizer";
  return (
    <>
      <nav className="ct-choice" aria-label="Contact options">
        <Link
          href="/contact"
          scroll={false}
          aria-current={!organizer ? "page" : undefined}
        >
          General inquiry
        </Link>
        <Link
          href="/contact?role=organizer"
          scroll={false}
          aria-current={organizer ? "page" : undefined}
        >
          I’m an organizer
        </Link>
      </nav>
      <div className="ct-content">
        <div>
          <div hidden={organizer}>
            <ContactForm />
          </div>
          <div hidden={!organizer}>
            <OrganizerForm />
          </div>
        </div>
        {organizer ? (
          <aside className="ct-side">
            <span className="ct-eyebrow">Organizer guide</span>
            <h2>What happens next?</h2>
            <p className="ct-side-description">
              Our team checks your event details before publishing. Your name,
              email and phone stay off the public listing.
            </p>
            <div className="ct-side-divider" />
            <div className="ct-side-message">
              <h3>Before submitting</h3>
              <p>
                Check the venue, ticket price and start time. The description
                will be public, so leave out private contact information. Ticket
                checkout currently supports paid events in test mode.
              </p>
            </div>
          </aside>
        ) : (
          <ContactSidebar />
        )}
      </div>
    </>
  );
}
export default function ContactPage() {
  return (
    <div className={`${font.className} contact-root`}>
      <style>{pageStyles}</style>

      <Navbar />

      <main className="contact-page">
        <header className="contact-hero">
          <div className="contact-hero-content">
            <span className="ct-eyebrow">Contact Eventous</span>

            <h1>
              Let&apos;s Start a <span>Conversation.</span>
            </h1>

            <p>Ask our team a question or submit your event for review.</p>
          </div>
        </header>

        <Suspense fallback={<p>Loading contact options…</p>}>
          <ContactChoice />
        </Suspense>
      </main>
    </div>
  );
}
