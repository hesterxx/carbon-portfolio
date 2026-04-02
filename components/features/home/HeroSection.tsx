import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-6xl">
            John Hester Ferrer Carbon
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Full Stack Developer
          </p>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I build fast, scalable web products with thoughtful UI and reliable backend systems.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects">
              <Button
                size="lg"
                className="rounded-xl bg-primary px-6 py-3 text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary/90"
              >
                View Projects
              </Button>
            </Link>
            <Link href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl border-primary px-6 py-3 text-primary transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground"
              >
                Contact Me
              </Button>
            </Link>
          </div>
        </div>
        <div className="mx-auto h-100 w-full max-w-md overflow-hidden rounded-2xl border shadow-md">
          <Image
            src="/profile.jpg"
            alt="Profile"
            width={2000}
            height={2000}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
