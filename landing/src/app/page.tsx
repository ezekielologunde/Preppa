import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Sections } from "@/components/Sections";
import { JoinBar } from "@/components/JoinBar";
import { Footer } from "@/components/Footer";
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
      <Sections />
      <Footer />
      <JoinBar />
    </main>
  );
}
