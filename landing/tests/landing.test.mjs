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
