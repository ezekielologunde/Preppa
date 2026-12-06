import { Icon } from "./Icon";
import { WaitlistForm } from "./WaitlistForm";

const APP = "https://app.preppa.live";
// Same gutters and container widths as the hero, so the page reads as one column.
const BOX = "w-full mx-auto max-w-[1180px] xl:max-w-[1320px] min-[1680px]:max-w-[1480px] px-4 min-[360px]:px-6 md:px-8";

// Every step must be true of the shipped app. No counts, ratings or delivery-time promises.
const STEPS = [
  { icon: "search", title: "Find a cook", body: "Browse cooks near you and see who is behind every meal before you order." },
  { icon: "bag", title: "Order what you like", body: "When ordering opens near you, pick a meal or a weekly plan and pay in the app." },
  { icon: "pin", title: "Pick up or get it delivered", body: "Pickup or delivery, depending on the cook." },
] as const;

/** Below the hero: how it works, an invitation to cook, and the area notify form. */
export function Sections() {
  return (
    <>
      <section id="how" className="scroll-mt-4 py-16 md:py-24">
        <div className={BOX}>
          <h2 className="lh-title text-[clamp(28px,6vw,48px)]">How Preppa works</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-line bg-card p-6">
                <span className="lh-accent inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange-soft">
                  <Icon name={s.icon} size={22} />
                </span>
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-soft">Step {i + 1}</p>
                <h3 className="mt-1 text-xl font-extrabold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className={BOX}>
          <div className="rounded-[2rem] bg-ink px-6 py-10 text-cream md:flex md:items-center md:justify-between md:gap-10 md:px-12 md:py-14">
            <div className="max-w-[36rem]">
              <h2 className="lh-title !text-cream text-[clamp(26px,5.5vw,42px)]">Love to cook? Sell on Preppa.</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-cream/80">
                Apply to open your kitchen. Every cook is reviewed before they go live.
              </p>
            </div>
            <a
              href={APP}
              className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-xl bg-orange px-8 text-base font-bold text-white transition-all hover:-translate-y-0.5 md:mt-0 md:w-auto md:shrink-0"
            >
              Apply to cook
            </a>
          </div>
        </div>
      </section>

      <section id="notify" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <h2 className="lh-title text-[clamp(26px,5.5vw,42px)]">Not in your area yet?</h2>
          <p className="lh-sub mt-3 max-w-[34rem] text-[16px] leading-relaxed">
            We open one neighborhood at a time. Leave your email and ZIP and we&rsquo;ll tell you when Preppa opens near you.
          </p>
          <div className="mt-6">
            <WaitlistForm tone="light" cta="Notify me" />
          </div>
        </div>
      </section>
    </>
  );
}
