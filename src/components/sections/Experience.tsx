"use client";

import { motion } from "motion/react";

interface ExperienceItem {
  number: string;
  period: string;
  type: string;
  company: string;
  role: string;
  employmentType: string;
  responsibilities: string[];
}

const experiences: ExperienceItem[] = [
  {
    number: "01",
    period: "2025 — AUG 2026",
    type: "PROFESSIONAL EXPERIENCE",
    company: "SadaLiya Construction",
    role: "Project Coordination & Administrative Support",
    employmentType: "Temporary engagement",
    responsibilities: [
      "Coordinated project activities and site personnel, managed administrative documentation, and communicated with clients and stakeholders.",
      "Supported procurement, material supply, project approvals, and related requirements.",
    ],
  },

  // Add future experiences here.
];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden pt-24 sm:pt-28 sm:pb-8">
      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-accent mb-4 font-mono text-xs tracking-[0.25em] sm:text-sm">
            THE JOURNEY SO FAR
          </p>

          <div className="flex flex-col gap-5">
            <h2 className="font-heading text-foreground text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Learning. Building. Growing
              <span className="text-accent">.</span>
            </h2>

            <p className="text-muted text-sm leading-7">
              Every experience adds a new perspective to the way I create.
            </p>
          </div>
        </motion.div>

        {/* Professional Experiences */}
        <div className="space-y-12">
          {experiences.map((experience) => (
            <div
              key={experience.number}
              className="grid grid-cols-[1fr_20px] gap-x-4 sm:grid-cols-[280px_24px_1fr] sm:gap-x-7 lg:grid-cols-[300px_24px_1fr] lg:gap-x-10"
            >
              {/* Date and Experience Type */}
              <div className="col-start-1 row-start-1">
                <p className="text-foreground text-sm font-medium sm:text-base">
                  {experience.period}
                </p>

                <p className="text-muted mt-4 font-mono text-[10px] tracking-[0.15em] sm:text-xs">
                  {experience.type}
                </p>
              </div>

              {/* Timeline */}
              <div className="relative col-start-2 row-start-1 flex justify-center">
                <span className="border-accent bg-background relative z-10 mt-1.5 h-3 w-3 rounded-full border-2" />

                <span className="bg-border absolute top-4 bottom-0 w-px" />
              </div>

              {/* Experience Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="col-span-2 col-start-1 row-start-2 mt-8 min-w-0 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:mt-0"
              >
                <p className="text-accent mb-5 text-xs font-medium sm:text-sm">
                  {experience.employmentType}
                </p>

                <h3 className="font-heading text-foreground text-2xl font-semibold sm:text-3xl">
                  {experience.company}
                </h3>

                <p className="text-foreground mt-4 text-sm font-medium sm:text-base">
                  {experience.role}
                </p>

                <div className="text-muted mt-7 max-w-3xl space-y-4 text-sm leading-7 sm:text-base">
                  {experience.responsibilities.map((responsibility, index) => (
                    <p key={index}>{responsibility}</p>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
