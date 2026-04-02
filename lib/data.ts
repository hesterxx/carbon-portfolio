import { Code2, Database, LayoutPanelTop, Palette, Server, Smartphone } from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "#contact" }
];

export const skills = [
  {
    name: "Frontend Development",
    description: "Next.js, React, TypeScript, Tailwind CSS",
    icon: LayoutPanelTop
  },
  {
    name: "Backend Development",
    description: "Node.js, Express, API design, authentication",
    icon: Server
  },
  {
    name: "Database Design",
    description: "PostgreSQL, MongoDB, Prisma, optimization",
    icon: Database
  },
  {
    name: "UI/UX Craft",
    description: "Responsive systems, accessibility, design implementation",
    icon: Palette
  },
  {
    name: "Mobile Friendly Apps",
    description: "Progressive enhancement and mobile-first workflows",
    icon: Smartphone
  },
  {
    name: "Architecture & Quality",
    description: "Scalable structure, testing mindset, maintainable code",
    icon: Code2
  }
];

export const featuredProjects = [
  {
    slug: "final-project-os-3",
    title: "Portfolio Website",
    description: "A personal developer portfolio built with React and Vite for fast development and smooth performance.",
    techStack: ["React", "Vite", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/hesterxx/final-project-os-3",
    imageUrl: "/project1.jpg"
  },
  {
    slug: "apps-dev-act-2",
    title: "Apps Dev Activity 2",
    description: "A React application developed as part of Apps Dev coursework, showcasing component-based development.",
    techStack: ["React", "Vite", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/hesterxx/APPS-DEV-act-2",
    imageUrl: "/project2.jpg"
  },
  {
    slug: "carbon-prelim",
    title: "Carbon Preliminary Project",
    description: "An initial React project exploring component creation and state management with Vite.",
    techStack: ["React", "Vite", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/hesterxx/carbon_prelim",
    imageUrl: "/project3.jpg"
  }
];
