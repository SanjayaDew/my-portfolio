"use client";

import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/SanjayaDew",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/daham-sanjaya-078179324",
    icon: FaLinkedin,
  },
  {
    name: "Email",
    href: "mailto:sanajayadewinda8@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="border-border relative border-t">
      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10">
        {/* Main Footer Content */}
        <div className="flex flex-col gap-10 py-10 md:flex-row md:items-center md:justify-between md:gap-12">
          {/* Brand Information */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md"
          >
            <a
              href="#home"
              className="font-heading text-foreground hover:text-accent inline-block text-2xl font-bold tracking-tight transition-colors"
            >
              Sanjaya<span className="text-accent">Dewinda</span>
            </a>

            <p className="text-muted mt-4 max-w-md text-sm leading-7">
              Building meaningful digital experiences through software development, creative
              thinking, and thoughtful design.
            </p>

            <div className="border-border bg-surface-card mt-5 inline-flex items-center gap-3 rounded-full border px-4 py-2">
              <span className="bg-accent h-2 w-2 rounded-full" />
              <span className="text-muted text-xs font-medium">Open to opportunities</span>
            </div>
          </motion.div>

          {/* Inline Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-4 md:max-w-[520px] md:justify-end lg:gap-x-7"
          >
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted hover:text-accent text-sm transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.nav>
        </div>

        {/* Footer Bottom */}
        <div className="border-border flex flex-col gap-5 border-t py-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Copyright */}
          <p className="text-muted text-xs">
            © 2026 <span className="text-foreground font-medium"></span>. All rights reserved.
          </p>

          {/* Social Links and Back to Top */}
          <div className="flex items-center justify-between gap-6 sm:justify-end sm:gap-7">
            <div className="flex items-center gap-5">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.name === "Email" ? undefined : "_blank"}
                    rel={link.name === "Email" ? undefined : "noopener noreferrer"}
                    aria-label={link.name}
                    title={link.name}
                    className="text-muted hover:text-accent transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

            <a
              href="#home"
              aria-label="Back to top"
              className="border-border text-foreground hover:border-accent hover:text-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-300"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
