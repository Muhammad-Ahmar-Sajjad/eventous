
"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const pageStyles = `
.register-page-root {
  min-height: 100vh;
  background: #f1f5f9;
  color: #172033;
  transition: background .25s ease, color .25s ease;
}

.register-page-root :focus-visible {
  outline: 2px solid #172033;
  outline-offset: 3px;
}

.register-page-root[data-theme="dark"] :focus-visible {
  outline-color: #f8fafc;
}

.register-page-root a,
.register-page-root button,
.register-page-root input {
  -webkit-tap-highlight-color: transparent;
}

.register-page-root .browse-area {
  position: relative;
  overflow: hidden;
  background: #f1f5f9;
  color: #172033;
}

.register-page {
  position: relative;
  z-index: 1;
  min-height: 75vh;
  padding: 64px 24px 80px;
}

.register-container {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: .9fr 1fr;
  align-items: center;
  gap: 65px;
}

.register-visual {
  min-height: 610px;
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(11,27,51,.03), rgba(11,27,51,.88)),
    url("https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200") center/cover;
  box-shadow: 0 15px 40px rgba(23,32,51,.12);
}

.register-visual-content {
  position: absolute;
  left: 34px;
  right: 34px;
  bottom: 35px;
  color: #ffffff;
}

.register-visual-content h2 {
  font-size: 2rem;
  line-height: 1.2;
  font-weight: 800;
  margin-bottom: 12px;
  color: #ffffff;
}

.register-visual-content p {
  color: #d3dcec;
  line-height: 1.7;
}

.register-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 18px;
  padding: 8px 13px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 30px;
  background: rgba(255,255,255,.14);
  backdrop-filter: blur(12px) saturate(160%);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  font-size: .78rem;
  font-weight: 700;
  color: #ffffff;
}

.register-content {
  max-width: 490px;
  width: 100%;
  padding: 36px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  box-shadow:
    0 15px 40px rgba(23, 32, 51, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.register-heading {
  margin: 12px 0 14px;
  color: #172033;
  font-size: clamp(2.1rem, 5vw, 3.1rem);
  font-weight: 800;
  letter-spacing: -1.8px;
  line-height: 1.12;
}

.register-description {
  color: #64748b;
  line-height: 1.8;
  margin-bottom: 28px;
}

.register-form {
  display: grid;
  gap: 17px;
}

.register-field {
  display: grid;
  gap: 8px;
}

.register-field label {
  color: #172033;
  font-size: .9rem;
  font-weight: 700;
}

.register-field input {
  width: 100%;
  padding: 14px 15px;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: #172033;
  font: inherit;
  outline: none;
  transition: border-color .2s, background .2s;
}

.register-field input:hover {
  border-color: #94a3b8;
}

.register-field input:focus {
  border-color: #172033;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: none;
}

.register-field input::placeholder {
  color: #94a3b8;
}

.register-field input:-webkit-autofill,
.register-field input:-webkit-autofill:hover,
.register-field input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
  -webkit-text-fill-color: #172033 !important;
  caret-color: #172033;
}

.register-password-wrap {
  position: relative;
}

.register-password-wrap input {
  padding-right: 72px;
}

.register-toggle {
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
  border: 0;
  background: transparent;
  color: #172033;
  font-size: .82rem;
  font-weight: 700;
  cursor: pointer;
}

.register-toggle:hover {
  color: #475569;
}

.register-terms {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: #64748b;
  font-size: .83rem;
  line-height: 1.6;
}

.register-terms input {
  margin-top: 4px;
  accent-color: #172033;
}

.register-terms a {
  color: #172033;
  font-weight: 700;
  text-decoration: none;
}

.register-terms a:hover {
  text-decoration: underline;
}

.register-submit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 50px;
  margin-top: 3px;
  border: 1px solid #f5a524;
  border-radius: 10px;
  background: #f5a524;
  color: #172033;
  font: inherit;
  font-weight: 800;
  cursor: pointer;
  transition: background .2s, transform .2s;
}

.register-submit:hover:not(:disabled) {
  background: #e99a12;
  transform: translateY(-2px);
}

.register-submit:disabled {
  opacity: .65;
  cursor: not-allowed;
}

.register-login {
  text-align: center;
  margin-top: 23px;
  padding-top: 20px;
  border-top: 1px dashed #cbd5e1;
  color: #64748b;
  font-size: .9rem;
}

.register-login a {
  color: #172033;
  font-weight: 800;
  text-decoration: none;
}

.register-login a:hover {
  text-decoration: underline;
}

.register-message {
  padding: 13px 15px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: #172033;
  font-size: .85rem;
  line-height: 1.6;
}

.register-error {
  border-color: #fecaca;
  background: #fff0f0;
  color: #b42318;
}

.register-page-root .navbar {
  background: rgba(255, 255, 255, 0.72) !important;
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  color: #172033 !important;
  border-bottom: 1px solid rgba(203, 213, 225, 0.8) !important;
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06) !important;
}

.register-page-root .navbar .logo,
.register-page-root .navbar .nav-links a,
.register-page-root .navbar .login-link,
.register-page-root .navbar .menu-toggle {
  color: #172033 !important;
}

.register-page-root .navbar .logo svg rect {
  fill: #172033 !important;
}

.register-page-root .navbar .nav-links a:hover,
.register-page-root .navbar .login-link:hover {
  color: #475569 !important;
  background: rgba(23, 32, 51, 0.06);
}

.register-page-root .navbar .nav-links.nav-open {
  background: rgba(255, 255, 255, 0.96) !important;
  border-color: #cbd5e1;
}

.register-theme-toggle {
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

.register-theme-toggle:hover {
  border-color: #172033;
  background: #ffffff;
  color: #172033;
  transform: translateY(-2px);
}

.register-theme-toggle svg {
  width: 19px;
  height: 19px;
}

.register-desktop-theme {
  display: flex;
  align-items: center;
  margin-right: 5px;
}

.register-mobile-theme {
  display: none;
}

.register-page-root .footer {
  background: rgba(23, 32, 51, 0.9) !important;
  backdrop-filter: blur(18px) saturate(170%) !important;
  -webkit-backdrop-filter: blur(18px) saturate(170%) !important;
  color: rgba(255, 255, 255, 0.78) !important;
  border-top: 1px solid rgba(255, 255, 255, 0.16) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.register-page-root .footer .footer-brand,
.register-page-root .footer .footer-column {
  color: rgba(255, 255, 255, 0.78) !important;
}

.register-page-root .footer .footer-brand .logo,
.register-page-root .footer .footer-brand .logo span {
  color: #ffffff !important;
}

.register-page-root .footer .footer-brand p {
  color: rgba(255, 255, 255, 0.72) !important;
}

.register-page-root .footer .footer-column h4 {
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  color: #ffffff !important;
  font-size: 1rem !important;
  font-weight: 800 !important;
  margin-bottom: 16px !important;
}

.register-page-root .footer .footer-column a {
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  color: rgba(255, 255, 255, 0.75) !important;
  text-decoration: none;
}

.register-page-root .footer .footer-column a:hover {
  color: #ffffff !important;
}

.register-page-root .footer .footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: rgba(255, 255, 255, 0.65) !important;
}

.register-page-root .footer .footer-bottom p {
  color: rgba(255, 255, 255, 0.65) !important;
}

.register-page-root[data-theme="dark"] {
  background: #0b1220;
  color: #f3f6fb;
}

.register-page-root[data-theme="dark"] .browse-area {
  background: #0b1220;
  color: #f3f6fb;
}

.register-page-root[data-theme="dark"] .navbar {
  background: rgba(17, 28, 48, 0.68) !important;
  border-bottom-color: rgba(148, 163, 184, 0.2) !important;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3) !important;
}

.register-page-root[data-theme="dark"] .navbar .logo,
.register-page-root[data-theme="dark"] .navbar .nav-links a,
.register-page-root[data-theme="dark"] .navbar .login-link,
.register-page-root[data-theme="dark"] .navbar .menu-toggle {
  color: #f3f6fb !important;
}

.register-page-root[data-theme="dark"] .navbar .nav-links a:hover,
.register-page-root[data-theme="dark"] .navbar .login-link:hover {
  color: #ffffff !important;
  background: rgba(255, 255, 255, 0.1);
}

.register-page-root[data-theme="dark"] .navbar .nav-links.nav-open {
  background: rgba(17, 28, 48, 0.96) !important;
  border-color: rgba(148, 163, 184, 0.25);
}

.register-page-root[data-theme="dark"] .register-content {
  border-color: rgba(148, 163, 184, 0.22);
  background: rgba(23, 32, 51, 0.6);
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

.register-page-root[data-theme="dark"] .register-heading,
.register-page-root[data-theme="dark"] .register-field label {
  color: #f3f6fb;
}

.register-page-root[data-theme="dark"] .register-description,
.register-page-root[data-theme="dark"] .register-login,
.register-page-root[data-theme="dark"] .register-terms {
  color: #a6b1c2;
}

.register-page-root[data-theme="dark"] .register-field input {
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(9, 13, 22, 0.6);
  color: #f8fafc;
}

.register-page-root[data-theme="dark"] .register-field input:hover {
  border-color: rgba(148, 163, 184, 0.6);
}

.register-page-root[data-theme="dark"] .register-field input:focus {
  border-color: rgba(203, 213, 225, 0.85);
  background: rgba(9, 13, 22, 0.85);
  box-shadow: none;
}

.register-page-root[data-theme="dark"] .register-field input::placeholder {
  color: #94a3b8;
}

.register-page-root[data-theme="dark"] .register-field input:-webkit-autofill,
.register-page-root[data-theme="dark"] .register-field input:-webkit-autofill:hover,
.register-page-root[data-theme="dark"] .register-field input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #0b1220 inset !important;
  -webkit-text-fill-color: #f8fafc !important;
  caret-color: #f8fafc;
}

.register-page-root[data-theme="dark"] .register-toggle {
  color: #e2e8f0;
}

.register-page-root[data-theme="dark"] .register-toggle:hover {
  color: #ffffff;
}

.register-page-root[data-theme="dark"] .register-terms input {
  accent-color: #e2e8f0;
}

.register-page-root[data-theme="dark"] .register-terms a,
.register-page-root[data-theme="dark"] .register-login a {
  color: #f8fafc;
}

.register-page-root[data-theme="dark"] .register-login {
  border-color: rgba(148, 163, 184, 0.3);
}

.register-page-root[data-theme="dark"] .register-message {
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(9, 13, 22, 0.6);
  color: #e2e8f0;
}

.register-page-root[data-theme="dark"] .register-error {
  border-color: #7f3030;
  background: #3b1d25;
  color: #fecaca;
}

.register-page-root[data-theme="dark"] .register-submit {
  border-color: #f5a524;
  background: #f5a524;
  color: #172033;
}

.register-page-root[data-theme="dark"] .register-submit:hover:not(:disabled) {
  background: #ffc15a;
}

.register-page-root[data-theme="dark"] .register-theme-toggle {
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(23, 32, 51, 0.7);
  color: #f5a524;
}

.register-page-root[data-theme="dark"] .register-theme-toggle:hover {
  border-color: rgba(203, 213, 225, 0.8);
  background: rgba(38, 53, 77, 0.9);
}

@media (max-width: 900px) {
  .register-container {
    grid-template-columns: 1fr;
    max-width: 560px;
    gap: 40px;
  }

  .register-content {
    max-width: none;
  }

  .register-visual {
    min-height: 380px;
    grid-row: 2;
  }
}

@media (max-width: 860px) {
  .register-desktop-theme {
    display: none;
  }

  .register-mobile-theme {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    color: #172033;
    font-size: .9rem;
    font-weight: 700;
  }

  .register-page-root[data-theme="dark"] .register-mobile-theme {
    color: #f3f6fb;
  }

  .register-mobile-theme .register-theme-toggle {
    width: 38px;
    height: 38px;
  }
}

@media (max-width: 620px) {
  .register-page {
    padding: 24px 18px 40px;
  }

  .register-content {
    padding: 22px;
  }

  .register-heading {
    letter-spacing: -1px;
  }

  .register-visual {
    min-height: 300px;
  }

  .register-visual-content {
    left: 23px;
    right: 23px;
    bottom: 24px;
  }

  .register-visual-content h2 {
    font-size: 1.6rem;
  }
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .register-page-root .navbar,
  .register-content {
    background: rgba(255, 255, 255, 0.96) !important;
  }

  .register-page-root .footer {
    background: #172033 !important;
  }

  .register-page-root[data-theme="dark"] .navbar,
  .register-page-root[data-theme="dark"] .register-content {
    background: rgba(23, 32, 51, 0.96) !important;
  }
}
`;

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const iconPaths = {
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  spark: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z",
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

export default function RegisterPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("eventous-theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  function toggleTheme() {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("eventous-theme", newTheme);
  }

  async function handleRegister(e) {
    e.preventDefault();

    setMessage("");
    setIsError(false);

    if (!name.trim()) {
      setIsError(true);
      setMessage("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setIsError(true);
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage("Passwords do not match. Please try again.");
      return;
    }

    if (!acceptedTerms) {
      setIsError(true);
      setMessage("Please accept the Terms and Conditions.");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (error) {
        throw error;
      }

      if (data.user && !data.session) {
        setIsError(false);
        setMessage(
          `Your account has been created successfully. A verification email has been sent to ${email.trim()}. Please open your inbox and click the verification link before logging in.`
        );
      } else if (data.user && data.session) {
        setIsError(false);
        setMessage(
          "Your account has been created successfully! You can now log in."
        );
      } else {
        throw new Error("Registration could not be completed. Please try again.");
      }

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setAcceptedTerms(false);
    } catch (error) {
      setIsError(true);
      setMessage(error.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function ThemeButton({ mobile = false }) {
    return (
      <button
        type="button"
        className="register-theme-toggle"
        onClick={toggleTheme}
        aria-label={
          theme === "light" ? "Switch to dark mode" : "Switch to light mode"
        }
        title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      >
        <Icon name={theme === "light" ? "moon" : "sun"} size={19} />
        {mobile && (
          <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
        )}
      </button>
    );
  }

  return (
    <main
      className={`register-page-root ${font.className}`}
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

            <div className="register-mobile-theme">
              <ThemeButton mobile />
            </div>

            <Link href="/login" className="mobile-only">Log in</Link>
            <Link href="/register" className="mobile-only">Get started</Link>
          </div>

          <div className="nav-actions">
            <div className="register-desktop-theme">
              <ThemeButton />
            </div>

            <Link href="/login" className="login-link">
              Log in
            </Link>

            <Link href="/register" className="primary-button">
              Get started
            </Link>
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
        <section className="section-container register-page">
          <div className="register-container">
            <div className="register-visual">
              <div className="register-visual-content">
                <div className="register-tag">
                  <Icon name="spark" size={15} />
                  JOIN THE EXPERIENCE
                </div>

                <h2>Discover more. Experience more. Connect more.</h2>

                <p>
                  Create your EVENTOUS account and start exploring
                  experiences worth remembering.
                </p>
              </div>
            </div>

            <div className="register-content">
              <span className="eyebrow">CREATE YOUR ACCOUNT</span>

              <h1 className="register-heading">
                Join EVENTOUS today.
              </h1>

              <p className="register-description">
                Create an account to discover events, reserve tickets,
                and keep your bookings organized.
              </p>

              <form className="register-form" onSubmit={handleRegister}>
                <div className="register-field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="register-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="register-field">
                  <label htmlFor="password">Password</label>

                  <div className="register-password-wrap">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="At least 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />

                    <button
                      type="button"
                      className="register-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div className="register-field">
                  <label htmlFor="confirmPassword">Confirm Password</label>

                  <div className="register-password-wrap">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="register-toggle"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <label className="register-terms">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                  />

                  <span>
                    I agree to the{" "}
                    <Link href="/terms">Terms and Conditions</Link>
                    {" "}and Privacy Policy.
                  </span>
                </label>

                {message && (
                  <div
                    className={`register-message ${isError ? "register-error" : ""}`}
                    role="status"
                    aria-live="polite"
                  >
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  className="register-submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating Account..." : "Create Account"}
                </button>
              </form>

              <p className="register-login">
                Already have an account?{" "}
                <Link href="/login">Sign in</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Logo />
            <p>
              Discover events, connect with people, and create
              unforgettable experiences with EVENTOUS.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link href="/events">All events</Link>
            <Link href="/events">Categories</Link>
            <Link href="/about">About us</Link>
          </div>

          <div className="footer-column">
            <h4>Account</h4>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
            <Link href="/contact">Contact us</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Eventous. All rights reserved.</p>
          <p>Made for unforgettable experiences.</p>
        </div>
      </footer>
    </main>
  );
}
