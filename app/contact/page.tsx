import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | Lumino AI Studio",
  description: "Discuss a bespoke software project.",
};

export default function Contact() {
  return (
    <SiteShell>
      <ContactForm />
    </SiteShell>
  );
}
