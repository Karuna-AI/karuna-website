"use client";
import { useState, useEffect, useRef } from "react";

const SCENES = [
  {
    id: 1,
    duration: 7000,
    caption: "Scene 1 of 5 — A daughter fills in a simple template",
    title: "Setting up for Aai",
    content: (
      <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
        <div className="text-sm font-semibold mb-1" style={{ color: "#1c3829" }}>
          Caregiver setup template
        </div>
        {[
          { label: "Call them", value: "Aai", delay: 0 },
          { label: "Language", value: "Marathi", delay: 1 },
          { label: "Medicine", value: "Metformin — 8 AM daily", delay: 2 },
        ].map((row) => (
          <div
            key={row.label}
            className="flex justify-between items-center px-4 py-2.5 rounded-xl text-sm"
            style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}
          >
            <span className="opacity-60">{row.label}</span>
            <span className="font-semibold" style={{ color: "#3d6648" }}>{row.value}</span>
          </div>
        ))}
        <div
          className="mt-2 text-center text-xs py-2 rounded-full font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
        >
          ✓ Template saved
        </div>
      </div>
    ),
  },
  {
    id: 2,
    duration: 7000,
    caption: "Scene 2 of 5 — Aai receives a friendly hello and agrees",
    title: "Aai meets Karuna",
    content: (
      <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
        <div
          className="flex items-center gap-3 p-3 rounded-xl"
          style={{ backgroundColor: "#f0faf3" }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
          >K</div>
          <div>
            <div className="text-xs font-semibold" style={{ color: "#1c3829" }}>Karuna</div>
            <div className="text-xs opacity-50">WhatsApp</div>
          </div>
        </div>
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm" style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}>
          नमस्कार Aai! मी Karuna आहे — तुमची काळजी घेण्यासाठी इथे आहे.
          <div className="text-xs mt-1 opacity-50 italic">(Hello Aai! I&apos;m Karuna — here to look after you.)</div>
          <div className="text-xs mt-2 opacity-50">Your daughter Snehal has set me up. Here is what I&apos;ll share with her — please let me know if you&apos;re comfortable.</div>
        </div>
        <div className="flex gap-2">
          <div
            className="flex-1 text-center text-xs py-2 rounded-full font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
          >
            ✓ I agree
          </div>
          <div
            className="flex-1 text-center text-xs py-2 rounded-full font-semibold"
            style={{ border: "1.5px solid #5c9e6e", color: "#3d6648" }}
          >
            Ask a question
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    duration: 7000,
    caption: "Scene 3 of 5 — A Marathi medicine reminder arrives. Aai replies by voice note.",
    title: "Medicine time",
    content: (
      <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm" style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}>
          Aai, Metformin ची वेळ झाली. 💊
          <div className="text-xs mt-1 opacity-50 italic">(Aai, it&apos;s time for Metformin.)</div>
          <div className="text-xs mt-1 opacity-40">8:00 AM</div>
        </div>
        <div className="flex justify-end">
          <div
            className="rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-[85%]"
            style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)", color: "#fff" }}
          >
            🎤 Voice note · 0:03
            <div className="text-xs mt-1 opacity-70">8:02 AM</div>
          </div>
        </div>
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm" style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}>
          छान! संध्याकाळी 6 ला आठवण करतो. 🙂
          <div className="text-xs mt-1 opacity-50 italic">(Done! I&apos;ll remind you again this evening.)</div>
          <div className="text-xs mt-1 opacity-40">8:02 AM</div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    duration: 7000,
    caption: "Scene 4 of 5 — Aai asks for milk. The order needs approval before anything is bought.",
    title: "Grocery with approval",
    content: (
      <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
        <div className="flex justify-end">
          <div
            className="rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-[85%]"
            style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)", color: "#fff" }}
          >
            दूध आण. 🥛
            <div className="text-xs mt-1 opacity-70 italic">(Get some milk.)</div>
          </div>
        </div>
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm" style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}>
          Aai, I&apos;ll check with Snehal before placing an order. She&apos;ll get a message now.
        </div>
        <div
          className="rounded-xl p-3 text-xs"
          style={{ border: "1.5px solid #5c9e6e", backgroundColor: "#f0fdf4" }}
        >
          <div className="font-semibold mb-1" style={{ color: "#1c3829" }}>📲 Alert → Snehal</div>
          <div className="opacity-70">Aai wants milk ordered. Shall I confirm?</div>
          <div className="flex gap-2 mt-2">
            <span
              className="px-3 py-1 rounded-full font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
            >
              Yes, go ahead
            </span>
            <span
              className="px-3 py-1 rounded-full font-semibold"
              style={{ border: "1px solid #5c9e6e", color: "#3d6648" }}
            >
              Not now
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    duration: 7000,
    caption: "Scene 5 of 5 — A reminder goes unanswered. The daughter gets a gentle alert.",
    title: "Gentle alert to caregiver",
    content: (
      <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm" style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}>
          Aai, Metformin ची वेळ झाली. 💊
          <div className="text-xs mt-1 opacity-40">8:00 AM</div>
        </div>
        <div className="text-xs text-center opacity-40 italic py-1">— No reply after 30 minutes —</div>
        <div
          className="rounded-xl p-3 text-sm"
          style={{ border: "1.5px solid #f59e0b", backgroundColor: "#fffbeb" }}
        >
          <div className="font-semibold mb-1" style={{ color: "#92400e" }}>💛 Alert → Snehal</div>
          <div className="text-xs opacity-70" style={{ color: "#78350f" }}>
            Aai hasn&apos;t replied to her 8 AM reminder. Just checking — everything okay?
          </div>
        </div>
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm" style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}>
          No worries — I&apos;ll try again gently later. You can reach Aai directly if needed.
        </div>
      </div>
    ),
  },
];

export default function AnimatedExplainer() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const advance = () => {
    setCurrent((c) => (c + 1) % SCENES.length);
  };

  useEffect(() => {
    if (!playing || prefersReducedMotion) return;
    timerRef.current = setTimeout(() => {
      if (current === SCENES.length - 1) {
        setPlaying(false);
      } else {
        advance();
      }
    }, SCENES[current].duration);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [playing, current, prefersReducedMotion]);

  const handlePlay = () => {
    if (!started) setStarted(true);
    setPlaying(true);
  };

  const handlePause = () => setPlaying(false);

  const handleReplay = () => {
    setCurrent(0);
    setStarted(true);
    setPlaying(true);
  };

  const goToScene = (i: number) => {
    setCurrent(i);
    if (!started) setStarted(true);
  };

  if (prefersReducedMotion) {
    return (
      <div>
        <p className="text-xs opacity-50 italic mb-6">
          Showing all steps at once (reduced-motion preference detected).
        </p>
        <div className="grid md:grid-cols-5 gap-4">
          {SCENES.map((scene) => (
            <div
              key={scene.id}
              className="rounded-2xl p-4"
              style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
            >
              <div className="text-xs font-bold opacity-40 mb-2">{scene.id} / 5</div>
              <div className="text-sm font-semibold mb-3" style={{ color: "#1c3829" }}>{scene.title}</div>
              {scene.content}
              <p className="text-xs mt-3 opacity-50 italic">{scene.caption}</p>
            </div>
          ))}
        </div>
        <p className="text-xs mt-4 opacity-40 text-center italic">🎨 Illustration of a planned service</p>
      </div>
    );
  }

  const scene = SCENES[current];

  return (
    <div>
      {/* Scene display */}
      <div
        className="rounded-2xl p-6 md:p-10 min-h-[380px] flex flex-col items-center justify-center relative"
        style={{ backgroundColor: "#fff", border: "1px solid #e8f5ed" }}
      >
        <div
          className="absolute top-4 right-4 text-xs opacity-30 font-mono"
          style={{ color: "#1c3829" }}
        >
          {current + 1} / {SCENES.length}
        </div>

        <div className="text-sm font-semibold mb-6 text-center" style={{ color: "#5c9e6e" }}>
          {scene.title}
        </div>

        <div className="w-full transition-all duration-300">
          {scene.content}
        </div>

        <p className="text-xs mt-6 opacity-50 text-center italic max-w-xs">
          {scene.caption}
        </p>
      </div>

      {/* Scene dots */}
      <div className="flex items-center justify-center gap-2 mt-5">
        {SCENES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goToScene(i)}
            className="rounded-full transition-all"
            style={{
              width: i === current ? 24 : 8,
              height: 8,
              backgroundColor: i === current ? "#5c9e6e" : "#d1fae5",
            }}
            aria-label={`Go to scene ${i + 1}`}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 mt-4">
        {!playing ? (
          <button
            onClick={handlePlay}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-white text-sm transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
          >
            ▶ {!started ? "Play" : "Resume"}
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-80"
            style={{ backgroundColor: "#f0faf3", color: "#1c3829" }}
          >
            ⏸ Pause
          </button>
        )}
        <button
          onClick={handleReplay}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-80"
          style={{ border: "1.5px solid #5c9e6e", color: "#3d6648" }}
        >
          ↺ Replay
        </button>
      </div>

      <p className="text-xs mt-4 opacity-40 text-center italic">🎨 Illustration of a planned service</p>
    </div>
  );
}
