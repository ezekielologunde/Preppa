// Dependency-free guards for the landing app: host routing, canonicals, and truthful copy.
// Run with `npm test` (node --test). Uses Next's own matcher compiler so the routing test
// matches what `next build` produces.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const require = createRequire(import.meta.url);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

function middlewareMatcher() {
  const src = read("middleware.ts");
  const m = src.match(/matcher:\s*\[\s*("(?:[^"\\]|\\.)*")/);
  assert.ok(m, "matcher string literal not found in middleware.ts");
  const source = JSON.parse(m[1]);
  const { getMiddlewareMatchers } = require("next/dist/build/analysis/get-page-static-info.js");
  const [compiled] = getMiddlewareMatchers([source], {});
  return new RegExp(compiled.regexp);
}

test("help-host rewrite skips /api and root metadata files", () => {
  const re = middlewareMatcher();
  for (const p of ["/api", "/api/health", "/api/support", "/icon.png", "/favicon.ico", "/apple-icon.png", "/robots.txt", "/sitemap.xml", "/_next/static/chunk.js"]) {
    assert.equal(re.test(p), false, `${p} must not be rewritten`);
  }
});

test("help-host rewrite still covers pages and help media", () => {
  const re = middlewareMatcher();
  for (const p of ["/", "/faq", "/guides/order-and-track", "/legal/terms", "/media/x", "/media/how-preppa-works.mp4"]) {
    assert.equal(re.test(p), true, `${p} must be rewritten under /help-site`);
  }
});

test("root layout sets no canonical or openGraph url", () => {
  const src = read("src/app/layout.tsx");
  const start = src.indexOf("export const metadata");
  const block = src
    .slice(start, src.indexOf("\n};", start))
    .replace(/^\s*\/\/.*$/gm, ""); // code only, not comments
  assert.ok(block.length > 0, "metadata block not found");
  assert.doesNotMatch(block, /canonical/);
  assert.doesNotMatch(block, /\burl:/);
});

test("home page sets the preppa.live canonical", () => {
  const src = read("src/app/page.tsx");
  assert.match(src, /canonical:\s*SITE_URL/);
  assert.match(read("src/lib/seo.ts"), /SITE_URL = "https:\/\/preppa\.live"/);
});

test("every help-site page sets its own help.preppa.live canonical", () => {
  const dir = path.join(ROOT, "src/app/help-site");
  const pages = walk(dir).filter((f) => path.basename(f) === "page.tsx");
  assert.ok(pages.length >= 20, `expected the help pages, found ${pages.length}`);
  for (const f of pages) {
    const rel = path.relative(dir, path.dirname(f)).split(path.sep).join("/");
    const publicPath = rel === "" ? "/" : `/${rel}`;
    const src = fs.readFileSync(f, "utf8");
    const viaHelper = src.includes(`helpMetadata("${publicPath}"`);
    const literal =
      src.includes(`ORIGIN = "https://help.preppa.live"`) && src.includes(`canonical: \`\${ORIGIN}${publicPath}\``);
    assert.ok(viaHelper || literal, `${publicPath} (${path.relative(ROOT, f)}) has no matching canonical`);
  }
});

test("helpMetadata builds an absolute help canonical and a complete openGraph", async () => {
  const { helpMetadata } = await import("../src/lib/seo.ts");
  const md = helpMetadata("/faq", "FAQ");
  assert.equal(md.alternates.canonical, "https://help.preppa.live/faq");
  assert.equal(md.openGraph.url, "https://help.preppa.live/faq");
  for (const k of ["title", "description", "siteName", "type"]) assert.ok(md.openGraph[k], `openGraph.${k} missing`);
  assert.equal(helpMetadata("/", "Help").alternates.canonical, "https://help.preppa.live");
});

test("no false company, cook or verification claims in src", () => {
  const files = walk(path.join(ROOT, "src")).filter((f) => /\.(tsx?|css)$/.test(f));
  for (const f of files) {
    const s = fs.readFileSync(f, "utf8");
    for (const bad of ["Preppa, Inc", "Preppa Inc", "Chef Amara", "ID-verified", "Meal drop", "2.4 mi", "Better than takeout", "in most areas", "Just one email"]) {
      assert.ok(!s.includes(bad), `${path.relative(ROOT, f)} contains "${bad}"`);
    }
  }
});

test("signup inputs use 16px text and offer autofill", () => {
  const s = read("src/components/WaitlistForm.tsx");
  const inputs = s.match(/<input\b[\s\S]*?\/>/g) ?? [];
  assert.equal(inputs.length, 2);
  for (const i of inputs) assert.match(i, /(?<![\w:-])text-base(?![\w-])/, "iOS zooms on focus below 16px");
  assert.match(inputs[0], /autoComplete="email"/);
  assert.match(inputs[1], /autoComplete="postal-code"/);
});

test("page links are at least 44px tap targets", () => {
  const parts = ["Hero", "Sections", "Footer"].map((n) => read(`src/components/${n}.tsx`));
  const links = parts.flatMap((s) => s.match(/<a\s[^>]*>/g) ?? []);
  assert.ok(links.length >= 10, `expected header, section and footer links, found ${links.length}`);
  for (const a of links) assert.match(a, /(?<![\w:-])(?:min-h-11|h-11|h-14)(?![\w-])|FOOTER_LINK/, a);
  assert.match(parts[2], /const FOOTER_LINK = "[^"]*\bmin-h-11\b[^"]*\bmin-w-11\b/);
});

test("the photo hidden on phones is only requested from the sm breakpoint up", () => {
  const s = read("src/components/HeroPhotos.tsx");
  assert.match(s, /<source media="\(min-width: 40rem\)" srcSet="\/hero-curry\.jpg"/);
  assert.doesNotMatch(s, /<img[^>]*src="\/hero-curry\.jpg"/);
});

test("hero headline is the approved one", () => {
  assert.ok(fs.readFileSync(path.join(ROOT, "src/components/Hero.tsx"), "utf8").includes('Know who <span className="lh-accent">made dinner.</span>'));
});

// ---- Crawl surface: robots, sitemap, host routing (SEO Phase A) ----
const crawl = await import("../src/lib/crawl.ts");

test("help-host rewrite also skips llms files, manifest and the share image", () => {
  const re = middlewareMatcher();
  for (const p of ["/llms.txt", "/llms-full.txt", "/manifest.webmanifest", "/opengraph-image", "/opengraph-image-abc123"]) {
    assert.equal(re.test(p), false, `${p} must not be rewritten`);
  }
  // An unrelated page that merely contains the word must still be rewritten.
  assert.equal(re.test("/guides/llms-explained"), true);
});

test("siteForHost maps only the real hosts and rejects lookalikes", () => {
  const k = crawl.siteForHost;
  assert.equal(k("preppa.live"), "main");
  assert.equal(k("PREPPA.LIVE:443"), "main");
  assert.equal(k("www.preppa.live"), "main");
  assert.equal(k("help.preppa.live"), "help");
  for (const h of ["", null, undefined, "localhost:3000", "help.localhost:3000", "preppa-abc123.vercel.app", "preppa.live.evil.com", "xpreppa.live", "app.preppa.live", "help.preppa.live.evil.com"]) {
    assert.equal(k(h), "other", `${h} must not be a public host`);
  }
});

test("registry origins match the canonical constants in seo.ts", () => {
  const seo = read("src/lib/seo.ts");
  assert.ok(seo.includes(`SITE_URL = "${crawl.MAIN_ORIGIN}"`));
  assert.ok(seo.includes(`HELP_URL = "${crawl.HELP_ORIGIN}"`));
});

test("robots.txt is per host and never points at the other host", () => {
  const main = crawl.robotsTxt("main");
  const help = crawl.robotsTxt("help");
  assert.match(main, /^Sitemap: https:\/\/preppa\.live\/sitemap\.xml$/m);
  assert.match(help, /^Sitemap: https:\/\/help\.preppa\.live\/sitemap\.xml$/m);
  assert.ok(!main.includes("help.preppa.live"));
  assert.ok(!help.replace("help.preppa.live", "").includes("preppa.live"));
  for (const body of [main, help]) {
    assert.match(body, /^User-agent: \*\nDisallow: \/api\/\nAllow: \/$/m);
    assert.ok(body.indexOf("Disallow: /api/") < body.indexOf("Allow: /"), "Disallow first for first-match parsers");
    assert.ok(!/^Disallow: \/$/m.test(body.split("\n\n")[0]), "public hosts must not disallow everything for *");
  }
});

test("robots.txt AI policy: search and user bots allowed, training bots blocked", () => {
  const body = crawl.robotsTxt("main");
  const group = (ua) => body.split("\n\n").find((g) => g.startsWith(`User-agent: ${ua}\n`));
  for (const ua of ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "xAI-SearchBot", "GrokBot", "xAI-Grok", "Grok-DeepSearch"]) {
    assert.match(group(ua) ?? "", /\nAllow: \/$/m, `${ua} should be allowed`);
  }
  for (const ua of ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider"]) {
    assert.match(group(ua) ?? "", /\nDisallow: \/$/, `${ua} should be blocked`);
  }
});

test("unknown hosts (previews, localhost) are disallowed and have no sitemap", () => {
  assert.equal(crawl.robotsTxt("other"), "User-agent: *\nDisallow: /\n");
  assert.equal(crawl.sitemapXml("other"), null);
});

test("sitemaps list only their own host, once each, with absolute URLs", () => {
  for (const [kind, origin] of [["main", "https://preppa.live"], ["help", "https://help.preppa.live"]]) {
    const xml = crawl.sitemapXml(kind);
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.ok(locs.length >= 1);
    assert.equal(new Set(locs).size, locs.length, `${kind}: duplicate URL`);
    for (const l of locs) {
      assert.ok(l === origin || l.startsWith(`${origin}/`), `${kind}: ${l} is not on ${origin}`);
      assert.ok(!l.includes("/help-site"), `${kind}: ${l} leaks the internal /help-site prefix`);
      assert.ok(!l.includes("/api"), `${kind}: ${l} must not list an API route`);
    }
    assert.ok(!/<lastmod>/.test(xml), "no invented lastmod");
  }
  assert.deepEqual([...crawl.sitemapXml("main").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), ["https://preppa.live"]);
});

test("the page registry matches the help pages that exist on disk", () => {
  const dir = path.join(ROOT, "src/app/help-site");
  const onDisk = walk(dir)
    .filter((f) => path.basename(f) === "page.tsx")
    .map((f) => path.relative(dir, path.dirname(f)).split(path.sep).join("/"))
    .map((rel) => (rel === "" ? "/" : `/${rel}`))
    .sort();
  assert.deepEqual(crawl.HELP_PAGES.map((p) => p.path).sort(), onDisk);
});

test("the robots and sitemap routes read the Host header and never ship noindex", () => {
  for (const r of ["src/app/robots.txt/route.ts", "src/app/sitemap.xml/route.ts"]) {
    const s = read(r);
    assert.match(s, /req\.headers\.get\("host"\)/);
    assert.match(s, /force-dynamic/);
  }
  for (const f of walk(path.join(ROOT, "src")).filter((f) => /\.(tsx?|css)$/.test(f))) {
    assert.doesNotMatch(fs.readFileSync(f, "utf8"), /noindex/i, `${path.relative(ROOT, f)} must not set noindex`);
  }
});

test("share cards are large images and the app has a manifest and theme colour", () => {
  assert.match(read("src/app/layout.tsx"), /card: "summary_large_image"/);
  assert.match(read("src/lib/seo.ts"), /card: "summary_large_image"/);
  assert.match(read("src/app/layout.tsx"), /themeColor/);
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/manifest.ts")));
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/opengraph-image.tsx")));
});

test("help pages carry the share image themselves (a page-level openGraph replaces the file-based one)", async () => {
  const { helpMetadata } = await import("../src/lib/seo.ts");
  const md = helpMetadata("/faq", "FAQ");
  assert.match(md.openGraph.images[0].url, /^https:\/\/help\.preppa\.live\/opengraph-image\?v=\d+$/);
  assert.equal(md.openGraph.images[0].width, 1200);
  assert.deepEqual(md.twitter.images, [md.openGraph.images[0].url]);
  assert.equal(md.twitter.card, "summary_large_image");
});

test("both hosts send the transport and sniffing headers", () => {
  const s = read("next.config.ts");
  for (const k of ["Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy"]) assert.ok(s.includes(k), k);
  const code = s.split(String.fromCharCode(10)).filter((l) => !l.trim().startsWith("//")).join(" ");
  assert.doesNotMatch(code, /includeSubDomains|preload/, "app.preppa.live is a separate project");
});

test("the main registry matches the root pages on disk", () => {
  const dir = path.join(ROOT, "src/app");
  const skip = (f) => path.relative(dir, f).split(path.sep).some((seg) => seg === "help-site" || seg === "api");
  const onDisk = walk(dir)
    .filter((f) => path.basename(f) === "page.tsx" && !skip(f))
    .map((f) => path.relative(dir, path.dirname(f)).split(path.sep).join("/"))
    .map((rel) => (rel === "" ? "/" : `/${rel}`))
    .sort();
  assert.deepEqual(crawl.MAIN_PAGES.map((p) => p.path).sort(), onDisk);
});

test("middleware and crawl files share one host parser", () => {
  assert.match(read("middleware.ts"), /siteForHost\(host\) === "help"/);
  assert.equal(crawl.siteForHost("HELP.preppa.live."), "help");
});

test("robots and sitemap responses vary on Host", () => {
  for (const r of ["src/app/robots.txt/route.ts", "src/app/sitemap.xml/route.ts"]) assert.match(read(r), /vary: "Host"/);
});
