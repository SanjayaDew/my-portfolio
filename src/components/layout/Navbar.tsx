"use client";

import { useEffect, useState } from "react";

const navigationLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  // Detect the currently visible section while scrolling

  useEffect(() => {
    const updateActiveLink = () => {
      const scrollPosition = window.scrollY;
      const headerHeight = 100;

      // Keep Home active at the very top of the page
      if (scrollPosition < 150) {
        setActiveLink("Home");
        return;
      }

      let currentSection = "Home";

      navigationLinks.forEach((link) => {
        if (link.name === "Home") return;

        const section = document.querySelector(link.href);

        if (section) {
          const sectionTop = section.getBoundingClientRect().top + window.scrollY;

          if (scrollPosition + headerHeight >= sectionTop) {
            currentSection = link.name;
          }
        }
      });

      setActiveLink(currentSection);
    };

    updateActiveLink();

    window.addEventListener("scroll", updateActiveLink, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateActiveLink);
    };
  }, []);

  return (
    <header className="border-border bg-background/95 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-[1480px] items-center justify-between px-6 py-5 lg:px-10"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          className="font-heading text-foreground hover:text-accent text-2xl font-bold tracking-tight transition-colors"
          onClick={() => {
            setActiveLink("Home");
            setIsMenuOpen(false);
          }}
        >
          Sanjaya<span className="text-accent">Dewinda</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActiveLink(link.name)}
              aria-current={activeLink === link.name ? "location" : undefined}
              className={`relative py-2 font-sans text-sm transition-colors duration-200 ${
                activeLink === link.name ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {link.name}

              {activeLink === link.name && (
                <span className="bg-accent absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* Let's Talk Button */}
        <a
          href="#contact"
          onClick={() => setActiveLink("Contact")}
          className="border-border text-foreground hover:border-accent hover:text-accent hidden items-center gap-2 rounded-md border px-5 py-3 font-sans text-sm font-medium transition-all duration-300 md:inline-flex"
        >
          Let's Talk
          <span aria-hidden="true">↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="border-border text-foreground hover:border-accent hover:text-accent flex h-10 w-10 items-center justify-center rounded-md border transition-colors md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="text-xl" aria-hidden="true">
            {isMenuOpen ? "✕" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-border bg-background border-t px-6 py-5 md:hidden"
        >
          <nav className="mx-auto flex max-w-[1480px] flex-col gap-2">
            {navigationLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveLink(link.name);
                  setIsMenuOpen(false);
                }}
                aria-current={activeLink === link.name ? "location" : undefined}
                className={`rounded-md px-4 py-3 font-sans text-sm transition-colors ${
                  activeLink === link.name
                    ? "bg-surface-card text-accent"
                    : "text-muted hover:bg-surface-card hover:text-foreground"
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => {
                setActiveLink("Contact");
                setIsMenuOpen(false);
              }}
              className="bg-accent text-background mt-2 flex items-center justify-between rounded-md px-4 py-3 font-sans text-sm font-semibold"
            >
              Let's Talk
              <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
