import { featuredProjects } from "@/lib/data";
import { ProjectCard } from "@/components/features/projects/ProjectCard";

export function ProjectsPageSection() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <h1 className="text-center text-2xl font-semibold text-foreground md:text-3xl">
          My Projects
        </h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              githubUrl={project.githubUrl}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
