import { AboutHero } from "@/components/features/about/AboutHero";
import { AboutDetails } from "@/components/features/about/AboutDetails";
import { SkillsGrid } from "@/components/features/about/SkillsGrid";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutDetails />
      <SkillsGrid />
    </>
  );
}
