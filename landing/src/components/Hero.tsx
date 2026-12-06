import { LogoMark } from "./LogoMark";
import { WaitlistForm } from "./WaitlistForm";
import { HeroPhotos } from "./HeroPhotos";
import { HeroGlow } from "./HeroGlow";
import { Icon } from "./Icon";

const HELP = "https://help.preppa.live";
const APP = "https://app.preppa.live";
const FOOTER_LINK = "inline-flex min-h-11 min-w-11 items-center justify-center transition-opacity hover:opacity-70";

// Pre-launch: every chip must be true today. No cooks, ratings or live supply are claimed.
const TRUST = [
  { icon: "spark", label: "Launching soon" },
  { icon: "users", label: "One neighborhood at a time" },
  { icon: "check", label: "Cooks apply and are reviewed" },
] as const;

/** Committed warm-dark, photography-led hero. Sample food photography carries the
 * section; one bright-orange accent, Bricolage display, and honest pre-launch copy.
 * Content is fully visible by default — the `lh-rise` entrance is a transform-only enhancement (see globals.css), so it never ships blank. */
export function Hero() {
  return (
    <section id="top" className="lhero relative min-h-dvh overflow-hidden flex flex-col">
      <HeroGlow />
      {/* Header */}
      <header className="relative z-10 max-w-[1180px] w-full mx-auto px-6 md:px-8 pt-6 flex items-center justify-between gap-3">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 font-display font-extrabold text-xl tracking-tight text-ink">
          <LogoMark size={38} /> preppa
        </a>
        <div className="flex items-center gap-3">
          <a href={HELP} className="hidden sm:inline-flex h-11 px-4 items-center rounded-full text-[13px] font-bold text-ink transition-opacity hover:opacity-80">
            Learn
          </a>
          <a href={APP} className="inline-flex h-11 px-2 items-center text-[13px] font-bold text-ink underline underline-offset-4 transition-opacity hover:opacity-70">
            Launch app
          </a>
          <span className="hidden sm:inline-flex">
          <span className="lh-chip">
            <span className="w-[7px] h-[7px] rounded-full animate-pulse" style={{ background: "var(--pink)" }} />
            <span className="uppercase tracking-[0.14em] text-[11px] font-bold">Launching soon</span>
          </span>
          </span>
        </div>
      </header>

      {/* Center content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-[1180px] w-full mx-auto px-6 md:px-8 py-8 md:py-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
          {/* Left — copy + waitlist + trust */}
          <div className="min-w-0">
            <h1 className="lh-title lh-rise text-[clamp(44px,7.4vw,84px)]">
              Know who <span className="lh-accent">made dinner.</span>
            </h1>

            <p className="lh-sub lh-rise mt-6 max-w-[34rem] text-[16px] md:text-[19px] leading-relaxed font-medium" style={{ animationDelay: "0.06s" }}>
              Home-cooked meals from cooks in your neighborhood. Ordering isn&rsquo;t open yet.
              Leave your email and ZIP and we&rsquo;ll tell you when Preppa opens near you.
            </p>

            <div className="lh-rise mt-8" style={{ animationDelay: "0.12s" }}>
              <WaitlistForm tone="light" cta="Get early access" />
            </div>

            <div className="lh-rise mt-8 flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap" style={{ animationDelay: "0.18s" }}>
              {TRUST.map((t) => (
                <span key={t.label} className="lh-chip">
                  <span className="lh-accent inline-flex"><Icon name={t.icon} size={16} /></span>
                  {t.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right — interactive photographic composition (parallax + float + Ken Burns) */}
          <div className="lh-rise" style={{ animationDelay: "0.1s" }}>
            <HeroPhotos />
          </div>
        </div>
      </div>

      {/* Compliance / social strip */}
      <div className="relative z-10 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="max-w-[1180px] w-full mx-auto px-6 md:px-8 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[12px]" style={{ color: "var(--ink-soft)" }}>
          <p>© 2026 Preppa</p>
          <nav className="flex flex-wrap items-center gap-x-3 font-semibold">
            <a href={HELP} className={FOOTER_LINK}>Help</a>
            <a href={`${HELP}/legal/terms`} className={FOOTER_LINK}>Terms</a>
            <a href={`${HELP}/legal/privacy`} className={FOOTER_LINK}>Privacy</a>
            <a href="https://www.instagram.com/preppa.live" target="_blank" rel="noreferrer" className={FOOTER_LINK}>Instagram</a>
            <a href="https://www.tiktok.com/@preppa.live" target="_blank" rel="noreferrer" className={FOOTER_LINK}>TikTok</a>
          </nav>
        </div>
      </div>
    </section>
  );
}
