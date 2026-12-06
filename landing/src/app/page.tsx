import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Preppa",
    type: "website",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
