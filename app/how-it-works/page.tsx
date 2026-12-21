import type { Metadata } from "next";
import Link from "next/link";
import AnimatedExplainer from "@/components/AnimatedExplainer";

export const metadata: Metadata = {
  title: "How It Works — Karuna",
  description: "See how Karuna works: a caregiver fills a template, the parent agrees on WhatsApp, and Karuna takes care of reminders and alerts.",
};

export default function HowItWorks() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section style={{ backgroundColor: "#fdfbf6" }}>
        <div className="max-w-3xl mx-auto px-5 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-5" style={{ color: "#1c3829" }}>
            Just chat. Karuna handles the rest.
          </h1>
          <p className="text-lg leading-relaxed opacity-70">
            No tutorials. No new app. No learning curve. Your parent uses WhatsApp — they already know how. Karuna works inside it.
          </p>
        </div>
      </section>

      {/* 3 steps */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-20">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1c3829" }}>
            It&apos;s as simple as 1, 2, 3.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: "📋",
                title: "Set it up once",
                body: "A son or daughter fills a simple template: the parent's language, what to call them (e.g. Aai, Appa, Maa), their medicines, doctors, and key contacts. Takes about five minutes.",
              },
              {
                step: "02",
                icon: "✅",
                title: "Your parent agrees",
                body: "Karuna introduces itself on WhatsApp and explains what will be shared with the family. Your parent decides what they're comfortable with — nothing starts without their agreement.",
              },
              {
                step: "03",
                icon: "💬",
                title: "Karuna checks in",
                body: "Medicine reminders, gentle check-ins, and family alerts — all on WhatsApp. If something needs attention, the caregiver is told. No separate app to open, ever.",
              },
            ].map((item) => (
              <div key={item.step} className="flex flex-col gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: "#f0faf3" }}
                >
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-bold opacity-30 mb-1" style={{ color: "#1c3829" }}>{item.step}</div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#1c3829" }}>{item.title}</h3>
                  <p className="text-base leading-relaxed opacity-70">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated explainer */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-3xl mx-auto px-5 py-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>
              See it in action.
            </h2>
            <p className="text-base opacity-70">
              A short walkthrough — from setup to that first medicine reminder.
              About 35 seconds.
            </p>
          </div>
          <AnimatedExplainer />
        </div>
      </section>

      {/* Chat examples */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-20">
          <h2 className="text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>
            Real examples.
          </h2>
          <p className="text-base opacity-70 mb-10 max-w-xl">
            Conversations your parent could have with Karuna.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                label: "Medicine reminder",
                messages: [
                  { from: "karuna", text: "Aai, Metformin ची वेळ झाली. 💊", sub: "(Aai, it's time for Metformin.)" },
                  { from: "parent", text: "🎤 Voice note · 0:02" },
                  { from: "karuna", text: "छान! संध्याकाळी 6 ला आठवण करतो. 🙂", sub: "(Done! I'll remind you again this evening.)" },
                ],
              },
              {
                label: "Family alert",
                messages: [
                  { from: "karuna", text: "Good morning! How are you feeling today, Aai? 🌸" },
                  { from: "parent", text: "थकवा जाणवतोय." , sub: "(Feeling a bit tired.)" },
                  { from: "karuna", text: "I've let Snehal know. Rest for a while — I'll check in later." },
                ],
              },
              {
                label: "Grocery with approval",
                messages: [
                  { from: "parent", text: "दूध आण. 🥛", sub: "(Get some milk.)" },
                  { from: "karuna", text: "I'll check with Snehal before placing an order. She'll hear from me now." },
                  { from: "karuna", text: "Snehal approved it! Once you have a delivery service set up, I can place the order." },
                ],
              },
              {
                label: "Asking about a contact",
                messages: [
                  { from: "parent", text: "Dr. Sharma चा नंबर काय आहे?", sub: "(What is Dr. Sharma's number?)" },
                  { from: "karuna", text: "Dr. Sharma — Cardiologist\n📞 +91 98765 43210\n📍 Thane West Clinic, Tues & Fri 11–1 PM" },
                ],
              },
            ].map((ex) => (
              <div
                key={ex.label}
                className="rounded-2xl p-5"
                style={{ backgroundColor: "#fdfbf6", border: "1px solid #e8f5ed" }}
              >
                <div
                  className="text-xs font-semibold uppercase tracking-widest mb-4 opacity-50"
                  style={{ color: "#1c3829" }}
                >
                  {ex.label}
                </div>
                <div className="flex flex-col gap-3">
                  {ex.messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.from === "parent" ? "justify-end" : "justify-start"}`}>
                      <div
                        className="rounded-2xl px-4 py-2.5 text-sm max-w-[85%]"
                        style={
                          msg.from === "parent"
                            ? { background: "linear-gradient(135deg, #5c9e6e, #3d6648)", color: "#fff" }
                            : { backgroundColor: "#f0faf3", color: "#1c3829" }
                        }
                      >
                        <div style={{ whiteSpace: "pre-line" }}>{msg.text}</div>
                        {msg.sub && <div className="text-xs mt-1 opacity-60 italic">{msg.sub}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner caveat */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-3xl mx-auto px-5 py-12 text-center">
          <p className="text-sm leading-relaxed opacity-60" style={{ color: "#1c3829" }}>
            Services like booking cabs, placing orders, or accessing documents will be available as we build partner integrations — these are planned for a later phase and depend on partner and platform approvals.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#1c3829" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-3">Ready to give it a try?</h2>
            <p className="text-base opacity-70 text-white">
              Join the waitlist and be among the first families to experience Karuna.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all hover:opacity-90 whitespace-nowrap"
              style={{ backgroundColor: "#5c9e6e" }}
            >
              Join the Waitlist
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:opacity-70 whitespace-nowrap"
              style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "#fff" }}
            >
              Explore Features →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
