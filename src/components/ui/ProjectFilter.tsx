"use client";

import type { ProjectCategory } from "@/types/project";
import { motion } from "motion/react";

export type ProjectFilterValue = "All" | ProjectCategory;

interface ProjectFilterProps {
  categories: ProjectCategory[];
  activeCategory: ProjectFilterValue;
  onChange: (category: ProjectFilterValue) => void;
  projectCounts: Record<string, number>;
}

export default function ProjectFilter({
  categories,
  activeCategory,
  onChange,
  projectCounts,
}: ProjectFilterProps) {
  const filters: ProjectFilterValue[] = ["All", ...categories];

  return (
    <div
      className="flex w-full gap-2 overflow-x-auto pb-3"
      aria-label="Filter projects by category"
    >
      {filters.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ${
              isActive
                ? "border-accent bg-accent text-background font-semibold"
                : "border-border text-muted hover:border-accent/50 hover:text-foreground"
            }`}
          >
            {category}

            <span className={`text-xs ${isActive ? "text-background/70" : "text-muted"}`}>
              {projectCounts[category] ?? 0}
            </span>

            {isActive && (
              <motion.span
                layoutId="active-project-filter"
                className="absolute inset-0 -z-10 rounded-full"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
