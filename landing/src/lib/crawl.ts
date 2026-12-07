// Crawl surface for both public hosts (preppa.live and help.preppa.live), which are one
// Vercel deployment. Everything here is pure (no Next imports, no local value imports) so
// tests/landing.test.mjs can run it directly under node and prove the per-host output.
//
// This file is also the page registry: the sitemap reads it now, and later phases (JSON-LD,
// llms.txt, markdown mirrors) must read it too so nothing drifts. A test compares it with
// the pages that exist on disk.

export type SiteKind = "main" | "help" | "other";

export const MAIN_ORIGIN = "https://preppa.live";
export const HELP_ORIGIN = "https://help.preppa.live";

/** Which public site a Host header belongs to. Anything unknown (Vercel previews,
 * localhost, a stray domain) is "other" and is kept out of search indexes. */
export function siteForHost(host: string | null | undefined): SiteKind {
  const h = (host ?? "").trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  if (h === "preppa.live" || h === "www.preppa.live") return "main";
  if (h === "help.preppa.live") return "help";
  return "other";
}

export type PageKind = "home" | "guide" | "legal" | "support" | "training" | "faq";
export interface PageEntry {
  /** Public path on its own host ("/faq", not "/help-site/faq"). */
  path: string;
  kind: PageKind;
}

export const MAIN_PAGES: readonly PageEntry[] = [{ path: "/", kind: "home" }];

/** Every page under src/app/help-site. Legal pages are listed because they are public and
 * indexable; later phases keep them out of llms files and schema until the owner signs
 * off their wording. */
export const HELP_PAGES: readonly PageEntry[] = [
  { path: "/", kind: "home" },
  { path: "/faq", kind: "faq" },
  { path: "/contact", kind: "support" },
  { path: "/support", kind: "support" },
  { path: "/report-safety", kind: "support" },
  { path: "/training", kind: "training" },
  { path: "/guides/community-guidelines", kind: "guide" },
  { path: "/guides/create-a-meal-plan", kind: "guide" },
  { path: "/guides/how-subscriptions-work", kind: "guide" },
  { path: "/guides/order-and-track", kind: "guide" },
  { path: "/guides/post-your-first-meal", kind: "guide" },
  { path: "/guides/request-a-quote", kind: "guide" },
  { path: "/guides/safety-and-food-standards", kind: "guide" },
  { path: "/guides/set-up-payout", kind: "guide" },
  { path: "/legal/accessibility", kind: "legal" },
  { path: "/legal/allergen-policy", kind: "legal" },
  { path: "/legal/cook-agreement", kind: "legal" },
  { path: "/legal/food-safety", kind: "legal" },
  { path: "/legal/prepper-standards", kind: "legal" },
  { path: "/legal/privacy", kind: "legal" },
  { path: "/legal/refunds-and-cancellations", kind: "legal" },
  { path: "/legal/terms", kind: "legal" },
];

function originFor(kind: SiteKind): string | null {
  return kind === "main" ? MAIN_ORIGIN : kind === "help" ? HELP_ORIGIN : null;
}

/** Absolute URL of a page; "/" is the bare origin, matching the canonical tags. */
export function pageUrl(kind: SiteKind, p: string): string {
  const origin = originFor(kind);
  if (!origin) throw new Error("no public origin for this host");
  return p === "/" ? origin : `${origin}${p}`;
}

// AI crawler policy (owner decisions, 2026-12-06): search and user-triggered fetchers are
// allowed so Preppa can be found and cited; crawlers that exist to collect model training
// data are blocked until the owner decides otherwise. Re-check these names against each
// vendor's documentation before every edit, because vendors rename them.
const AI_SEARCH_AND_USER_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  // xAI (Grok) publishes no official crawler page; these tokens come from third-party bot
  // directories and may not be honoured. Listed so a compliant bot is allowed; server logs are the proof.
  "xAI-SearchBot",
  "GrokBot",
  "xAI-Grok",
  "Grok-DeepSearch",
] as const;
const AI_TRAINING_AGENTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider"] as const;

/** robots.txt body for a host. Unknown hosts get Disallow: / so a preview deployment
 * can never be indexed as a duplicate of production. */
export function robotsTxt(kind: SiteKind): string {
  if (kind === "other") return "User-agent: *\nDisallow: /\n";
  const lines: string[] = [];
  lines.push("User-agent: *", "Disallow: /api/", "Allow: /", "");
  for (const ua of AI_SEARCH_AND_USER_AGENTS) lines.push(`User-agent: ${ua}`, "Disallow: /api/", "Allow: /", "");
  for (const ua of AI_TRAINING_AGENTS) lines.push(`User-agent: ${ua}`, "Disallow: /", "");
  lines.push(`Sitemap: ${pageUrl(kind, "/")}/sitemap.xml`);
  return `${lines.join("\n")}\n`;
}

/** sitemap.xml body for a public host, or null for a host that has none. No lastmod: a
 * made-up date is worse than none, and a real one needs git history Vercel does not give. */
export function sitemapXml(kind: SiteKind): string | null {
  if (kind === "other") return null;
  const pages = kind === "main" ? MAIN_PAGES : HELP_PAGES;
  const urls = pages.map((p) => `  <url><loc>${pageUrl(kind, p.path)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
