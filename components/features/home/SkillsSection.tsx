import { skills } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SkillsSection() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <h2 className="text-center text-2xl font-semibold text-foreground md:text-3xl">
          Skills / Expertise
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <Card
              key={skill.name}
              className="rounded-2xl border shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <CardHeader className="space-y-4">
                <skill.icon className="h-8 w-8 text-primary" />
                <CardTitle className="text-lg font-semibold">{skill.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  {skill.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
