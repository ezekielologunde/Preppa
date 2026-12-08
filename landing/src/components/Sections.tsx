import { Icon } from "./Icon";
import { WaitlistForm } from "./WaitlistForm";

const APP = "https://app.preppa.live";
// Same gutters and container widths as the hero, so the page reads as one column.
const BOX = "w-full mx-auto max-w-[1180px] xl:max-w-[1320px] min-[1680px]:max-w-[1480px] px-4 min-[360px]:px-6 md:px-8";

// Every step must be true of the shipped app. No counts, ratings or delivery-time promises.
const STEPS = [
  { icon: "search", title: "Find a cook", body: "Browse cooks near you and see who is behind every meal before you order." },
  { icon: "bag", title: "Order what you like", body: "You’ll pick a meal or a weekly plan and pay in the app." },
  { icon: "pin", title: "Pick up or get it delivered", body: "Pickup or delivery, depending on the cook." },
] as const;

// Taken from the in-app cook application and payment code. Update here if either changes.
const COOK_GETS = [
  "Your own storefront and menu",
  "You set the price and how many you can make",
  "Sell single meals or weekly plans",
  "Payouts to your bank through Stripe",
] as const;

const COOK_NEEDS = [
  "A food-handler certificate number",
  "Photos of your fridge and cooking area, to sell food from your kitchen",
  "ID and bank check through Stripe before you go live",
  "Any permits your area requires for home-cooked food",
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

      <section id="cook" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <div className="rounded-[2rem] bg-ink px-6 py-10 text-cream md:px-12 md:py-14">
            <div className="max-w-[36rem]">
              <h2 className="lh-title !text-cream text-[clamp(26px,5.5vw,42px)]">Love to cook? Sell on Preppa.</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-cream/80">
                Apply now to be one of the first kitchens. Every cook is reviewed before they go live.
              </p>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
              {[
                { title: "What you get", items: COOK_GETS },
                { title: "What you’ll need", items: COOK_NEEDS },
              ].map((list) => (
                <div key={list.title}>
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-cream/70">{list.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {list.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-cream">
                        <span aria-hidden="true" className="lh-accent mt-0.5 shrink-0">
                          <Icon name="check" size={18} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-[40rem] text-[14px] leading-relaxed text-cream/70">
              Preppa&rsquo;s service fee is paid by the buyer. Card processing, 2.9% + 30&cent; of the order total,
              comes out of your earnings.
            </p>
            <a
              href={APP}
              className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-xl bg-orange px-8 text-base font-bold text-white transition-all hover:-translate-y-0.5 md:w-auto"
            >
              Apply to cook
            </a>
          </div>
        </div>
      </section>

      <section id="notify" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <h2 className="lh-title text-[clamp(26px,5.5vw,42px)]">Want Preppa near you?</h2>
          <p className="lh-sub mt-3 max-w-[34rem] text-[16px] leading-relaxed">
            Join early access and we&rsquo;ll keep you posted as Preppa reaches your neighborhood.
          </p>
          <div className="mt-6">
            <WaitlistForm tone="light" cta="Notify me" />
          </div>
        </div>
      </section>
    </>
  );
}
