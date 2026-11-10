import type { Metadata } from "next";
import { ContactCta, SiteShell } from "@/components/site-shell";
import { presentItems } from "@/app/workbench/present";
import { PromptCard } from "@/app/workbench/workbench-client";

export const metadata: Metadata = {
  title: "Work | Lumino AI Studio",
  description: "A selection of tools and apps built by Lumino AI Studio.",
};

export default function Projects() {
  const picks = presentItems();

  return (
    <SiteShell wide>
      <section className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold mb-4">Work</h1>
        <p className="text-lg text-foreground/70">Things I&apos;ve built.</p>
      </section>

      <section className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((it) => (
          <PromptCard key={it.href} item={it} adaptive />
        ))}
      </section>

      <ContactCta />
    </SiteShell>
  );
}
