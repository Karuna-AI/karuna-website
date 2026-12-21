"use client";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-green-100"
      style={{ backgroundColor: "rgba(253,251,246,0.96)", backdropFilter: "blur(8px)" }}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight" style={{ color: "#1c3829" }}>
          🌼 Karuna
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: "#1c3829" }}>
          <Link href="/" className="hover:opacity-70 transition-opacity">Home</Link>
          <Link href="/how-it-works" className="hover:opacity-70 transition-opacity">How It Works</Link>
          <Link href="/features" className="hover:opacity-70 transition-opacity">Features</Link>
          <Link href="/our-story" className="hover:opacity-70 transition-opacity">Our Story</Link>
        </div>

        <Link
          href="/waitlist"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-md"
          style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
        >
          Join Waitlist
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ color: "#1c3829" }}
        >
          {open ? (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-green-100 px-5 py-4 flex flex-col gap-4 text-sm font-medium" style={{ backgroundColor: "#fdfbf6", color: "#1c3829" }}>
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/how-it-works" onClick={() => setOpen(false)}>How It Works</Link>
          <Link href="/features" onClick={() => setOpen(false)}>Features</Link>
          <Link href="/our-story" onClick={() => setOpen(false)}>Our Story</Link>
          <Link
            href="/waitlist"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
          >
            Join Waitlist
          </Link>
        </div>
      )}
    </nav>
  );
}
