"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

type TechnologyFilter = "all" | "htmlcss" | "javascript" | "react" | "nextjs";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<TechnologyFilter>("all");

  const projects = [
    {
      title: "DevFolio — Developer Portfolio",
      description:
        "Modern developer portfolio focusing on layout design, color scheme, and interactive elements using Bootstrap 5.",
      image: "/design-system-library.png",
      technologies: ["HTML", "CSS", "Bootstrap"],
      techTags: ["htmlcss"] as TechnologyFilter[],
      demo: "https://kerollisemad.github.io/DevFolio_Bootstrab/",
      github: "https://github.com/KerollisEmad/DevFolio_Bootstrab",
    },
    {
      title: "Weather App",
      description:
        "Real-time weather forecast app using a public API with dynamic DOM updates and location-based data.",
      image: "/weather-dashboard-app-interface.jpg",
      technologies: ["HTML", "CSS", "JavaScript", "API"],
      techTags: ["htmlcss", "javascript"] as TechnologyFilter[],
      demo: "https://kerollisemad.github.io/Weather/",
      github: "https://github.com/KerollisEmad/Weather",
    },
    {
      title: "Bookmarker App",
      description:
        "Bookmark manager app to save and organize favorite sites in a simple table using JavaScript CRUD operations.",
      image: "/design-system-library.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      techTags: ["htmlcss", "javascript"] as TechnologyFilter[],
      demo: "https://kerollisemad.github.io/Bookmarker_JS_CRUDS/",
      github: "https://github.com/KerollisEmad/Bookmarker_JS_CRUDS",
    },
    {
      title: "FreshCard — E-Commerce App",
      description:
        "Full-featured e-commerce application with product filtering, cart management, wishlist, authentication, and online payment integration. Built with a clean API structure and mobile-first design.",
      image: "/modern-ecommerce-interface.png",
      technologies: [
        "React",
        "Tailwind CSS",
        "React Query",
        "Axios",
        "Formik",
        "Yup",
        "Vite",
      ],
      techTags: ["react", "javascript"] as TechnologyFilter[],
      demo: "https://fresh-card-olae.vercel.app",
      github: "https://github.com/KerollisEmad/FreshCard",
    },
    {
      title: "GDG Minia Platform",
      description:
        "Official platform for GDG Minia (Google Developer Groups). Built the full Admin Dashboard managing events, team members, and the MTC module for student enrollment, tracks, and tasks.",
      image: "/task-management-dashboard-ui.jpg",
      technologies: ["React", "TypeScript", "Tailwind CSS", "React Query"],
      techTags: ["react", "javascript"] as TechnologyFilter[],
      demo: "https://gdg-minia.space",
      github: "https://github.com/KerollisEmad",
    },
    {
      title: "Fokir — Portfolio Template",
      description:
        "Personal portfolio template built with pure HTML & CSS. Fully responsive with clean layout and smooth design.",
      image: "/modern-portfolio-website.png",
      technologies: ["HTML", "CSS"],
      techTags: ["htmlcss"] as TechnologyFilter[],
      demo: "https://kerollisemad.github.io/Fokir_Html_Css/",
      github: "https://github.com/KerollisEmad/Fokir_Html_Css",
    },
    {
      title: "Mealify — Restaurant Website",
      description:
        "Responsive restaurant website with dark mode support built using HTML, CSS, and Bootstrap 5.",
      image: "/modern-saas-landing-page.jpg",
      technologies: ["HTML", "CSS", "Bootstrap"],
      techTags: ["htmlcss"] as TechnologyFilter[],
      demo: "https://kerollisemad.github.io/Mealify_Html_Css/",
      github: "https://github.com/KerollisEmad/Mealify_Html_Css",
    },
  ];

  const filters: { label: string; value: TechnologyFilter }[] = [
    { label: "All", value: "all" },
    { label: "HTML/CSS", value: "htmlcss" },
    { label: "JavaScript", value: "javascript" },
    { label: "React", value: "react" },
    { label: "Next.js", value: "nextjs" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.techTags.includes(activeFilter));

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Filter by technology
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                variant={activeFilter === filter.value ? "default" : "outline"}
                onClick={() => setActiveFilter(filter.value)}
                className="rounded-full"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              layout
            >
              <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>

                <CardContent className="flex-1">
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3">
                  <Button asChild className="flex-1 gap-2" size="sm">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="flex-1 gap-2 bg-transparent"
                    size="sm"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
