"use client";

import { motion, useReducedMotion } from "motion/react";

const interests = [
  "Full-Stack Web Development",
  "Frontend Engineering",
  "UI/UX Design",
  "Creative Development",
  "Artificial Intelligence",
  "Modern Web Technologies",
];

const educationDetails = [
  {
    label: "DEGREE",
    value: "BICT (Hons)",
  },
  {
    label: "UNIVERSITY",
    value: "University of Sri Jayewardenepura",
  },
  {
    label: "SPECIALIZATION",
    value: "Multimedia Technology",
  },
  {
    label: "CURRENT GPA",
    value: "3.19 / 4.00",
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28 lg:pt-32">
      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10">
        {/* SECTION HEADING */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14 lg:mb-10"
        >
          <motion.h2
            variants={itemVariants}
            className="font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-7xl"
          >
            A Little <span className="text-accent">About Me</span>
          </motion.h2>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col"
          >
            <motion.h3
              variants={itemVariants}
              className="font-heading max-w-3xl text-2xl leading-snug font-semibold sm:text-3xl lg:text-[2.1rem]"
            >
              I'm passionate about creating digital products that bring together thoughtful design,
              functionality and technology.
            </motion.h3>

            <div className="border-border mt-5 flex flex-col gap-4 border-t pt-4">
              <motion.p variants={itemVariants} className="text-muted text-base leading-relaxed">
                I enjoy turning ideas into practical solutions, exploring new technologies and
                finding better ways to solve problems through software.
              </motion.p>

              <motion.p variants={itemVariants} className="text-muted text-base leading-relaxed">
                My interests extend across the development process, from designing intuitive user
                interfaces to building functional applications. I value continuous learning,
                attention to detail and creating experiences that make a meaningful difference.
              </motion.p>
            </div>

            {/* INTERESTS */}
            <motion.div variants={itemVariants} className="mt-12">
              <p className="text-muted mb-5 font-mono text-xs tracking-[0.2em]">INTERESTS</p>

              <div className="flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="border-border text-foreground hover:border-accent hover:text-accent rounded-full border px-4 py-2.5 text-sm transition-colors duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT EDUCATION CARD */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="relative"
          >
            <div className="border-light-card border-border bg-surface-card relative overflow-hidden rounded-3xl border p-7 sm:p-9">
              <span aria-hidden="true" className="border-light-dot" />
              {/* Animated Border Light */}
              {!shouldReduceMotion && (
                <span aria-hidden="true" className="education-border-light" />
              )}
              {/* DECORATIVE GPA */}
              <span
                aria-hidden="true"
                className="text-foreground/[0.08] font-heading pointer-events-none absolute -top-12 right-3 text-[9rem] leading-none font-bold"
              >
                BICT
              </span>

              {/* EDUCATION ICON */}
              <div className="text-accent bg-accent/10 relative mb-7 flex h-11 w-11 items-center justify-center rounded-xl">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                  <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
                  <path d="M22 10v6" />
                </svg>
              </div>

              <p className="text-muted relative mb-4 font-mono text-xs tracking-[0.2em]">
                EDUCATION
              </p>

              <h3 className="font-heading relative mb-8 text-xl leading-snug font-semibold sm:text-2xl">
                Bachelor of Information and Communication Technology (Honours)
              </h3>

              {/* EDUCATION DETAILS */}
              <div className="relative">
                {educationDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="border-border flex flex-col gap-2 border-t py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-muted font-mono text-[10px] tracking-[0.15em]">
                      {detail.label}
                    </span>

                    <span className="text-foreground text-sm font-medium sm:max-w-[65%] sm:text-right">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
