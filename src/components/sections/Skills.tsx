"use client";

import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  SiSharp,
  SiSwagger,
  SiFirebase,
  SiRender,
  SiAutodesk,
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
    description: "Programming languages I use to develop software applications.",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Java", icon: DiJava, color: "#ED8B00" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "C#", icon: SiSharp, color: "#9B4F96" },
    ],
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Building responsive interfaces and interactive web experiences.",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: DiCss3, color: "#1572B6" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    number: "03",
    title: "Backend Development & APIs",
    description: "Developing server-side applications and API integrations.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "RESTful APIs", icon: SiSwagger, color: "#85EA2D" },
    ],
  },
  {
    number: "04",
    title: "Database Management",
    description: "Working with relational, NoSQL and cloud-based databases.",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    number: "05",
    title: "Development Tools & Deployment",
    description: "Tools and platforms supporting development, collaboration and deployment.",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "VS Code", icon: DiVisualstudio, color: "#007ACC" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Render", icon: SiRender, color: "#46E3B7" },
    ],
  },
  {
    number: "06",
    title: "UI/UX & Graphic Design",
    description: "Designing user interfaces and creating visual design assets.",
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Photoshop", icon: DiPhotoshop, color: "#31A8FF" },
      { name: "Illustrator", icon: DiIllustrator, color: "#FF9A00" },
    ],
  },
  {
    number: "07",
    title: "3D Modeling & Multimedia",
    description: "Exploring 3D modelling, multimedia production and game development.",
    skills: [
      { name: "Autodesk Maya", icon: SiAutodesk, color: "#37A5CC" },
      { name: "Blender", icon: SiBlender, color: "#E87D0D" },
      // { name: "Premiere Pro", icon: Film, color: "#9999FF" },
      // { name: "After Effects", icon: Film, color: "#9999FF" },
      { name: "Unity", icon: SiUnity, color: "#FFFFFF" },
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
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "right" ? 500 : -500,
      behavior: "smooth",
    });
  };

  return (
    <section id="skills" className="relative overflow-hidden pt-24 sm:pt-28">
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

          <div className="flex flex-col gap-5">
            <h2 className="font-heading text-foreground text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Tools and technologies
              <span className="text-accent"> I explore.</span>
            </h2>

            <p className="text-muted text-sm leading-7 sm:text-base">
              A collection of technologies, tools and creative software I use to turn ideas into
              functional digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Skills Category Slider */}
        <div>
          {/* Slider Controls */}
          <div className="mb-5 flex items-center justify-between">
            <p className="text-muted font-mono text-xs tracking-wider">
              EXPLORE SKILLS
              <span className="text-accent ml-2 hidden sm:inline">← SWIPE / SCROLL →</span>
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider("left")}
                aria-label="Scroll to previous skill categories"
                className="border-border text-foreground hover:border-accent hover:text-accent flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => scrollSlider("right")}
                aria-label="Scroll to next skill categories"
                className="border-border text-foreground hover:border-accent hover:text-accent flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Slider */}
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto scroll-smooth pb-6 [&::-webkit-scrollbar]:hidden"
          >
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
                className="group border-border bg-surface hover:border-accent/40 w-[min(85vw,480px)] shrink-0 snap-start rounded-2xl border p-5 transition-colors duration-300 sm:p-6"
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
