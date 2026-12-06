import type { Metadata } from "next";

export const SITE_URL = "https://preppa.live";
export const HELP_URL = "https://help.preppa.live";

export const SITE_TITLE = "Preppa | Meal Prep, Local Cooks and Food Experiences";
export const SITE_DESCRIPTION =
  "Preppa is a new way to order home-cooked meals from cooks in your neighborhood. We're launching soon, one neighborhood at a time. Leave your email to hear when we open near you.";

export const HELP_DESCRIPTION =
  "Guides for using Preppa, plus our Terms, Privacy Policy, and Cook Agreement.";

/** Metadata for a help.preppa.live page. `path` is the PUBLIC path on the help host
 * ("/faq", not "/help-site/faq"). Next merges metadata shallowly, so openGraph is
 * spelled out in full here rather than relying on the root layout's. */
export function helpMetadata(path: string, title: string, description: string = HELP_DESCRIPTION): Metadata {
  const url = path === "/" ? HELP_URL : `${HELP_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Preppa Help", type: "website" },
    twitter: { card: "summary", title, description },
  };
}
