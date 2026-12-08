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
// The four kinds of offer exist in the shipped app.
const OFFERS = [
  { title: "Single meals", body: "One dish, made by one cook.", src: "/home/jollof.jpg", alt: "Jollof rice with grilled chicken and peppers" },
  { title: "Weekly plans", body: "A cook’s food, week after week.", src: "/home/spaghetti.jpg", alt: "A fork twirling spaghetti in tomato sauce" },
  { title: "Dining experiences", body: "A shared table, hosted by a cook.", src: "/home/table.jpg", alt: "Friends raising glasses over a shared dinner" },
  { title: "Made to order", body: "Ask for something special and get a quote.", src: "/home/tacos.jpg", alt: "Crisp birria tacos with lime" },
] as const;

const RIBBON = ["Home cooked", "Made by neighbors", "Their recipes", "Their prices"] as const;

const FAQS = [
  { q: "Who cooks the food?", a: "Home cooks who run their own kitchens. Every cook is reviewed before they go live." },
  { q: "Is it pickup or delivery?", a: "Each cook chooses pickup, delivery or both." },
  { q: "Who sets the prices?", a: "The cooks do. Buyers also pay Preppa’s service fee." },
  { q: "How do I start cooking on Preppa?", a: "Fill in the cook application. You will need a food-handler certificate number and any permits your area requires." },
  { q: "Will Preppa come to my area?", a: "Join early access and we’ll keep you posted as Preppa reaches your neighborhood." },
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
      <div aria-hidden="true" className="overflow-x-clip bg-ink py-5 text-cream md:py-7">
        <div className="lh-ribbon flex w-max items-center gap-8 whitespace-nowrap md:gap-12">
          {[...RIBBON, ...RIBBON, ...RIBBON].map((word, i) => (
            <span key={i} className="flex items-center gap-8 text-[clamp(26px,5vw,52px)] font-extrabold tracking-tight md:gap-12">
              {word}
              <span className="h-3 w-3 rounded-full bg-orange" />
            </span>
          ))}
        </div>
      </div>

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
            <div className="lh-photo lh-drift aspect-[4/3]">
              <img src="/home/stirring.jpg" width={1200} height={900} loading="lazy" decoding="async" alt="A man in an apron seasoning a pan at home" />
            </div>
          </div>
        </div>
      </section>

      <section id="offers" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <h2 className="lh-title text-[clamp(28px,6vw,48px)]">What cooks can offer</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {OFFERS.map((o, i) => (
              <li key={o.title} className={`lh-reveal ${i % 2 ? "lg:mt-10" : ""}`}>
                <div className="lh-card">
                  <div className="lh-photo lh-drift aspect-[4/5]">
                    <img src={o.src} width={720} height={900} loading="lazy" decoding="async" alt={o.alt} />
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold tracking-tight text-ink">{o.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{o.body}</p>
                </div>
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

      <section id="faq" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={`${BOX} grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14`}>
          <h2 className="lh-title text-[clamp(28px,6vw,48px)]">Good to know</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} name="faq" className="lh-faq lh-reveal rounded-2xl border border-line bg-card px-5">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="lh-plus shrink-0 text-2xl leading-none">+</span>
                </summary>
                <p className="pb-5 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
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
