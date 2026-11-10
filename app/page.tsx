import Link from "next/link";
import { ContactCta, SiteShell } from "@/components/site-shell";

const builds = [
  {
    title: "Optimization and modelling tools",
    text: "Layout, scheduling and dispatch optimizers that turn your engineers' rules of thumb into software that explores thousands of options.",
  },
  {
    title: "Document and data pipelines",
    text: "Extract structured data from messy PDFs, reports and spreadsheets, with checks you can trust and a trail back to the source.",
  },
  {
    title: "Internal tools and dashboards",
    text: "The app your team keeps wishing existed: built around how you work today, not around a generic product.",
  },
  {
    title: "Client-facing apps",
    text: "Calculators, configurators and mobile apps that let your clients see what you can do for them.",
  },
];

const steps = ["Understand", "Prototype", "Build", "Hand over"];

export default function Home() {
  return (
    <SiteShell>
      <section className="py-12 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Lumino AI Studio</h1>
        <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
          Bespoke builds, from rapid prototypes to production tools.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <Link
            href="/contact"
            className="rounded-lg bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 transition-opacity"
          >
            Discuss a project
          </Link>
          <Link
            href="/projects"
            className="rounded-lg border px-6 py-3 font-medium bg-background/60 hover:bg-background transition-colors"
          >
            See my work
          </Link>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold mb-6 border-b pb-2">What I build</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {builds.map((b) => (
            <div key={b.title} className="rounded-lg border bg-background/70 p-5">
              <h3 className="font-semibold mb-2">{b.title}</h3>
              <p className="text-foreground/70">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold mb-6 border-b pb-2">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step}>
              <div className="text-sm text-foreground/50 mb-1">0{i + 1}</div>
              <h3 className="font-semibold">{step}</h3>
            </li>
          ))}
        </ol>
      </section>

      <ContactCta />
    </SiteShell>
  );
}
