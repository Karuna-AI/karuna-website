import type { Metadata } from "next";
import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Join the Waitlist — Karuna",
  description: "Be among the first families to try Karuna — a family care service on WhatsApp for elderly parents in India.",
};

export default function Waitlist() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section style={{ backgroundColor: "#fdfbf6" }}>
        <div className="max-w-3xl mx-auto px-5 py-16 text-center">
          <div className="text-4xl mb-5">🌼</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1c3829" }}>
            Be there when Karuna launches.
          </h1>
          <p className="text-lg leading-relaxed opacity-70 mb-2">
            We&apos;re building something we&apos;re very proud of. Join the waitlist and you&apos;ll be among the first to bring Karuna home to your family.
          </p>
          <p className="text-sm opacity-50">Free to try. We&apos;ll always keep a free tier for the families who need it most.</p>
        </div>
      </section>

      {/* Benefits + Form */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-start">
          {/* Benefits */}
          <div>
            <div className="flex flex-col gap-6 mb-10">
              {[
                {
                  icon: "🚀",
                  title: "Early Access",
                  body: "Get access before the public launch and shape what Karuna becomes.",
                },
                {
                  icon: "💬",
                  title: "Shape the product",
                  body: "Your feedback will directly influence what we build. We read every reply.",
                },
                {
                  icon: "🌱",
                  title: "Free to try",
                  body: "We will always keep a free tier for the families who need it most.",
                },
              ].map((b) => (
                <div key={b.title} className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ backgroundColor: "#f0faf3" }}
                  >
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1" style={{ color: "#1c3829" }}>{b.title}</h3>
                    <p className="text-sm leading-relaxed opacity-70">{b.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Who is it for */}
            <div>
              <h3 className="font-bold text-base mb-4" style={{ color: "#1c3829" }}>Who is Karuna for?</h3>
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: "👵",
                    title: "Elderly parents & grandparents",
                    body: "A patient, warm companion on WhatsApp. No new app to learn.",
                  },
                  {
                    icon: "👨‍👩‍👧",
                    title: "Adult children",
                    body: "Peace of mind from anywhere. You set it up and get gentle alerts.",
                  },
                  {
                    icon: "🏥",
                    title: "Professional caregivers",
                    body: "A remote portal that keeps medicines, contacts, and routines in one place.",
                  },
                ].map((who) => (
                  <div
                    key={who.title}
                    className="flex gap-4 p-4 rounded-2xl"
                    style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
                  >
                    <div className="text-2xl">{who.icon}</div>
                    <div>
                      <div className="font-semibold text-sm mb-1" style={{ color: "#1c3829" }}>{who.title}</div>
                      <p className="text-xs leading-relaxed opacity-70">{who.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <div
              className="rounded-2xl p-7"
              style={{ border: "1.5px solid #e8f5ed", backgroundColor: "#fdfbf6" }}
            >
              <h2 className="text-xl font-bold mb-1" style={{ color: "#1c3829" }}>Reserve your spot.</h2>
              <p className="text-sm opacity-60 mb-6">
                We&apos;ll only be in touch when there&apos;s something worth sharing.
              </p>
              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-6xl mx-auto px-5 py-16">
          <h2 className="text-2xl font-bold mb-8 text-center" style={{ color: "#1c3829" }}>Get in touch.</h2>
          <p className="text-base opacity-70 text-center mb-10 max-w-xl mx-auto">
            We welcome questions, feedback, and collaboration. Karuna is a community-driven project and we&apos;d love to hear from you.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: "✉️", label: "EMAIL", value: "admin@karunaapp.in", href: "mailto:admin@karunaapp.in" },
              { icon: "📸", label: "INSTAGRAM", value: "@karunaapp.in", href: "https://instagram.com/karunaapp.in" },
              { icon: "💻", label: "GITHUB", value: "Karuna-AI", href: "https://github.com/Karuna-AI" },
              { icon: "📱", label: "PHONE", value: "+1 (323) 420-7553", href: "tel:+13234207553" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="rounded-2xl p-5 text-center hover:opacity-80 transition-opacity"
                style={{ backgroundColor: "#fff", border: "1px solid #e8f5ed" }}
              >
                <div className="text-2xl mb-2">{c.icon}</div>
                <div className="text-xs font-semibold opacity-40 mb-1 tracking-widest uppercase" style={{ color: "#1c3829" }}>{c.label}</div>
                <div className="text-sm font-medium" style={{ color: "#3d6648" }}>{c.value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer tagline */}
      <section style={{ backgroundColor: "#1c3829" }}>
        <div className="max-w-6xl mx-auto px-5 py-10 text-center">
          <p className="text-white opacity-60 text-sm">
            🌼 Made with love. Named after a mother. Dedicated to a father. Built for every family.
          </p>
        </div>
      </section>
    </main>
  );
}
