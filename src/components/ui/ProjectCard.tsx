"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onClick={() => onSelect(project)}
      className="group border-border bg-surface-card hover:border-accent/50 w-full overflow-hidden rounded-2xl border text-left transition-colors duration-300"
    >
      {/* Project Thumbnail */}
      <div className="bg-surface relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.thumbnail}
          alt={`${project.title} project preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />

        <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md">
          {project.category}
        </span>

        <span className="bg-accent text-background absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={20} />
        </span>
      </div>

      {/* Project Information */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-muted font-mono text-xs tracking-wider">
            PROJECT {String(index + 1).padStart(2, "0")}
          </span>

          <span className="text-muted text-xs">{project.year}</span>
        </div>

        <h3 className="font-heading text-foreground group-hover:text-accent mb-2 text-xl font-semibold transition-colors duration-300 sm:text-2xl">
          {project.title}
        </h3>

        <p className="text-muted mb-5 line-clamp-2 text-sm leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="border-border text-muted rounded-md border px-2.5 py-1 text-xs"
            >
              {technology}
            </span>
          ))}

          {project.technologies.length > 4 && (
            <span className="text-accent px-2 py-1 text-xs">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}
