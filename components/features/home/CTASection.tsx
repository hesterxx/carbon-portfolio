import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section id="contact" className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center space-y-6 rounded-2xl border bg-muted/40 p-10 text-center shadow-md">
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
          Interested in working together?
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          Let&apos;s discuss your project goals and build a high-impact digital experience.
        </p>
        <Link href="mailto:hello@example.com">
          <Button className="rounded-xl bg-primary px-6 py-3 text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary/90">
            Get in Touch
          </Button>
        </Link>
      </div>
    </section>
  );
}
