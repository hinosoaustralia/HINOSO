"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

/** Email-only waitlist form. Posts to /api/waitlist (Sender.net when its key is set in Vercel). */
export default function WaitlistForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const dark = tone === "dark";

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
        setMessage(
          (data?.error ?? "Something went wrong. Please try again.") +
            (data?.reason ? ` (${data.reason})` : "")
        );
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.p
          key="done"
          role="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "m-0 max-w-[520px] border px-5 py-4",
            dark ? "border-bone/25 text-bone" : "border-stone-line"
          )}
        >
          Thank you. You are on the list. We will write when there is something worth showing, and
          not before.
        </motion.p>
      ) : (
        <motion.form
          key="form"
          exit={{ opacity: 0, y: -8 }}
          onSubmit={onSubmit}
          className="flex max-w-[520px] flex-wrap gap-3"
          noValidate
        >
          <label
            htmlFor={`email-${tone}`}
            className={cn("basis-full text-sm", dark ? "text-bone/70" : "text-ink-soft")}
          >
            Join the waitlist for first access and the founder price
          </label>
          <input
            id={`email-${tone}`}
            type="email"
            required
            autoComplete="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              "min-h-[48px] flex-[1_1_240px] rounded-none border px-4 outline-none transition-colors",
              dark
                ? "border-bone/30 bg-white/[0.04] text-bone placeholder:text-bone/45 focus:border-bone/70"
                : "border-[#A9A49B] bg-white text-charcoal focus:border-charcoal"
            )}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className={cn(
              "group relative min-h-[48px] cursor-pointer overflow-hidden border-0 px-7 tracking-[0.06em] transition-colors disabled:opacity-60",
              dark ? "bg-bone text-charcoal hover:bg-white" : "bg-charcoal text-bone hover:bg-[#111111]"
            )}
          >
            {status === "loading" ? "Joining…" : "Join the waitlist"}
          </button>
          <div aria-live="polite" className="basis-full">
            {status === "error" && (
              <p className={cn("m-0 text-sm", dark ? "text-bone/70" : "text-ink-soft")}>{message}</p>
            )}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
