import Link from "next/link";

export default function Home() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section style={{ backgroundColor: "#fdfbf6" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
              style={{ backgroundColor: "#f0faf3", color: "#3d6648" }}
            >
              🌼 Coming Soon — Join the Waitlist
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: "#1c3829" }}>
              Technology that finally{" "}
              <span style={{ color: "#5c9e6e" }}>feels familiar.</span>
            </h1>
            <p className="text-lg leading-relaxed mb-8 opacity-80">
              Karuna is a family care service on WhatsApp. Your parent chats with one number — by typing, a voice note, or a photo, in their own language. No new app to install.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg"
                style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
              >
                Join the Waitlist
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:opacity-70"
                style={{ color: "#1c3829", border: "1.5px solid #5c9e6e" }}
              >
                See How It Works →
              </Link>
            </div>
          </div>

          {/* Chat demo */}
          <div className="relative">
            <div
              className="rounded-2xl shadow-xl p-5 max-w-sm mx-auto"
              style={{ backgroundColor: "#fff", border: "1px solid #e8f5ed" }}
            >
              <div
                className="flex items-center gap-3 pb-4 mb-4"
                style={{ borderBottom: "1px solid #f0faf3" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                  style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
                >
                  K
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#1c3829" }}>Karuna</div>
                  <div className="text-xs" style={{ color: "#5c9e6e" }}>● Online</div>
                </div>
              </div>
              <div className="flex flex-col gap-3 text-sm">
                {/* Karuna message */}
                <div className="flex justify-start">
                  <div
                    className="rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%]"
                    style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}
                  >
                    Aai, Metformin ची वेळ झाली. 💊
                    <div className="text-xs mt-1 opacity-50">8:00 AM</div>
                  </div>
                </div>
                {/* Parent reply */}
                <div className="flex justify-end">
                  <div
                    className="rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%]"
                    style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)", color: "#fff" }}
                  >
                    🎤 Voice note (0:03)
                    <div className="text-xs mt-1 opacity-70">8:02 AM</div>
                  </div>
                </div>
                {/* Karuna reply */}
                <div className="flex justify-start">
                  <div
                    className="rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%]"
                    style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}
                  >
                    छान! संध्याकाळी 6 ला आठवण करतो. 🙂
                    <div className="text-xs mt-1 opacity-50 italic">(Done! I'll remind you again this evening.)</div>
                    <div className="text-xs mt-1 opacity-50">8:02 AM</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 text-xs text-center opacity-50" style={{ borderTop: "1px solid #f0faf3", color: "#4a6b57" }}>
                Marathi · English · Hindi and more
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1c3829" }}>
            Does this sound familiar?
          </h2>
          <p className="text-lg mb-10 opacity-70">You want to help your parents — but you can&apos;t always be there.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "\"Mum calls me every time she gets an OTP.\"",
              "\"Dad can't remember which tablet to take when.\"",
              "\"She wants to video call the grandkids but can't find the app.\"",
            ].map((quote) => (
              <div
                key={quote}
                className="rounded-2xl p-6 text-base font-medium leading-relaxed"
                style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}
              >
                {quote}
              </div>
            ))}
          </div>
          <p
            className="mt-8 text-lg font-semibold"
            style={{ color: "#5c9e6e" }}
          >
            Karuna can.
          </p>
          <p className="mt-2 text-base leading-relaxed opacity-70 max-w-2xl">
            Karuna sits with your parent on WhatsApp and does what a good child would — sends medicine reminders, answers questions, alerts you when something needs attention, all in the language they prefer.
          </p>
        </div>
      </section>

      {/* For caregivers */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-6xl mx-auto px-5 py-20">
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
            style={{ backgroundColor: "#dcfce7", color: "#3d6648" }}
          >
            For caregivers
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1c3829" }}>
            Set it up in minutes. Stay connected from anywhere.
          </h2>
          <p className="text-base mb-12 opacity-70 max-w-xl">
            You fill in the details. Karuna takes it from there.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: "📋",
                title: "Fill a simple template",
                body: "Choose the language, what to call your parent (e.g. Aai, Appa, Maa), their medicines, doctors, and key contacts.",
              },
              {
                step: "02",
                icon: "✅",
                title: "Your parent agrees",
                body: "Karuna introduces itself on WhatsApp and explains what will be shared. Your parent decides what they're comfortable with.",
              },
              {
                step: "03",
                icon: "🔔",
                title: "You get alerts",
                body: "If a reminder goes unanswered or something needs your attention, you get a gentle alert. No news is good news.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl p-6 bg-white"
                style={{ border: "1px solid #e8f5ed" }}
              >
                <div className="text-xs font-bold opacity-30 mb-3" style={{ color: "#1c3829" }}>{item.step}</div>
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#1c3829" }}>{item.title}</h3>
                <p className="text-sm leading-relaxed opacity-70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features overview */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1c3829" }}>
            One number. Everything connected.
          </h2>
          <p className="text-base mb-12 opacity-70 max-w-xl">
            Your parent chats with Karuna the same way they&apos;d message a family member.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: "💊", title: "Medicine reminders", body: "On time, in their language. They reply to confirm." },
              { icon: "🔔", title: "Family alerts", body: "You hear from Karuna when something needs attention." },
              { icon: "🛒", title: "Grocery help", body: "They ask, Karuna checks with you before anything is ordered." },
              { icon: "👨‍👩‍👧", title: "Care Circle", body: "The whole family can stay informed, from anywhere." },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl p-6"
                style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-sm mb-2" style={{ color: "#1c3829" }}>{f.title}</h3>
                <p className="text-sm leading-relaxed opacity-70">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/features"
              className="text-sm font-semibold hover:opacity-70 transition-opacity"
              style={{ color: "#5c9e6e" }}
            >
              Explore all features →
            </Link>
          </div>
        </div>
      </section>

      {/* Explainer preview */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "#1c3829" }}>
              See it in action.
            </h2>
            <p className="text-base opacity-70 mb-6">
              Watch a short animated walkthrough of how Karuna works — from setup to that first medicine reminder.
            </p>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
            >
              Watch the walkthrough →
            </Link>
          </div>
          <div
            className="flex-1 rounded-2xl overflow-hidden"
            style={{ border: "1px solid #e8f5ed", backgroundColor: "#fff" }}
          >
            {/* Mini preview of scene 1 */}
            <div className="p-6">
              <div className="text-xs font-semibold opacity-50 mb-3 uppercase tracking-widest">Setup takes about 5 minutes</div>
              <div
                className="rounded-xl p-4"
                style={{ backgroundColor: "#f0faf3" }}
              >
                <div className="text-sm font-medium mb-3" style={{ color: "#1c3829" }}>Caregiver template</div>
                <div className="flex flex-col gap-2 text-sm">
                  {[
                    { label: "Call them", value: "Aai" },
                    { label: "Language", value: "Marathi" },
                    { label: "Medicine", value: "Metformin — 8 AM daily" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center">
                      <span className="opacity-50">{row.label}</span>
                      <span
                        className="font-medium text-xs px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: "#dcfce7", color: "#3d6648" }}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs mt-3 opacity-40 italic text-center">🎨 Illustration of a planned service</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section style={{ backgroundColor: "#1c3829" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 text-center">
          <div className="text-3xl mb-4">🌼</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Be among the first families to try Karuna.
          </h2>
          <p className="text-base mb-8 opacity-70 text-white">
            Free during early access. We will always keep a free tier for the families who need it most.
          </p>
          <Link
            href="/waitlist"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:opacity-90 hover:shadow-lg text-base"
            style={{ backgroundColor: "#5c9e6e", color: "#fff" }}
          >
            Join the Waitlist
          </Link>
        </div>
      </section>
    </main>
  );
}
