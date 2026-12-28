import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Eventous | Discover and Book Events",
  description:
    "Discover, explore, and book amazing events across Pakistan with Eventous.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="eventous-body flex min-h-screen flex-col antialiased" style={{fontFamily:"var(--font-geist-sans), sans-serif"}}>
        <Navbar />

        <div className="eventous-page-content min-w-0 w-full flex-1">
          {children}
        </div>

        <Footer />

      </body>
    </html>
  );
}