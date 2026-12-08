import { LogoMark } from "./LogoMark";
import { HeroPhotos } from "./HeroPhotos";
import { HeroGlow } from "./HeroGlow";
import { Icon } from "./Icon";

const HELP = "https://help.preppa.live";
const APP = "https://app.preppa.live";
// Shared content box: gutter 16 below 360, 24 to 767, 32 from 768; container 1180, 1320 from 1280, 1480 from 1680.
const BOX = "w-full mx-auto max-w-[1180px] xl:max-w-[1320px] min-[1680px]:max-w-[1480px] px-4 min-[360px]:px-6 md:px-8";

// Every chip must be true today. No cook counts, ratings or live supply are claimed.
const TRUST = [
  { icon: "spark", label: "Cooks now applying" },
  { icon: "users", label: "Neighborhood by neighborhood" },
  { icon: "check", label: "Cooks apply and are reviewed" },
] as const;

/** Committed warm-dark, photography-led hero. Sample food photography carries the
 * section; one bright-orange accent, Bricolage display, and honest launch copy.
 * Content is fully visible by default — the `lh-rise` entrance is a transform-only enhancement (see globals.css), so it never ships blank. */
export function Hero() {
  return (
    <section id="top" className="lhero relative min-h-svh overflow-hidden flex flex-col">
      <HeroGlow />
      {/* Header */}
      <header className={`relative z-10 ${BOX} pt-6 flex items-center justify-between gap-3`}>
        <a href="#top" className="flex min-h-11 items-center gap-2.5 font-display font-extrabold text-xl tracking-tight text-ink">
          <LogoMark size={38} /> preppa
        </a>
        <div className="flex items-center gap-3">
          <a href={HELP} className="hidden sm:inline-flex h-11 px-4 items-center rounded-full text-sm font-bold text-ink transition-opacity hover:opacity-80">
            Learn
          </a>
          <a href={APP} className="inline-flex h-11 px-2 items-center text-sm font-bold text-ink underline underline-offset-4 transition-opacity hover:opacity-70">
            Log in
          </a>
          <a href="#notify" className="inline-flex h-11 px-5 items-center rounded-full bg-[#C2410C] text-sm font-bold text-white shadow-[0_8px_22px_rgba(242,107,29,.32)] transition-opacity hover:opacity-90">
            <span className="hidden min-[400px]:inline">Join early access</span>
            <span className="min-[400px]:hidden">Join</span>
          </a>
        </div>
      </header>

      {/* Center content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className={`${BOX} py-8 md:py-16 grid md:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center`}>
          {/* Left — copy + waitlist + trust */}
          {/* @container: the headline is sized from this column (cqi), not the viewport, so it never outgrows its box. */}
          <div className="@container min-w-0">
            <h1 className="lh-title lh-rise text-[clamp(40px,15cqi,84px)] xl:text-[clamp(40px,15cqi,96px)] min-[1680px]:text-[clamp(40px,15cqi,104px)]">
              Know who <span className="lh-accent">made dinner.</span>
            </h1>

            <p className="lh-sub lh-rise mt-6 max-w-[34rem] text-[16px] md:text-[19px] leading-relaxed font-medium" style={{ animationDelay: "0.06s" }}>
              Preppa is a marketplace for home cooks. They build their own menus and set their own prices,
              and you see who made your food.
            </p>

            <div className="lh-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "0.12s" }}>
              <a href="#notify" className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-xl bg-[#C2410C] px-8 text-base font-bold text-white shadow-[0_10px_26px_rgba(242,107,29,.32)] transition-all hover:-translate-y-0.5">
                Join early access
              </a>
              <a href="#cook" className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-xl border-2 border-ink/55 px-6 text-base font-bold text-ink transition-colors hover:border-ink">
                Cook with Preppa
              </a>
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
          <div className="lh-rise relative" style={{ animationDelay: "0.1s" }}>
            <HeroPhotos />
            {/* Round kitchen stamp: turns as the page is scrolled. Decoration only. */}
            <svg aria-hidden="true" viewBox="0 0 120 120" className="lh-stamp pointer-events-none absolute -left-3 -top-6 z-10 h-24 w-24 md:-left-10 md:-top-10 md:h-32 md:w-32">
              <circle cx="60" cy="60" r="59" fill="#1E1208" />
              <path id="stamp-ring" d="M60 16a44 44 0 1 1-0.1 0" fill="none" />
              <text fill="#FFEDE4" fontSize="12.5" fontWeight="800">
                <textPath href="#stamp-ring" textLength="272" lengthAdjust="spacing">Home cooked • by neighbors •</textPath>
              </text>
              <circle cx="60" cy="60" r="13" fill="#FF5A24" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
