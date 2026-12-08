import { Icon } from "./Icon";
import { WaitlistForm } from "./WaitlistForm";

const APP = "https://app.preppa.live";
// Same gutters and container widths as the hero, so the page reads as one column.
const BOX = "w-full mx-auto max-w-[1180px] xl:max-w-[1320px] min-[1680px]:max-w-[1480px] px-4 min-[360px]:px-6 md:px-8";

// Every step must be true of the shipped app. No counts, ratings or delivery-time promises.
const STEPS = [
  { title: "Find a cook", body: "You’ll browse cooks near you and see who is behind every meal.", src: "/home/cooking.jpg", alt: "A woman chopping potatoes in her kitchen" },
  { title: "Order what you like", body: "You’ll pick a meal or a weekly plan and pay in the app.", src: "/home/packing.jpg", alt: "Hands filling meal containers" },
  { title: "Pick up or get it delivered", body: "Pickup or delivery, as each cook chooses.", src: "/home/handover.jpg", alt: "A food box being handed over at a front door" },
] as const;

// Stock photography: never give these a cook name, price or order button.
// The four kinds of offer exist in the shipped app.
const OFFERS = [
  { title: "Single meals", body: "One dish, made by one cook. You’ll choose it and pay in the app.", src: "/home/jollof.jpg", alt: "Jollof rice with grilled chicken and peppers" },
  { title: "Weekly plans", body: "A cook’s food, week after week, so dinner is not a new decision every night.", src: "/home/spaghetti.jpg", alt: "A fork twirling spaghetti in tomato sauce" },
  { title: "Dining experiences", body: "A shared table, hosted by a cook. You’ll book your place.", src: "/home/table.jpg", alt: "Friends raising glasses over a shared dinner" },
  { title: "Made to order", body: "Ask a cook for something special. You’ll get a quote before you decide.", src: "/home/tacos.jpg", alt: "Crisp birria tacos with lime" },
] as const;

const STORY =
  "Preppa brings together people who love to cook and people who want a real, home-cooked meal. There is no central kitchen. Each cook runs their own: their recipes, their menu, their prices.";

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

const FAQS = [
  { q: "Who cooks the food?", a: "Home cooks who run their own kitchens. Every cook is reviewed before they go live." },
  { q: "Is it pickup or delivery?", a: "Each cook chooses pickup, delivery or both." },
  { q: "Who sets the prices?", a: "The cooks do. Buyers also pay Preppa’s service fee." },
  { q: "How do I start cooking on Preppa?", a: "Fill in the cook application. You will need a food-handler certificate number and any permits your area requires." },
  { q: "Will Preppa come to my area?", a: "Join early access and we’ll keep you posted as Preppa reaches your neighborhood." },
] as const;

/** Below the hero: how it works, the story, what cooks can offer, cooking, questions and early access. */
export function Sections() {
  const words = STORY.split(" ");
  return (
    <>
      <section id="how" className="scroll-mt-4 py-16 md:py-24">
        <div className={BOX}>
          <h2 className="lh-title text-center text-[clamp(36px,8vw,88px)]">How Preppa works</h2>
          <ol className="lh-stack mx-auto mt-10 max-w-[60rem] md:mt-14">
            {STEPS.map((s, i) => (
              <li key={s.title} className="lh-step" style={{ "--i": i } as React.CSSProperties}>
                <div className="lh-step-card grid overflow-hidden rounded-[2rem] border-2 border-line-2 bg-card md:h-[24rem] md:grid-cols-2">
                  <div className="order-2 flex flex-col justify-center p-6 md:order-1 md:p-10">
                    <span aria-hidden="true" className="lh-accent text-[clamp(52px,9vw,104px)] font-extrabold leading-none tracking-tight">{i + 1}</span>
                    <h3 className="lh-title mt-3 text-[clamp(24px,3.4vw,38px)]">{s.title}</h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{s.body}</p>
                  </div>
                  <div className="order-1 aspect-[4/3] md:order-2 md:aspect-auto md:h-full">
                    <img className="h-full w-full object-cover" src={s.src} width={900} height={675} loading="lazy" decoding="async" alt={s.alt} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="story" className="scroll-mt-4 py-12 md:py-24">
        <div className={`${BOX} text-center`}>
          <h2 className="lh-title text-[clamp(32px,6.5vw,68px)]">Dinner from a neighbor&rsquo;s kitchen.</h2>
          <p className="lh-lit mx-auto mt-8 max-w-[46rem] text-[clamp(22px,3.2vw,34px)] font-bold leading-snug text-ink">
            {words.map((word, i) => (
              <span key={i} style={{ animationRange: `cover ${14 + (i / words.length) * 30}% cover ${20 + (i / words.length) * 30}%` }}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section id="offers" className="scroll-mt-4 py-16 md:py-24">
        <div className={BOX}>
          <h2 className="lh-title text-center text-[clamp(32px,6.5vw,68px)]">What cooks can offer</h2>
          {/* Radio tabs: they work without scripts and with the arrow keys. */}
          <fieldset className="lh-pick mt-8 min-w-0">
            <legend className="sr-only">Choose a kind of offer</legend>
            {OFFERS.map((o, i) => (
              <input key={o.title} type="radio" name="offer" id={`offer-${i}`} defaultChecked={i === 0} className="sr-only" />
            ))}
            <div className="lh-tabs grid grid-cols-2 gap-2 md:flex md:justify-center">
              {OFFERS.map((o, i) => (
                <label key={o.title} htmlFor={`offer-${i}`} className="flex min-h-12 cursor-pointer items-center justify-center rounded-full border-2 border-line-2 px-5 text-center text-[15px] font-bold text-ink transition-colors">
                  {o.title}
                </label>
              ))}
            </div>
            <div className="lh-panels mt-6">
              {OFFERS.map((o) => (
                <div key={o.title} className="lh-panel overflow-hidden rounded-[2rem] bg-orange-soft md:h-[28rem] md:grid-cols-[1.2fr_0.8fr]">
                  <div className="aspect-[4/3] md:aspect-auto md:h-full">
                    <img className="h-full w-full object-cover" src={o.src} width={900} height={675} loading="lazy" decoding="async" alt={o.alt} />
                  </div>
                  <div className="flex flex-col items-start justify-center p-6 md:p-10">
                    <h3 className="lh-title text-[clamp(28px,4vw,46px)]">{o.title}</h3>
                    <p className="mt-4 text-[18px] leading-relaxed text-ink-2">{o.body}</p>
                    <a href="#notify" className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-xl bg-[#C2410C] px-8 text-base font-bold text-white md:w-auto">
                      Join early access
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section id="cook" className="scroll-mt-4 pb-16 md:pb-24">
        <div className={BOX}>
          <div className="rounded-[2rem] bg-ink px-6 py-10 text-cream md:px-12 md:py-14">
            <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h2 className="lh-title !text-cream text-[clamp(32px,6vw,64px)]">Your kitchen. Your rules.</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-cream/80">
                  Love to cook? Run your own food business on Preppa: your menu, your prices, your packaging, your delivery.
                  Apply now to be one of the first kitchens. Every cook is reviewed before they go live.
                </p>
              </div>
              <div className="lh-photo lh-drift aspect-[4/3]">
                <img src="/home/stirring.jpg" width={1200} height={900} loading="lazy" decoding="async" alt="A man in an apron seasoning a pan at home" />
              </div>
            </div>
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
