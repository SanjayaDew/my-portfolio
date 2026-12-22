"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ExternalLink, Play } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectGalleryProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectGallery({ project, onClose }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeMedia = project.gallery[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? project.gallery.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === project.gallery.length - 1 ? 0 : current + 1));
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goToPrevious();
      if (event.key === "ArrowRight") goToNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, project.gallery.length]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-md sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          onClick={(event) => event.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-gallery-title"
          className="border-border bg-surface my-auto w-full max-w-6xl overflow-hidden rounded-2xl border"
        >
          {/* Header */}
          <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-7">
            <div>
              <p className="text-accent mb-1 font-mono text-xs tracking-widest">PROJECT DETAILS</p>

              <h2
                id="project-gallery-title"
                className="font-heading text-foreground text-xl font-semibold sm:text-2xl"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="border-border text-muted hover:border-accent hover:text-accent rounded-full border p-2 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            {/* Media Viewer */}
            <div className="border-border min-w-0 border-b p-4 sm:p-6 lg:border-r lg:border-b-0">
              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-black">
                {activeMedia?.type === "image" ? (
                  <Image
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain"
                  />
                ) : activeMedia?.type === "video" ? (
                  <video
                    key={activeMedia.src}
                    src={activeMedia.src}
                    controls
                    playsInline
                    className="h-full w-full object-contain"
                  >
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <p className="text-muted text-sm">No media available.</p>
                )}

                {project.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goToPrevious}
                      aria-label="Previous media"
                      className="hover:bg-accent hover:text-background absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-md"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={goToNext}
                      aria-label="Next media"
                      className="hover:bg-accent hover:text-background absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-md"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Media Thumbnails */}
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {project.gallery.map((media, index) => (
                  <button
                    key={media.src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View media ${index + 1}`}
                    aria-pressed={activeIndex === index}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-black transition-colors ${
                      activeIndex === index
                        ? "border-accent"
                        : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    {media.type === "image" ? (
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-accent flex h-full items-center justify-center">
                        <Play size={22} />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Information */}
            <div className="max-h-[65vh] overflow-y-auto p-5 sm:p-7 lg:max-h-[75vh]">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="bg-accent/10 text-accent rounded-full px-3 py-1 text-xs font-medium">
                  {project.category}
                </span>

                <span className="text-muted text-xs">
                  {project.type} · {project.year}
                </span>
              </div>

              <p className="text-muted text-sm leading-7">{project.description}</p>

              {/* Features */}
              <div className="mt-7">
                <h3 className="font-heading mb-3 text-lg font-semibold">Key Features</h3>

                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="text-muted flex items-start gap-3 text-sm">
                      <span className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contributions */}
              {project.contributions && (
                <div className="mt-7">
                  <h3 className="font-heading mb-3 text-lg font-semibold">My Contributions</h3>

                  <ul className="space-y-2">
                    {project.contributions.map((item) => (
                      <li key={item} className="text-muted flex items-start gap-3 text-sm">
                        <span className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="mt-7">
                <h3 className="font-heading mb-3 text-lg font-semibold">Technologies</h3>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border-border text-muted rounded-md border px-3 py-1.5 text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* External Links */}
              {project.links.length > 0 && (
                <div className="border-border mt-8 flex flex-wrap gap-3 border-t pt-6">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-accent text-background inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-transform hover:-translate-y-1"
                    >
                      {link.label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
