import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
type ProjectCardProps = {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  imageUrl: string;
};

export function ProjectCard({ title, description, techStack, githubUrl, imageUrl }: ProjectCardProps) {
  return (
    <Card className="h-full rounded-2xl border shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      <CardHeader>

        <div className="relative h-40 w-full overflow-hidden rounded-xl">
          <Image
            src={imageUrl}
            alt={`${title} project image`}
            fill
            className="object-cover"
          />
        </div>
        <CardTitle className="pt-4 text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="secondary" className="rounded-lg">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
          <Button className="rounded-xl bg-primary px-6 py-3 text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary/90">
            View Code
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
