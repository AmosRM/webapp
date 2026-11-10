import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

/* Header, themed background and page container shared by the main pages.
   The background picks its image with the `dark:` class that next-themes
   sets before first paint, so it shows immediately and follows the system
   theme without waiting for JavaScript. */
export function SiteShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <main className="min-h-screen bg-background relative">
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-[url('/images/mountains-light.jpg')] bg-cover bg-center opacity-30 dark:opacity-0" />
        <div className="absolute inset-0 bg-[url('/images/stars-dark.jpg')] bg-cover bg-center opacity-0 dark:opacity-60" />
      </div>

      <div className="relative z-10">
        <SiteHeader />
        <div className={`container mx-auto px-4 pt-24 pb-16 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</div>
      </div>
    </main>
  );
}

export function ContactCta({
  title = "Have a problem worth building for?",
  text,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="text-center border-t pt-12">
      <h2 className="text-2xl font-semibold mb-6">{title}</h2>
      {text && <p className="text-foreground/70 mb-6 max-w-xl mx-auto">{text}</p>}
      <Link
        href="/contact"
        className="inline-block rounded-lg bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 transition-opacity"
      >
        Start a conversation
      </Link>
    </section>
  );
}
