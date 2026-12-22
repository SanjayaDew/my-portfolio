"use client";

import { motion } from "motion/react";
import type { IconType } from "react-icons";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFigma,
  SiBlender,
  SiUnity,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiExpo,
  SiTailwindcss,
} from "react-icons/si";

import { DiJava, DiCss3, DiPhotoshop, DiIllustrator, DiVisualstudio } from "react-icons/di";

interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

interface SkillCategory {
  number: string;
  title: string;
  description: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Languages I use to build and develop software solutions.",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Java", icon: DiJava, color: "#ED8B00" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
    ],
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Creating responsive interfaces and interactive experiences.",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: DiCss3, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    number: "03",
    title: "Backend Development",
    description: "Building server-side applications and API services.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
    ],
  },
  {
    number: "04",
    title: "Databases",
    description: "Working with relational and NoSQL database systems.",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    number: "05",
    title: "UI/UX & Creative Design",
    description: "Designing interfaces and exploring creative digital media.",
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Photoshop", icon: DiPhotoshop, color: "#31A8FF" },
      { name: "Illustrator", icon: DiIllustrator, color: "#FF9A00" },
      { name: "Blender", icon: SiBlender, color: "#E87D0D" },
      { name: "Unity", icon: SiUnity, color: "#FFFFFF" },
    ],
  },
  {
    number: "06",
    title: "Tools & Platforms",
    description: "Tools that support my development and collaboration workflow.",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "VS Code", icon: DiVisualstudio, color: "#007ACC" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Expo", icon: SiExpo, color: "#FFFFFF" },
    ],
  },
];

function SkillItem({ skill, index }: { skill: Skill; index: number }) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, delay: index * 0.045 }}
      whileHover={{ y: -5, scale: 1.05 }}
      className="group border-border bg-background/60 hover:border-accent/50 hover:bg-surface-card flex min-w-0 flex-col items-center justify-center gap-3 rounded-xl border px-2 py-4 transition-colors duration-300"
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 3 + (index % 3) * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      >
        <Icon
          size={34}
          color={skill.color}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </motion.div>

      <span className="text-muted group-hover:text-foreground text-center text-xs font-medium transition-colors sm:text-sm">
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-accent mb-4 font-mono text-xs tracking-[0.25em] sm:text-sm">
            WHAT I WORK WITH
          </p>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h2 className="font-heading text-foreground max-w-3xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Tools and technologies
              <span className="text-accent"> I explore.</span>
            </h2>

            <p className="text-muted max-w-lg text-sm leading-7 sm:text-base lg:justify-self-end">
              A collection of technologies, tools and creative software I use to turn ideas into
              functional digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => (
            <motion.article
              key={category.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: categoryIndex * 0.08,
              }}
              className="group border-border bg-surface hover:border-accent/40 rounded-2xl border p-5 transition-colors duration-300 sm:p-6"
            >
              {/* Category Header */}
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-foreground text-lg font-semibold sm:text-xl">
                    {category.title}
                  </h3>

                  <p className="text-muted mt-2 text-xs leading-6 sm:text-sm">
                    {category.description}
                  </p>
                </div>

                <span className="text-border group-hover:text-accent/50 text-2xl font-semibold transition-colors duration-300">
                  {category.number}
                </span>
              </div>

              {/* Technology Icons */}
              <div className="grid grid-cols-3 gap-2">
                {category.skills.map((skill, index) => (
                  <SkillItem key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-border mt-12 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-muted text-sm">Always learning. Always building.</p>

          <span className="text-accent font-mono text-xs tracking-widest">
            CONTINUOUSLY EXPLORING NEW TECHNOLOGIES
          </span>
        </motion.div>
      </div>
    </section>
  );
}
