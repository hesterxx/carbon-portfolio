import Image from "next/image";

export function AboutHero() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-6xl">
            About Me
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Passionate full stack developer with a love for creating beautiful, functional web applications.
          </p>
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