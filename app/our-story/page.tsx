import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story — Karuna",
  description: "Karuna is named after a mother, dedicated to a father, and built for every family navigating the gap between generations and technology.",
};

export default function OurStory() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section style={{ backgroundColor: "#fdfbf6" }}>
        <div className="max-w-3xl mx-auto px-5 py-20 text-center">
          <div className="text-4xl mb-6">🌼</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-5" style={{ color: "#1c3829" }}>
            Built with love. Named with purpose.
          </h1>
          <p className="text-lg leading-relaxed opacity-70">
            Karuna is more than a service. It&apos;s a tribute, a mission, and a promise.
          </p>
        </div>
      </section>

      {/* Name meaning */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-5" style={{ color: "#1c3829" }}>
              What does Karuna mean?
            </h2>
            <p className="text-base leading-relaxed opacity-70 mb-4">
              In Sanskrit, <em>karuna</em> (करुणा) means compassion and empathy. It&apos;s not just a name — it&apos;s the entire philosophy behind this service.
            </p>
            <p className="text-base leading-relaxed opacity-70">
              We named it after our mother. She is exactly the kind of person Karuna is built for: warm, sharp, and full of life — but left behind by a digital world that moves too fast and explains too little.
            </p>
            <p className="text-base leading-relaxed opacity-70 mt-4">
              We built this because we couldn&apos;t always be there to help. We wanted to give her something that could be.
            </p>
          </div>
          <div
            className="rounded-2xl p-10 text-center"
            style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
          >
            <div className="text-5xl font-bold mb-3" style={{ color: "#1c3829" }}>करुणा</div>
            <div className="text-xl font-semibold mb-2" style={{ color: "#5c9e6e" }}>Karuna</div>
            <div className="text-sm opacity-50 mb-4">Sanskrit · noun</div>
            <div className="text-base font-medium" style={{ color: "#1c3829" }}>Compassion. Empathy. Kindness.</div>
            <div className="text-sm opacity-60 mt-2 italic">
              The quality of heart that opens in the presence of suffering
            </div>
          </div>
        </div>
      </section>

      {/* Father dedication */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-3xl mx-auto px-5 py-16 text-center">
          <div className="text-3xl mb-5">🕯️</div>
          <h2 className="text-2xl font-bold mb-5" style={{ color: "#1c3829" }}>In memory of our father.</h2>
          <p className="text-base leading-relaxed opacity-70 max-w-xl mx-auto">
            Karuna is dedicated to our late father, Mr. Vilas Annaji Karanjkar — whose wisdom, strength, and quiet dignity continue to inspire everything we do.
          </p>
          <p className="text-base leading-relaxed opacity-70 max-w-xl mx-auto mt-4">
            He taught us that the measure of a person is how they treat those who need help. We carry that forward in every decision we make.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-3xl mx-auto px-5 py-16">
          <h2 className="text-3xl font-bold mb-5 text-center" style={{ color: "#1c3829" }}>
            This isn&apos;t a startup. It&apos;s a responsibility.
          </h2>
          <div className="text-base leading-relaxed opacity-70 flex flex-col gap-4">
            <p>
              Millions of elderly people across India — and around the world — feel left behind by technology. They watch their children and grandchildren navigate a digital world they can&apos;t quite reach. They feel dependent. Embarrassed. Isolated.
            </p>
            <p>That&apos;s not their failure. That&apos;s ours.</p>
            <p>
              Karuna exists to fix that. Not by making elderly parents learn new things — but by building something that meets them exactly where they are. In their language. At their pace. With patience that never runs out.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ backgroundColor: "#f0faf3" }}>
        <div className="max-w-6xl mx-auto px-5 py-16">
          <h2 className="text-2xl font-bold mb-10 text-center" style={{ color: "#1c3829" }}>
            What we believe.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "❤️",
                title: "Compassionate design",
                body: "Every feature is designed by asking: would this feel natural to someone who has never owned a smartphone? If the answer is no — we go back and rethink it.",
              },
              {
                icon: "🌍",
                title: "Human-centred, not tech-centred",
                body: "We didn't build Karuna to show off technology. We built it to solve a real, painful problem for millions of families.",
              },
              {
                icon: "🔒",
                title: "Privacy as a principle",
                body: "The elderly are among the most vulnerable to digital privacy violations. Karuna treats their data with the same respect we'd want for our own parents.",
              },
              {
                icon: "🌱",
                title: "Accessible for those who need it",
                body: "We will always keep a free tier for families who need it most. Care shouldn't be out of reach.",
              },
              {
                icon: "🤝",
                title: "Consent first",
                body: "Your parent is told what will be shared and agrees before anything starts. This is their service too — not just the caregiver's.",
              },
              {
                icon: "🏡",
                title: "Warmth over cleverness",
                body: "Karuna is not trying to impress anyone. It is trying to help. Patient, warm, and homely — that is the standard everything is held to.",
              },
            ].map((val) => (
              <div
                key={val.title}
                className="rounded-2xl p-6 bg-white"
                style={{ border: "1px solid #e8f5ed" }}
              >
                <div className="text-2xl mb-3">{val.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#1c3829" }}>{val.title}</h3>
                <p className="text-sm leading-relaxed opacity-70">{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section style={{ backgroundColor: "#1c3829" }}>
        <div className="max-w-3xl mx-auto px-5 py-16 text-center">
          <div className="text-4xl opacity-30 mb-4">&ldquo;</div>
          <blockquote className="text-xl font-medium text-white leading-relaxed mb-6">
            Karuna is more than a technology — it&apos;s a bridge between generations. By combining care, privacy, and empathy, we&apos;re giving elderly individuals the independence and dignity they deserve.
          </blockquote>
          <cite className="text-sm opacity-50 text-white not-italic">— The Karuna Team</cite>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#fdfbf6" }}>
        <div className="max-w-6xl mx-auto px-5 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#1c3829" }}>Join the waitlist.</h2>
            <p className="text-base opacity-70">Be first to bring Karuna home to your family.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
            >
              Join the Waitlist
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:opacity-70"
              style={{ border: "1.5px solid #5c9e6e", color: "#1c3829" }}
            >
              Explore Features →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
