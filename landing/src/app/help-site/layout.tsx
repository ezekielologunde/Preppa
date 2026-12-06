import type { Metadata } from "next";
import { HelpShell } from "@/components/HelpShell";
import { HELP_DESCRIPTION } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Preppa Help Center",
    template: "%s",
  },
  description: HELP_DESCRIPTION,
};

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return <HelpShell>{children}</HelpShell>;
}
