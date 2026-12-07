import type { Metadata } from "next";

export const SITE_URL = "https://preppa.live";
export const HELP_URL = "https://help.preppa.live";

/** The brand share card (src/app/opengraph-image.tsx). Spelled out because a page that sets its own
 * openGraph replaces the file-based image instead of inheriting it. */
const HELP_SHARE_IMAGE = { url: `${HELP_URL}/opengraph-image?v=1`, width: 1200, height: 630, alt: "Preppa: know who made dinner." };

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
    openGraph: { title, description, url, siteName: "Preppa Help", type: "website", images: [HELP_SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [HELP_SHARE_IMAGE.url] },
  };
}
