"use client";
import { useState } from "react";

export default function WaitlistForm() {
  const [form, setForm] = useState({ name: "", email: "", role: "caregiver", city: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div
        className="rounded-2xl p-10 text-center"
        style={{ backgroundColor: "#f0faf3", border: "1px solid #e8f5ed" }}
      >
        <div className="text-4xl mb-4">🌼</div>
        <h3 className="text-xl font-bold mb-3" style={{ color: "#1c3829" }}>You&apos;re on the list!</h3>
        <p className="text-base opacity-70">
          We&apos;ll be in touch when there&apos;s something worth sharing. Thank you for believing in Karuna.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-sm font-medium mb-1.5 block" style={{ color: "#1c3829" }}>
          Your name
        </label>
        <input
          type="text"
          required
          placeholder="e.g. Snehal"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
          style={{
            border: "1.5px solid #d1fae5",
            backgroundColor: "#fdfbf6",
            color: "#1c3829",
          }}
        />
      </div>
      <div>
        <label className="text-sm font-medium mb-1.5 block" style={{ color: "#1c3829" }}>
          Email address
        </label>
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
          style={{
            border: "1.5px solid #d1fae5",
            backgroundColor: "#fdfbf6",
            color: "#1c3829",
          }}
        />
      </div>
      <div>
        <label className="text-sm font-medium mb-1.5 block" style={{ color: "#1c3829" }}>
          I am…
        </label>
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none appearance-none"
          style={{
            border: "1.5px solid #d1fae5",
            backgroundColor: "#fdfbf6",
            color: "#1c3829",
          }}
        >
          <option value="caregiver">An adult child / caregiver</option>
          <option value="parent">An elderly parent or grandparent</option>
          <option value="professional">A professional caregiver</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium mb-1.5 block" style={{ color: "#1c3829" }}>
          City <span className="opacity-40 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Pune, Mumbai, Bangalore"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
          style={{
            border: "1.5px solid #d1fae5",
            backgroundColor: "#fdfbf6",
            color: "#1c3829",
          }}
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3.5 rounded-full font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
        style={{ background: "linear-gradient(135deg, #5c9e6e, #3d6648)" }}
      >
        {status === "loading" ? "Saving your spot…" : "Reserve my spot"}
      </button>

      <p className="text-xs text-center opacity-50" style={{ color: "#4a6b57" }}>
        Your information is secure and will never be shared with third parties.
        We&apos;ll only be in touch when there&apos;s something worth sharing.
      </p>
    </form>
  );
}
