import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

const iconPaths = {
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",

  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

function Icon({ name, size = 18 }) {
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

function FooterLogo() {
  return (
    <Link
      href="/"
      className="ev-footer-logo"
      aria-label="Eventous home"
    >
      <svg
        width="46"
        height="46"
        viewBox="4 4 32 32"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="32"
          height="32"
          rx="9"
          fill="#1e293b"
        />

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

export default function Footer() {
  return (
    <footer className={`${font.className} ev-footer`}>

      <div className="ev-footer-container">

        {/* Brand */}

        <div className="ev-footer-brand">

          <FooterLogo />

          <p>
            Discover, book and enjoy events that are
            worth remembering.
          </p>

        </div>

        {/* Explore */}

        <div className="ev-footer-column">

          <h3>Explore</h3>

          <Link href="/">Home</Link>

          <Link href="/events">All events</Link>

          <Link href="/about">About us</Link>

          <Link href="/contact">Contact</Link>

        </div>

        {/* Information */}

        <div className="ev-footer-column">

          <h3>Information</h3>

          <Link href="/terms">
            Terms and conditions
          </Link>

          <Link href="/booking">
            Book tickets
          </Link>

          <Link href="/contact">
            Booking support
          </Link>

        </div>

        {/* Contact */}

        <div className="ev-footer-column">

          <h3>Get in touch</h3>

          <Link href="/contact">
  <Icon name="mail" />
  Contact Us
</Link>

          <span>
            <Icon name="pin" />
            Pakistan
          </span>

        </div>

      </div>

      {/* Copyright */}

      <div className="ev-footer-bottom">

        <p>
          © 2026 Eventous. All rights reserved.
        </p>

      </div>

    </footer>
  );
}