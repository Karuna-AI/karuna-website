import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features — Karuna",
  description: "Medicine reminders, family alerts, grocery help, and a caregiver portal — all on WhatsApp. No new app for your parent.",
};

export default function Features() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section style={{ backgroundColor: "#fdfbf6" }}>
        <div className="max-w-3xl mx-auto px-5 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-5" style={{ color: "#1c3829" }}>
            Everything your parent needs.{" "}
            <span style={{ color: "#5c9e6e" }}>Nothing they don&apos;t.</span>
          </h1>
          <p className="text-lg leading-relaxed opacity-70">
            Karuna is built around one idea: elderly parents shouldn&apos;t have to adapt to technology. Technology should adapt to them.
          </p>
        </div>
      </section>

      {/* Feature 1 — Medicine reminders */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold opacity-50 uppercase tracking-widest mb-3">💊 Feature 1</div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>Medicine reminders, in their language.</h2>
            <p className="text-base leading-relaxed opacity-70 mb-6">
              Karuna sends the right reminder at the right time, in the language your parent prefers. They reply by voice note, text, or photo — whichever feels natural. If they don&apos;t reply, you get a gentle alert.
            </p>
            <ul className="flex flex-col gap-2 text-sm" style={{ color: "#4a6b57" }}>
              {["Multiple medicines, different times", "Voice note replies accepted", "Missed-dose alert to caregiver", "Marathi, Hindi, English and more"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "#5c9e6e" }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-2xl p-6"
            style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
          >
            <div className="flex flex-col gap-3 text-sm">
              <div className="rounded-2xl rounded-tl-sm px-4 py-3" style={{ backgroundColor: "#fff", color: "#1c3829" }}>
                Aai, Metformin ची वेळ झाली. 💊
                <div className="text-xs mt-1 opacity-50 italic">(Time for Metformin, Aai.)</div>
              </div>
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]" style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)", color: "#fff" }}>
                  🎤 Voice note · 0:02
                </div>
              </div>
              <div className="rounded-2xl rounded-tl-sm px-4 py-3" style={{ backgroundColor: "#fff", color: "#1c3829" }}>
                छान! 🙂 संध्याकाळी आठवण करतो.
                <div className="text-xs mt-1 opacity-50 italic">(Done! Reminding you again this evening.)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2 — Family alerts */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div
            className="order-2 md:order-1 rounded-2xl p-6"
            style={{ backgroundColor: "#fff", border: "1px solid #e8f5ed" }}
          >
            <div className="text-xs font-semibold opacity-50 mb-3">📲 Alert to Snehal</div>
            <div
              className="rounded-xl p-4 text-sm"
              style={{ border: "1.5px solid #f59e0b", backgroundColor: "#fffbeb" }}
            >
              <div className="font-semibold mb-1" style={{ color: "#92400e" }}>💛 Gentle alert</div>
              <div className="opacity-70" style={{ color: "#78350f" }}>
                Aai hasn&apos;t replied to her 8 AM medicine reminder. Just checking — everything okay?
              </div>
            </div>
            <div className="mt-4 text-xs opacity-50 text-center">You can reply here or call directly.</div>
          </div>
          <div className="order-1 md:order-2">
            <div className="text-xs font-semibold opacity-50 uppercase tracking-widest mb-3">🔔 Feature 2</div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>Stay connected without hovering.</h2>
            <p className="text-base leading-relaxed opacity-70 mb-6">
              Karuna keeps an eye on things so you don&apos;t have to. If a reminder goes unanswered, or your parent mentions feeling unwell, you get a gentle alert. No news is good news.
            </p>
            <ul className="flex flex-col gap-2 text-sm" style={{ color: "#4a6b57" }}>
              {["Missed-reminder alerts", "Wellness check-ins", "Caregiver notified, not alarmed", "Alert only when it matters"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "#5c9e6e" }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Feature 3 — Grocery */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold opacity-50 uppercase tracking-widest mb-3">🛒 Feature 3</div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>Grocery and everyday help.</h2>
            <p className="text-base leading-relaxed opacity-70 mb-6">
              Your parent can ask Karuna for things they need. Karuna checks with you before anything is bought or ordered — nothing happens without approval. Actions involving money always need a family sign-off.
            </p>
            <div
              className="rounded-xl p-4 text-sm"
              style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
            >
              <p className="text-xs opacity-50 mb-2">Coming in a later phase, with the right partners in place</p>
              <ul className="flex flex-col gap-1.5" style={{ color: "#4a6b57" }}>
                {["Grocery requests (approval required)", "Cab booking (with partners)", "Ticket ordering (with partners)"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs">
                    <span style={{ color: "#5c9e6e" }}>→</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div
            className="rounded-2xl p-6"
            style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
          >
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]" style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)", color: "#fff" }}>
                  दूध आण. 🥛
                  <div className="text-xs mt-1 opacity-70 italic">(Get some milk.)</div>
                </div>
              </div>
              <div className="rounded-2xl rounded-tl-sm px-4 py-3" style={{ backgroundColor: "#fff", color: "#1c3829" }}>
                I&apos;ll check with Snehal first. She&apos;ll get a message now.
              </div>
              <div
                className="rounded-xl p-3 text-xs"
                style={{ border: "1.5px solid #5c9e6e", backgroundColor: "#f0fdf4" }}
              >
                <div className="font-semibold mb-1" style={{ color: "#1c3829" }}>📲 Alert → Snehal</div>
                <div className="opacity-70">Aai wants milk. Approve?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 4 — Caregiver portal */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div
            className="order-2 md:order-1 rounded-2xl p-6"
            style={{ backgroundColor: "#fff", border: "1px solid #e8f5ed" }}
          >
            <div className="text-sm font-semibold mb-4" style={{ color: "#1c3829" }}>
              Caregiver portal
            </div>
            <div className="flex flex-col gap-3">
              {[
                { icon: "👨‍⚕️", label: "Doctor", value: "Dr. Sharma — Cardiologist" },
                { icon: "💊", label: "Medicine", value: "Metformin 500mg — 8 AM" },
                { icon: "📞", label: "Emergency", value: "Snehal — +91 98765 43210" },
                { icon: "🌅", label: "Routine", value: "Walk at 7 AM, tea at 8 AM" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between text-sm px-4 py-2.5 rounded-xl"
                  style={{ backgroundColor: "#f0faf3" }}
                >
                  <span className="flex items-center gap-2 opacity-70">
                    <span>{row.icon}</span> {row.label}
                  </span>
                  <span className="font-medium text-xs" style={{ color: "#3d6648" }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-xs opacity-40 text-center">Changes sync to Karuna instantly.</div>
          </div>
          <div className="order-1 md:order-2">
            <div className="text-xs font-semibold opacity-50 uppercase tracking-widest mb-3">👨‍👩‍👧 Feature 4</div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>Stay connected from anywhere.</h2>
            <p className="text-base leading-relaxed opacity-70 mb-6">
              The caregiver portal lets you update everything remotely — medicines, contacts, routines, doctors. The whole family can contribute. Changes sync to Karuna right away.
            </p>
            <ul className="flex flex-col gap-2 text-sm" style={{ color: "#4a6b57" }}>
              {["Update from any device", "Multiple family members", "Instant sync", "Simple template interface"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "#5c9e6e" }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Feature 5 — Privacy */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold opacity-50 uppercase tracking-widest mb-3">🔒 Feature 5</div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>Their personal information stays personal.</h2>
            <p className="text-base leading-relaxed opacity-70 mb-6">
              Karuna never asks for OTPs, PINs, or bank passwords. It is not a general assistant and not a shortcut for financial transactions. Privacy is a principle, not a marketing claim.
            </p>
            <ul className="flex flex-col gap-2 text-sm" style={{ color: "#4a6b57" }}>
              {[
                "Never asks for OTPs, PINs or passwords",
                "Consent-based — parent agrees first",
                "Data shared only with named family members",
                "No ads. No data selling.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "#5c9e6e" }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🔐", title: "Encrypted", body: "Personal data is encrypted. It never leaves without explicit permission." },
              { icon: "✅", title: "Consent-first", body: "Your parent sees and agrees to what will be shared before anything starts." },
              { icon: "👨‍👩‍👧", title: "Family only", body: "Data is shared only with the family members you've named." },
              { icon: "🚫", title: "No OTPs ever", body: "Karuna will never ask for or forward an OTP, PIN, or password." },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl p-4"
                style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
              >
                <div className="text-xl mb-2">{card.icon}</div>
                <div className="font-semibold text-sm mb-1" style={{ color: "#1c3829" }}>{card.title}</div>
                <p className="text-xs leading-relaxed opacity-70">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing note */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-3xl mx-auto px-5 py-12 text-center">
          <p className="text-base leading-relaxed opacity-70" style={{ color: "#1c3829" }}>
            We will always keep a free tier for the families who need it most. Karuna is free during early access.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#1c3829" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Give your parents the care they deserve.</h2>
          <p className="text-base opacity-70 text-white mb-8">
            Join the waitlist today and be first in line when Karuna launches.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "#5c9e6e" }}
            >
              Join the Waitlist
            </Link>
            <Link
              href="/our-story"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:opacity-70"
              style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "#fff" }}
            >
              Our Story →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
