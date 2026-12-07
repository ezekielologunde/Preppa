import { NextRequest, NextResponse } from "next/server";
import { siteForHost } from "./src/lib/crawl";

/** One Vercel project, two domains. help.preppa.live and preppa.live are the same
 * deployment; this just routes by hostname so we don't need a second Vercel project
 * for what's really the same small marketing app. Everything under /help-site is the
 * training/legal content — every link inside it uses public paths ("/", "/guides/x",
 * "/legal/y"), which this same rewrite maps back onto /help-site/* on every request,
 * including client-side navigations, so nothing inside those pages needs to know
 * about the /help-site prefix at all. */
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  // siteForHost is the same host parser robots.txt and the sitemap use, so the three agree on case, port and trailing dot.
  if (siteForHost(host) === "help" || host.toLowerCase().startsWith("help.localhost")) {
    const url = req.nextUrl.clone();
    url.pathname = url.pathname === "/" ? "/help-site" : `/help-site${url.pathname}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

/** Never rewrite: /api/* (the support and safety forms post here from the help host),
 * Next internals, and root metadata files (app icon, favicon, robots, sitemap, llms.txt, manifest,
 * Open Graph images). /media/* is still rewritten so public/help-site/media serves on
 * the help host. tests/landing.test.mjs pins this list. */
export const config = {
  matcher: [
    "/((?!api(?:/|$)|_next/|favicon\\.ico$|icon\\d*\\.\\w+$|apple-icon\\d*\\.\\w+$|robots\\.txt$|sitemap\\.xml$|llms(?:-full)?\\.txt$|manifest\\.(?:json|webmanifest)$|opengraph-image|twitter-image).*)",
  ],
};
