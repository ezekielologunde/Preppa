import type { Metadata } from "next";
import { helpMetadata } from "@/lib/seo";
import { HelpHome } from "./HelpHome";

// Server wrapper so the (client) Help Center index can export its own metadata.
export const metadata: Metadata = helpMetadata("/", "Preppa Help Center");

export default function Page() {
  return <HelpHome />;
}
