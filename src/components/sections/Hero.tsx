"use client";

import Image from "next/image";
import CodeBackdrop from "./CodeBackdrop";
import { motion, useReducedMotion, type Variants } from "motion/react";

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="bg-background relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-[1480px] items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-5">
        {/* LEFT CONTENT */}
        <motion.div
          className="relative z-10 flex flex-col items-start"
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
        >
          {/* Introduction */}
          <motion.div variants={itemVariants} className="mb-8 flex items-center gap-3">
            <span className="bg-accent h-px w-8" />

            <span className="text-foreground font-mono text-xs font-medium tracking-[0.18em]">
              HELLO, I'M SANJAYA DEWINDA
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="font-heading text-foreground text-5xl leading-[1.08] font-semibold tracking-tight sm:text-6xl lg:text-5xl xl:text-[72px]">
            <motion.span variants={itemVariants} className="block xl:text-[66.5px]">
              Building digital products.
            </motion.span>

            <motion.span variants={itemVariants} className="text-accent block">
              Designing experiences.
            </motion.span>
          </h1>

          {/* Professional Role */}
          <motion.p
            variants={itemVariants}
            className="text-foreground mt-8 font-sans text-base font-medium sm:text-lg"
          >
            Full-Stack Developer
            <span className="text-accent"> | </span>
            UI/UX Enthusiast
          </motion.p>

          {/* Introduction Description */}
          <motion.p
            variants={itemVariants}
            className="text-muted mt-3 max-w-xl font-sans text-sm leading-7 sm:text-base"
          >
            ICT undergraduate specializing in Multimedia Technology, passionate about building
            modern web applications and creating intuitive digital experiences through development
            and design.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex w-full flex-col gap-3 min-[380px]:flex-row sm:w-auto sm:gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="group bg-accent text-background inline-flex w-full items-center justify-center gap-3 rounded-md px-5 py-4 font-sans text-sm font-semibold min-[380px]:flex-1 sm:w-auto sm:flex-none"
            >
              Explore my work
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 min-[320px]:hidden sm:inline">
                ↗
              </span>
            </motion.a>

            <motion.a
              href="/cv/Sanjaya-Dewinda-CV.pdf"
              download="Sanjaya-Dewinda-CV.pdf"
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="group border-border text-foreground hover:border-accent hover:text-accent inline-flex w-full items-center justify-center gap-3 rounded-md border px-5 py-4 font-sans text-sm font-medium transition-colors duration-300 min-[380px]:flex-1 sm:w-auto sm:flex-none"
            >
              Download CV
              <span className="text-lg transition-transform duration-300 group-hover:translate-y-1">
                ↓
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center lg:min-h-[600px]">
          <CodeBackdrop />

          {/* Profile Image */}
          <motion.div
            className="relative z-10 aspect-[4/5] w-[88%]"
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 40,
                    scale: 0.95,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.2,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              src="/images/profile/hero-image.png"
              alt="Sanjaya Dewinda - Full-Stack Developer and UI/UX Enthusiast"
              fill
              priority
              sizes="(max-width: 768px) 80vw, (max-width: 1200px) 45vw, 500px"
              className="object-contain object-bottom"
            />
          </motion.div>

          {/* Floating Information Card */}

          <motion.div
            className="absolute bottom-[-5%] left-0 z-20 sm:bottom-[5%] sm:left-[-3%]"
            animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="border-light-card border-border bg-surface-card/95 relative flex items-center gap-4 overflow-hidden rounded-xl border p-4 shadow-2xl backdrop-blur-md">
              <span aria-hidden="true" className="border-light-dot" />
              {/* Animated Border Light */}
              {!shouldReduceMotion && <span aria-hidden="true" className="hero-card-light" />}

              <div className="bg-accent/10 text-accent relative z-10 flex h-11 w-11 items-center justify-center rounded-lg font-mono text-xl">
                {"</>"}
              </div>

              <div className="relative z-10">
                <p className="text-foreground font-sans text-sm font-semibold">
                  Designing & building digital products.
                </p>

                <p className="text-muted mt-1 font-mono text-[9px] tracking-[0.15em]">
                  DESIGN · DEVELOP · REFINE
                </p>
              </div>

              <span className="text-accent relative z-10 ml-2 text-lg">↗</span>
            </div>
          </motion.div>

          {/* Bottom Technical Labels */}
          <div className="text-muted absolute right-0 bottom-0 left-0 hidden items-center justify-between font-mono text-[9px] tracking-[0.15em] md:flex">
            <span>DESIGNED WITH PURPOSE</span>
            <span>BASED IN SRI LANKA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
