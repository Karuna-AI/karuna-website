import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1c3829", color: "#d1fae5" }}>
      <div className="max-w-6xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-xl font-bold text-white mb-3">🌼 Karuna</div>
            <p className="text-sm leading-relaxed opacity-80 max-w-xs">
              A family care service on WhatsApp for elderly parents in India.
              Set up by their son or daughter in minutes.
            </p>
            <p className="text-xs mt-4 opacity-50">
              Services depend on partner and platform approvals.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest opacity-50 mb-4">Pages</div>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <Link href="/" className="hover:opacity-100 transition-opacity">Home</Link>
              <Link href="/how-it-works" className="hover:opacity-100 transition-opacity">How It Works</Link>
              <Link href="/features" className="hover:opacity-100 transition-opacity">Features</Link>
              <Link href="/our-story" className="hover:opacity-100 transition-opacity">Our Story</Link>
              <Link href="/waitlist" className="hover:opacity-100 transition-opacity">Join Waitlist</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest opacity-50 mb-4">Contact</div>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <a href="mailto:admin@karunaapp.in" className="hover:opacity-100 transition-opacity">admin@karunaapp.in</a>
              <a href="https://instagram.com/karunaapp.in" className="hover:opacity-100 transition-opacity">@karunaapp.in</a>
              <a href="https://github.com/Karuna-AI" className="hover:opacity-100 transition-opacity">GitHub</a>
              <span>+1 (323) 420-7553</span>
            </div>
          </div>
        </div>

        <div className="border-t mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-50">
          <p>🌼 Made with love. Named after a mother. Dedicated to a father. Built for every family.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
