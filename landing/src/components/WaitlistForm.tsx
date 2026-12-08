"use client";

import { useState } from "react";
import { Icon } from "./Icon";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The page's primary action — pre-launch email capture. Posts to /api/subscribe,
 * which inserts into the real `waitlist` table server-side and sends a best-effort
 * confirmation email (once RESEND_API_KEY is set). ZIP is optional. Never fakes
 * success. Tone restyles it for the light body, the orange hero, or a dark video. */
export function WaitlistForm({
  tone = "light",
  cta = "Join the waitlist",
}: {
  tone?: "light" | "onOrange" | "onDark" | "hero";
  cta?: string;
}) {
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), zip: zip.trim() }),
      });
      const json = await res.json().catch(() => ({ ok: false }));
      setStatus(res.ok && json.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const onOrange = tone === "onOrange";
  const onDark = tone === "onDark";
  const hero = tone === "hero";
  const inputCls = onOrange
    ? "bg-cream text-ink placeholder:text-ink/45 border-transparent focus:border-ink"
    : onDark
      ? "bg-white/95 text-ink placeholder:text-ink/45 border-transparent focus:border-orange"
      : hero
        ? "bg-white text-ink placeholder:text-ink/45 border-transparent focus:border-[color:var(--hero-brand)]"
        : "bg-white text-ink placeholder:text-ink-soft border-ink-soft/70 focus:border-orange";
  const btnCls = onOrange
    ? "bg-ink text-cream hover:bg-ember"
    : onDark
      ? "bg-orange text-white hover:bg-orange-deep shadow-[0_10px_30px_rgba(242,107,29,.45)]"
      : hero
        ? "bg-[var(--hero-brand)] text-white hover:opacity-90 shadow-[0_10px_28px_rgba(242,107,29,.38)]"
        : "bg-[#C2410C] text-white shadow-[0_10px_26px_rgba(242,107,29,.32)]";

  if (status === "done") {
    return (
      <div
        role="status"
        className={`max-w-md rounded-2xl px-5 py-4 ${onOrange ? "bg-ink" : onDark ? "bg-white/10 border border-white/20 backdrop-blur-sm" : hero ? "border backdrop-blur-sm" : "bg-green-soft border border-green/30"}`}
        style={hero ? { background: "var(--hero-panel)", borderColor: "var(--hero-panel-border)" } : undefined}
      >
        <p
          className={`inline-flex items-center gap-2 text-[15px] font-bold ${onOrange ? "text-cream" : onDark ? "text-acid" : hero ? "" : "text-green"}`}
          style={hero ? { color: "var(--hero-brand)" } : undefined}
        >
          <Icon name="check" size={17} /> You&rsquo;re on the list.
        </p>
        <p
          className={`mt-1 text-sm ${onOrange ? "text-cream/80" : onDark ? "text-white/80" : hero ? "" : "text-ink-2"}`}
          style={hero ? { color: "var(--hero-text-soft)" } : undefined}
        >
          We&rsquo;ll keep you posted as Preppa reaches your neighborhood.
        </p>
      </div>
    );
  }

  // @container: narrower than 28rem the fields stack (email, then ZIP + button); at 28rem and up they sit in one row.
  return (
    <form onSubmit={onSubmit} className="@container w-full max-w-[34rem]">
      <div className="grid grid-cols-[8rem_1fr] items-end gap-2.5 @md:flex @md:flex-row">
        <label className="col-span-2 block @md:flex-1 @md:min-w-0">
          <span className={`mb-1.5 block text-sm font-bold ${onOrange ? "text-ink" : onDark ? "text-white" : "text-ink-2"}`}>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status === "error"}
          className={`h-14 w-full px-4 rounded-xl border-2 text-base font-medium outline-none transition-colors ${inputCls} ${status === "error" ? "!border-ember" : ""}`}
        />
        </label>
        <label className="block min-w-0 @md:w-32">
          <span className={`mb-1.5 block text-sm font-bold ${onOrange ? "text-ink" : onDark ? "text-white" : "text-ink-2"}`}>ZIP (optional)</span>
        <input
          type="text"
          name="zip"
          autoComplete="postal-code"
          inputMode="numeric"
          placeholder="ZIP"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          className={`h-14 w-full min-w-0 px-4 rounded-xl border-2 text-base font-medium outline-none transition-colors ${inputCls}`}
        />
        </label>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`h-14 px-4 @md:px-6 rounded-xl font-bold @md:shrink-0 transition-all hover:-translate-y-0.5 disabled:opacity-60 ${btnCls}`}
        >
          {status === "submitting" ? "Joining…" : cta}
        </button>
      </div>
      {status === "error" ? (
        <p
          role="alert"
          className={`mt-2 text-sm font-bold ${onOrange ? "text-ink" : onDark ? "text-acid" : hero ? "" : "text-orange-press"}`}
          style={hero ? { color: "var(--hero-accent)" } : undefined}
        >
          Enter a valid email and try again.
        </p>
      ) : (
        <p
          className={`mt-2 text-sm font-semibold ${onOrange ? "text-ink/80" : onDark ? "text-white/70" : hero ? "" : "text-ink-soft"}`}
          style={hero ? { color: "var(--hero-text-mute)" } : undefined}
        >
          No spam. Only emails about your signup and early access.
        </p>
      )}
    </form>
  );
}
