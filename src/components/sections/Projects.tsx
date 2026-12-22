"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/project";

import ProjectCard from "@/components/ui/ProjectCard";
import ProjectFilter, { type ProjectFilterValue } from "@/components/ui/ProjectFilter";
import ProjectGallery from "@/components/ui/ProjectGallery";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilterValue>("All");

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Only display categories that currently have projects.
  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))) as ProjectCategory[],
    [],
  );

  // Calculate project counts for each category.
  const projectCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: projects.length,
    };

    categories.forEach((category) => {
      counts[category] = projects.filter((project) => project.category === category).length;
    });

    return counts;
  }, [categories]);

  // Filter projects.
  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  const closeGallery = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="projects" className="scroll-mt-24 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-accent mb-4 block font-mono text-xs tracking-[0.25em]">
            SELECTED WORK
          </span>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 className="font-heading text-foreground max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">
              Projects that bring <span className="text-accent">ideas to life.</span>
            </h2>

            <p className="text-muted max-w-md text-sm leading-7 sm:text-base">
              A collection of digital products, applications and creative work built through
              development, design and experimentation.
            </p>
          </div>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-10">
          <ProjectFilter
            categories={categories}
            activeCategory={activeCategory}
            onChange={setActiveCategory}
            projectCounts={projectCounts}
          />
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="border-border bg-surface-card flex min-h-52 items-center justify-center rounded-2xl border">
            <p className="text-muted text-sm">No projects available in this category yet.</p>
          </div>
        )}

        {/* Project Details Gallery */}
        <AnimatePresence>
          {selectedProject && <ProjectGallery project={selectedProject} onClose={closeGallery} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
