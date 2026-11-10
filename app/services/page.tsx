import type { Metadata } from "next";
import { ContactCta, SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Services | Lumino AI Studio",
  description: "Scoping, prototypes and production builds of bespoke software.",
};

const services = [
  {
    title: "Scoping",
    text: "We look at the problem, the data and what a good result looks like, and agree on a plan.",
  },
  {
    title: "Prototype",
    text: "A first working version on your own data, for your experts to test and shape.",
  },
  {
    title: "Production build",
    text: "The prototype turned into a dependable tool: tested, documented and handed over with full source code.",
  },
  {
    title: "Team enablement",
    text: "Sessions that help your team maintain and extend the tool, and use AI well in their own work.",
  },
];

export default function Services() {
  return (
    <SiteShell>
      <section className="mb-10">
        <h1 className="text-3xl font-bold mb-4">Services</h1>
        <p className="text-lg text-foreground/70">From first idea to a tool your team uses every day.</p>
      </section>

      <section className="mb-16 grid gap-4 md:grid-cols-2">
        {services.map((s, i) => (
          <div key={s.title} className="rounded-lg border bg-background/70 p-5">
            <div className="text-sm text-foreground/50 mb-1">0{i + 1}</div>
            <h2 className="font-semibold mb-2">{s.title}</h2>
            <p className="text-foreground/70">{s.text}</p>
          </div>
        ))}
      </section>

      <ContactCta />
    </SiteShell>
  );
}
