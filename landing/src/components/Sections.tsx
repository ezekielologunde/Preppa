import { Icon } from "./Icon";
import { WaitlistForm } from "./WaitlistForm";

const APP = "https://app.preppa.live";
// Same gutters and container widths as the hero, so the page reads as one column.
const BOX = "w-full mx-auto max-w-[1180px] xl:max-w-[1320px] min-[1680px]:max-w-[1480px] px-4 min-[360px]:px-6 md:px-8";

// Every step must be true of the shipped app. No counts, ratings or delivery-time promises.
const STEPS = [
  { icon: "search", title: "Find a cook", body: "You’ll browse cooks near you and see who is behind every meal." },
  { icon: "bag", title: "Order what you like", body: "You’ll pick a meal or a weekly plan and pay in the app." },
  { icon: "pin", title: "Pick up or get it delivered", body: "Pickup or delivery, as each cook chooses." },
] as const;

// Taken from the in-app cook application and payment code. Update here if either changes.
const COOK_GETS = [
  "Build your own menu and set your prices",
  "Choose pickup, delivery or both",
  "Pack and deliver your way",
  "Include packaging and delivery costs in your prices",
  "Offer single meals, weekly plans, dining experiences and made-to-order requests",
  "Payouts to your bank through Stripe",
] as const;

const COOK_NEEDS = [
  "A food-handler certificate number",
  "Photos of your fridge and cooking area, to sell food from your kitchen",
  "ID and bank check with Stripe, our payment partner, before you go live",
  "Any permits your area requires for home-cooked food",
] as const;

// Stock photography: never give these a cook name, price or order button.
const DISHES = [
  { src: "/home/jollof.jpg", alt: "Jollof rice with grilled chicken and peppers" },
  { src: "/home/spaghetti.jpg", alt: "A fork twirling spaghetti in tomato sauce" },
  { src: "/home/tacos.jpg", alt: "Crisp birria tacos with lime" },
  { src: "/home/stirring.jpg", alt: "A man in an apron seasoning a pan at home" },
] as const;

const KITCHEN = [
  { src: "/home/cooking.jpg", alt: "A woman chopping potatoes in her kitchen" },
  { src: "/home/packing.jpg", alt: "Hands filling meal containers" },
  { src: "/home/handover.jpg", alt: "A food box being handed over at a front door" },
] as const;

/** Below the hero: how it works, an invitation to cook, and the area notify form. */
export function Sections() {
  return (
    <>
      <section id="how" className="scroll-mt-4 py-16 md:py-24">
        <div className={BOX}>
          <h2 className="lh-title text-[clamp(28px,6vw,48px)]">How Preppa works</h2>
          <div aria-hidden="true" className="lh-fill mt-8 hidden h-1 rounded-full bg-orange md:block" />
          <ol className="mt-10 grid gap-4 md:mt-6 md:grid-cols-3 md:gap-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="lh-reveal rounded-3xl border border-line bg-card p-6" style={{ animationRange: `entry ${i * 15}% entry ${60 + i * 20}%` }}>
                <span className="lh-accent inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange-soft">
                  <Icon name={s.icon} size={22} />
                </span>
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-ink-soft">Step {i + 1}</p>
                <h3 className="mt-1 text-xl font-extrabold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="story" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <h2 className="lh-title text-[clamp(30px,6vw,52px)]">Dinner from a neighbor&rsquo;s kitchen.</h2>
              <p className="lh-sub mt-5 text-[17px] leading-relaxed md:text-[19px]">
                Preppa brings together people who love to cook and people who want a real, home-cooked meal.
                There is no central kitchen. Each cook runs their own: their recipes, their menu, their prices.
              </p>
            </div>
            <div className="lh-photo aspect-[4/3]">
              <img src="/home/table.jpg" width={1200} height={900} loading="lazy" decoding="async" alt="Friends raising glasses over a shared dinner" />
            </div>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-6">
            {DISHES.map((d) => (
              <li key={d.src} className="lh-photo aspect-[4/5]">
                <img src={d.src} width={720} height={900} loading="lazy" decoding="async" alt={d.alt} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="cook" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <div className="rounded-[2rem] bg-ink px-6 py-10 text-cream md:px-12 md:py-14">
            <div className="max-w-[36rem]">
              <h2 className="lh-title !text-cream text-[clamp(26px,5.5vw,42px)]">Your kitchen. Your rules.</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-cream/80">
                Love to cook? Run your own food business on Preppa: your menu, your prices, your packaging, your delivery.
                Apply now to be one of the first kitchens. Every cook is reviewed before they go live.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3 md:gap-5">
              {KITCHEN.map((k) => (
                <li key={k.src} className="lh-photo aspect-[4/3]">
                  <img src={k.src} width={900} height={675} loading="lazy" decoding="async" alt={k.alt} />
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10">
              {[
                { title: "What you get", items: COOK_GETS },
                { title: "What you’ll need", items: COOK_NEEDS },
              ].map((list) => (
                <div key={list.title} className="lh-reveal">
                  <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-cream/80">{list.title}</h3>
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
            <div className="mt-10 max-w-[65ch] border-t border-cream/20 pt-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-cream/80">What it costs</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-cream">
                Buyers pay Preppa&rsquo;s service fee. You pay card processing: 2.9% + 30&cent; of each order total.
              </p>
            </div>
            <a
              href={`${APP}/apply`}
              className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-xl bg-[#C2410C] px-8 text-base font-bold text-white transition-all hover:-translate-y-0.5 md:w-auto"
            >
              Start your application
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
            <WaitlistForm tone="light" cta="Join early access" />
          </div>
        </div>
      </section>
    </>
  );
}
