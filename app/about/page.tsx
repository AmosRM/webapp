import type { Metadata } from "next";
import { ContactCta, SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "About | Lumino AI Studio",
  description: "Amos builds bespoke software for teams with specialist problems.",
};

export default function About() {
  return (
    <SiteShell>
      <section className="mb-10">
        <h1 className="text-3xl font-bold mb-4">Hi, I&apos;m Amos</h1>
        <p className="text-lg text-foreground/80">
          I build bespoke software for teams whose problem is too specific for an off-the-shelf product:
          optimizers for energy projects, pipelines that read difficult documents, and internal tools shaped
          around how a team already works.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">How I work</h2>
        <ul className="list-disc pl-6 space-y-3 text-foreground/80">
          <li>
            <strong>Your expertise leads.</strong> The best tools encode what your specialists already know. I
            spend time with them before writing code.
          </li>
          <li>
            <strong>Show, don&apos;t tell.</strong> You see a working version early and often, not a slide deck.
          </li>
          <li>
            <strong>Fast, without cutting corners.</strong> Modern AI tooling lets me build quickly; testing and
            clear code make sure it lasts.
          </li>
          <li>
            <strong>You own it.</strong> Full source code and documentation, no lock-in.
          </li>
        </ul>
      </section>

      <ContactCta title="Let's talk about your project" />
    </SiteShell>
  );
}
