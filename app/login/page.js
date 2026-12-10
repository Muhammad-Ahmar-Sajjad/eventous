
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
.login-page-root {
  min-height: 100vh;
  background: #f1f5f9;
  color: #172033;
  transition: background .25s ease, color .25s ease;
}

/* Neutral focus outline for links and buttons */
.login-page-root :focus-visible {
  outline: 2px solid #172033;
  outline-offset: 3px;
}

.login-page-root[data-theme="dark"] :focus-visible {
  outline-color: #f8fafc;
}

/* The email and password boxes show their focus on the border of the
   wrapper, so the input itself must not draw a second outline inside it. */
.login-page-root .input-wrap input:focus,
.login-page-root .input-wrap input:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}

.login-page-root a,
.login-page-root button,
.login-page-root input {
  -webkit-tap-highlight-color: transparent;
}

.login-page-root .browse-area {
  position: relative;
  overflow: hidden;
  background: #f1f5f9;
  color: #172033;
  transition: background .25s ease, color .25s ease;
}

.login-page {
  position: relative;
  z-index: 1;
  padding-top: 48px;
  padding-bottom: 64px;
}

.login-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: stretch;
  gap: 28px;
}

.login-card {
  min-width: 0;
  padding: 36px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  color: #172033;
  box-shadow:
    0 15px 40px rgba(23, 32, 51, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.login-card > * { animation: loginFadeUp 0.6s ease both; }
.login-card > :nth-child(2) { animation-delay: 0.08s; }
.login-card > :nth-child(3) { animation-delay: 0.16s; }
.login-card > :nth-child(4) { animation-delay: 0.24s; }
.login-card > :nth-child(5) { animation-delay: 0.32s; }

@keyframes loginFadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.login-card .eyebrow {
  margin-bottom: 8px;
  color: #475569;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.login-card h1 {
  margin: 0 0 12px;
  color: #172033;
  font-size: clamp(1.9rem, 3.4vw, 2.5rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  word-spacing: normal;
}

.login-intro {
  margin-bottom: 26px;
  color: #64748b;
  font-size: 1rem;
  line-height: 1.7;
}

.login-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
}

.login-field label {
  display: block;
  margin-bottom: 8px;
  color: #172033;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.005em;
}

.input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: #64748b;
  transition: border-color .2s, background .2s;
}

.input-wrap:hover { border-color: #94a3b8; }

.input-wrap:focus-within {
  border-color: #172033;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: none;
}

.input-wrap input {
  flex: 1;
  min-width: 0;
  padding: 14px 0;
  border: 0;
  outline: none;
  background: transparent;
  color: #172033;
  font: inherit;
  font-size: 1rem;
}

.input-wrap input::placeholder { color: #94a3b8; }

.input-wrap input:-webkit-autofill,
.input-wrap input:-webkit-autofill:hover,
.input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
  -webkit-text-fill-color: #172033 !important;
  caret-color: #172033;
}

.password-toggle {
  flex-shrink: 0;
  border: 0;
  background: transparent;
  color: #172033;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}

.password-toggle:hover { color: #475569; }

.login-options {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.88rem;
}

.login-options label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #64748b;
}

.login-options input {
  width: 16px;
  height: 16px;
  accent-color: #172033;
}

.login-options a,
.login-register a {
  color: #172033;
  font-weight: 700;
}

.login-options a:hover,
.login-register a:hover { text-decoration: underline; }

.login-form .accent-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 50px;
  border: 1px solid #f5a524;
  border-radius: 10px;
  background: #f5a524;
  color: #172033;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: background .2s, transform .2s, opacity .2s;
}

.login-form .accent-button:hover:not(:disabled) {
  background: #e99a12;
  transform: translateY(-2px);
}

.login-form .accent-button:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.login-message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: #172033;
  font-size: 0.88rem;
  line-height: 1.6;
  animation: loginPopIn .4s ease both;
}

.login-message .icon { flex-shrink: 0; margin-top: 2px; color: #172033; }

.login-message.error {
  border-color: #fca5a5;
  background: rgba(254, 226, 226, 0.7);
  color: #991b1b;
}

.login-message.error .icon { color: #991b1b; }

@keyframes loginPopIn {
  from { opacity: 0; transform: scale(.97); }
  to { opacity: 1; transform: scale(1); }
}

.login-register {
  margin-top: 22px;
  padding-top: 20px;
  border-top: 1px dashed #cbd5e1;
  text-align: center;
  color: #64748b;
  font-size: 0.92rem;
}

.login-visual {
  position: relative;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  min-height: 560px;
  border-radius: 22px;
  background: #172033;
  color: #ffffff;
  box-shadow: 0 12px 35px rgba(23, 32, 51, .12);
}

.slide {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  animation: loginSlideFade 20s infinite;
}

.slide:first-child { opacity: 1; animation-delay: -1s; }
.slide:nth-child(2) { animation-delay: 4s; }
.slide:nth-child(3) { animation-delay: 9s; }
.slide:nth-child(4) { animation-delay: 14s; }

@keyframes loginSlideFade {
  0% { opacity: 0; transform: scale(1); }
  5%, 25% { opacity: 1; }
  30% { opacity: 0; transform: scale(1.1); }
  100% { opacity: 0; transform: scale(1.1); }
}

.login-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(11, 27, 51, .96),
    rgba(11, 27, 51, .12) 75%
  );
}

.float-chip {
  position: absolute;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: 1px solid rgba(255,255,255,.4);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px) saturate(170%);
  -webkit-backdrop-filter: blur(14px) saturate(170%);
  color: #172033;
  font-size: 0.88rem;
  font-weight: 700;
  box-shadow: 0 8px 24px rgba(0,0,0,.16);
  animation: loginFloat 6s ease-in-out infinite;
}

.float-chip .icon { color: #d88b0b; }
.chip-one { top: 28px; left: 28px; }
.chip-two { top: 100px; right: 28px; animation-delay: -3s; }

@keyframes loginFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}

.login-visual-text {
  position: relative;
  z-index: 1;
  padding: 32px;
}

.login-visual-text h2 {
  max-width: 550px;
  color: #ffffff;
  font-size: clamp(1.5rem, 3vw, 1.95rem);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.login-visual-text p {
  margin-top: 10px;
  color: #d3dcec;
  font-size: 1rem;
  line-height: 1.7;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border: 1px solid #cbd5e1;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.7);
  color: #172033;
  cursor: pointer;
  transition: all .2s ease;
}

.theme-toggle:hover {
  border-color: #172033;
  background: #ffffff;
  color: #172033;
  transform: translateY(-2px);
}

.theme-toggle .icon { width: 19px; height: 19px; }
.mobile-theme-toggle { display: none; }

.login-page-root .navbar {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  color: #172033;
  border-bottom: 1px solid rgba(203, 213, 225, 0.8);
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
}

.login-page-root .navbar .logo { color: #172033; }
.login-page-root .navbar .logo svg rect { fill: #172033; }

.login-page-root .navbar .nav-links a {
  position: relative;
  color: #172033;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.01em;
}

.login-page-root .navbar .nav-links a::after {
  content: "";
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 2px;
  height: 2px;
  border-radius: 2px;
  background: #172033;
}

.login-page-root .navbar .login-link {
  color: #475569;
  font-weight: 600;
}

.login-page-root .navbar .nav-links a:hover,
.login-page-root .navbar .login-link:hover {
  color: #172033;
  background: rgba(23, 32, 51, 0.06);
}

.login-page-root .navbar .menu-toggle { color: #172033; }

.login-page-root .nav-links.nav-open {
  background: rgba(255, 255, 255, 0.96);
  border-color: #cbd5e1;
}

.login-page-root .footer {
  background: rgba(23, 32, 51, 0.9);
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  color: rgba(255, 255, 255, 0.78);
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.login-page-root .footer h4,
.login-page-root .footer .logo,
.login-page-root .footer .logo span {
  color: #ffffff;
}

.login-page-root .footer p,
.login-page-root .footer a,
.login-page-root .footer span {
  color: rgba(255, 255, 255, 0.75);
}

.login-page-root .footer a:hover { color: #ffffff; }

.login-page-root .footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.65);
}

.login-page-root[data-theme="dark"] {
  background: #0b1220;
  color: #f3f6fb;
}

.login-page-root[data-theme="dark"] .browse-area {
  background: #0b1220;
  color: #f3f6fb;
}

.login-page-root[data-theme="dark"] .navbar {
  background: rgba(17, 28, 48, 0.68);
  color: #f3f6fb;
  border-bottom-color: rgba(148, 163, 184, 0.2);
  box-shadow: 0 8px 30px rgba(0,0,0,.3);
}

.login-page-root[data-theme="dark"] .navbar .logo,
.login-page-root[data-theme="dark"] .navbar .nav-links a,
.login-page-root[data-theme="dark"] .navbar .menu-toggle {
  color: #ffffff;
}

.login-page-root[data-theme="dark"] .navbar .nav-links a::after {
  background: #ffffff;
}

.login-page-root[data-theme="dark"] .navbar .login-link {
  color: #cbd5e1;
}

.login-page-root[data-theme="dark"] .navbar .nav-links a:hover,
.login-page-root[data-theme="dark"] .navbar .login-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.login-page-root[data-theme="dark"] .navbar .logo svg rect {
  fill: #172033;
}

.login-page-root[data-theme="dark"] .nav-links.nav-open {
  background: rgba(17, 28, 48, 0.96);
  border-color: rgba(148, 163, 184, 0.25);
}

.login-page-root[data-theme="dark"] .login-card {
  border-color: rgba(148, 163, 184, 0.22);
  background: rgba(23, 32, 51, 0.6);
  color: #f3f6fb;
  box-shadow:
    0 14px 36px rgba(0,0,0,.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

.login-page-root[data-theme="dark"] .login-card .eyebrow {
  color: #cbd5e1;
}

.login-page-root[data-theme="dark"] .login-card h1,
.login-page-root[data-theme="dark"] .login-field label {
  color: #f3f6fb;
}

.login-page-root[data-theme="dark"] .login-intro,
.login-page-root[data-theme="dark"] .login-register,
.login-page-root[data-theme="dark"] .login-options label {
  color: #a6b1c2;
}

.login-page-root[data-theme="dark"] .input-wrap {
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(9, 13, 22, 0.6);
  color: #cbd5e1;
}

.login-page-root[data-theme="dark"] .input-wrap:hover {
  border-color: rgba(148, 163, 184, 0.6);
}

.login-page-root[data-theme="dark"] .input-wrap:focus-within {
  border-color: rgba(203, 213, 225, 0.85);
  background: rgba(9, 13, 22, 0.85);
  box-shadow: none;
}

.login-page-root[data-theme="dark"] .input-wrap input {
  color: #f8fafc;
}

.login-page-root[data-theme="dark"] .input-wrap input::placeholder {
  color: #94a3b8;
}

.login-page-root[data-theme="dark"] .input-wrap input:-webkit-autofill,
.login-page-root[data-theme="dark"] .input-wrap input:-webkit-autofill:hover,
.login-page-root[data-theme="dark"] .input-wrap input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #0b1220 inset !important;
  -webkit-text-fill-color: #f8fafc !important;
  caret-color: #f8fafc;
}

.login-page-root[data-theme="dark"] .password-toggle {
  color: #e2e8f0;
}

.login-page-root[data-theme="dark"] .password-toggle:hover {
  color: #ffffff;
}

.login-page-root[data-theme="dark"] .login-options a,
.login-page-root[data-theme="dark"] .login-register a {
  color: #f8fafc;
}

.login-page-root[data-theme="dark"] .login-options input {
  accent-color: #e2e8f0;
}

.login-page-root[data-theme="dark"] .login-register {
  border-color: rgba(148, 163, 184, 0.3);
}

.login-page-root[data-theme="dark"] .login-message {
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(9, 13, 22, 0.6);
  color: #e2e8f0;
}

.login-page-root[data-theme="dark"] .login-message .icon {
  color: #e2e8f0;
}

.login-page-root[data-theme="dark"] .login-message.error {
  border-color: rgba(248, 113, 113, 0.5);
  background: rgba(127, 29, 29, 0.25);
  color: #fecaca;
}

.login-page-root[data-theme="dark"] .login-message.error .icon {
  color: #fecaca;
}

.login-page-root[data-theme="dark"] .login-form .accent-button {
  border-color: #f5a524;
  background: #f5a524;
  color: #172033;
}

.login-page-root[data-theme="dark"] .login-form .accent-button:hover:not(:disabled) {
  background: #ffc15a;
}

.login-page-root[data-theme="dark"] .login-visual {
  border: 1px solid rgba(148, 163, 184, 0.25);
}

.login-page-root[data-theme="dark"] .theme-toggle {
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(23, 32, 51, 0.7);
  color: #f5a524;
}

.login-page-root[data-theme="dark"] .theme-toggle:hover {
  border-color: rgba(203, 213, 225, 0.8);
  background: rgba(38, 53, 77, 0.9);
}

@media (max-width: 900px) {
  .login-layout { grid-template-columns: minmax(0, 1fr); }
  .login-visual { min-height: 380px; }
}

@media (max-width: 620px) {
  .login-page { padding-top: 24px; padding-bottom: 40px; }
  .login-card { padding: 22px; }
  .login-visual-text { padding: 22px; }

  .desktop-theme-toggle { display: none; }

  .mobile-theme-toggle {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
  }

  .mobile-theme-toggle button {
    width: 38px;
    height: 38px;
  }
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .login-page-root .navbar,
  .login-card {
    background: rgba(255, 255, 255, 0.96);
  }

  .login-page-root .footer {
    background: #172033;
  }

  .login-page-root[data-theme="dark"] .navbar,
  .login-page-root[data-theme="dark"] .login-card {
    background: rgba(23, 32, 51, 0.96);
  }
}
`;

const slides = [
  "photo-1511578314322-379afb476865",
  "photo-1519389950473-47ba0277781c",
  "photo-1459749411175-04bf5292ceea",
  "photo-1556761175-b413da4baf72",
];

const photo = (id, width) =>
  `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80)`;

const navLinks = [
  { label: "Explore", href: "/" },
];

const iconPaths = {
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3",
  check: "M5 12.5l4.5 4.5L19 7.5",
  alert: "M12 8v5M12 16.5v.01M10.3 3.9L2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  calendar: "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  heart: "M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.94 16.94l1.42 1.42M18.36 5.64l-1.42 1.42M7.06 16.94l-1.42 1.42M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z",
  moon: "M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5z",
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
          d="M20 14.5l1.6 3.9 3.9 1.6-3.9 1.6L20 25.5l-1.6-3.9-3.9-1.6 3.9-1.6z"
          fill="#f5a524"
        />
      </svg>
      <span>Eventous</span>
    </Link>
  );
}

export default function LoginPage() {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("eventous-theme", newTheme);
  };

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  async function handleLogin(e) {
    e.preventDefault();

    if (!form.email.trim() || !form.password) {
      setIsError(true);
      setMessage("Please enter your email address and password.");
      return;
    }

    setIsLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: form.email.trim(),
        password: form.password,
      });

      if (error) {
        setIsError(true);
        setMessage(error.message);
        return;
      }

      if (data.user) {
        const requestedDestination = new URLSearchParams(
          window.location.search
        ).get("next");

        const destination =
          requestedDestination &&
          requestedDestination.startsWith("/") &&
          !requestedDestination.startsWith("//")
            ? requestedDestination
            : "/";

        router.replace(destination);
        router.refresh();
      }
    } catch (error) {
      setIsError(true);
      setMessage("Something went wrong. Please try again.");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const ThemeButton = ({ mobile = false }) => (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      <Icon name={theme === "light" ? "moon" : "sun"} size={19} />
      {mobile && <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>}
    </button>
  );

  return (
    <main
      className={`login-page-root ${font.className}`}
      data-theme={theme}
    >
      <style>{pageStyles}</style>

      <nav className="navbar">
        <div className="nav-container">
          <Logo />

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="mobile-theme-toggle">
              <ThemeButton mobile />
            </div>

            <Link href="/login" className="mobile-only">Log in</Link>
            <Link href="/register" className="mobile-only">Get started</Link>
          </div>

          <div className="nav-actions">
            <div className="desktop-theme-toggle">
              <ThemeButton />
            </div>
            <Link href="/login" className="login-link">Log in</Link>
            <Link href="/register" className="primary-button">Get started</Link>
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
        <section className="section-container login-page">
          <div className="login-layout">
            <div className="login-card">
              <span className="eyebrow">Welcome back</span>
              <h1 className="login-heading">Sign in to Eventous</h1>
              <p className="login-intro">
                Pick up where you left off and find your next event.
              </p>

              <form className="login-form" onSubmit={handleLogin}>
                <div className="login-field">
                  <label htmlFor="email">Email address</label>
                  <div className="input-wrap">
                    <Icon name="mail" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={updateForm}
                      required
                    />
                  </div>
                </div>

                <div className="login-field">
                  <label htmlFor="password">Password</label>
                  <div className="input-wrap">
                    <Icon name="lock" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={updateForm}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div className="login-options">
                  <label>
                    <input type="checkbox" name="remember" />
                    Remember me
                  </label>
                  <Link href="/forgot-password">Forgot password?</Link>
                </div>

                {message && (
                  <p
                    className={`login-message ${isError ? "error" : ""}`}
                    role="alert"
                  >
                    <Icon name={isError ? "alert" : "check"} />
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  className="accent-button"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign in"}
                  {!isLoading && <Icon name="arrow" />}
                </button>
              </form>

              <p className="login-register">
                New to Eventous? <Link href="/register">Create an account</Link>
              </p>
            </div>

            <div className="login-visual">
              {slides.map((id) => (
                <div
                  className="slide"
                  key={id}
                  aria-hidden="true"
                  style={{ backgroundImage: photo(id, 1000) }}
                />
              ))}

              <div className="login-shade" />

              <div className="float-chip chip-one">
                <Icon name="calendar" /> Events across Pakistan
              </div>

              <div className="float-chip chip-two">
                <Icon name="heart" /> Find what you love
              </div>

              <div className="login-visual-text">
                <h2>Every event has a story. Be part of the next one.</h2>
                <p>
                  Technology, music, business and more, all in one place.
                </p>
              </div>
            </div>
          </div>
        </section>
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
