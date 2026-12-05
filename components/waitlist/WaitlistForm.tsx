"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

/** Email-only waitlist form. Posts to /api/waitlist (Sender.net when its key is set in Vercel). */
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <p className="m-0 max-w-[520px] border border-stone-line px-5 py-4" role="status">
        Thank you. You are on the list. We will write when there is something worth showing, and not before.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-[520px] flex-wrap gap-3" noValidate>
      <label htmlFor="email" className="basis-full text-sm text-ink-soft">
        Join the waitlist for first access and the founder price
      </label>
      <input
        id="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-h-[48px] flex-[1_1_240px] rounded-none border border-[#A9A49B] bg-white px-4 text-charcoal"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="min-h-[48px] cursor-pointer border-0 bg-charcoal px-7 tracking-[0.06em] text-bone transition-colors hover:bg-[#111111] disabled:opacity-60"
      >
        {status === "loading" ? "Joining…" : "Join the waitlist"}
      </button>
      <div aria-live="polite" className="basis-full">
        {status === "error" && <p className="m-0 text-sm text-ink-soft">{message}</p>}
      </div>
    </form>
  );
}
