"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState, type FormEvent } from "react";

const contactLinks = [
  {
    name: "Email",
    value: "sanajayadewinda8@gmail.com",
    href: "mailto:sanajayadewinda8@gmail.com",
    icon: Mail,
  },
  {
    name: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/daham-sanjaya-078179324",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    value: "Explore my projects",
    href: "https://github.com/SanjayaDew",
    icon: FaGithub,
  },
];

export default function Contact() {
  const [isSending, setIsSending] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSending(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const contactData = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send your message.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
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
            GET IN TOUCH
          </p>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h2 className="font-heading text-foreground text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s build
              <br />
              something meaningful
              <span className="text-accent">.</span>
            </h2>

            <p className="text-muted max-w-sm text-sm leading-7 lg:justify-self-end">
              Have an opportunity, an interesting project, or just want to connect? I&apos;d be
              happy to hear from you.
            </p>
          </div>
        </motion.div>

        {/* Contact Content */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Contact Information */}

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="border-border bg-surface-card flex flex-col justify-between rounded-2xl border p-6 sm:p-8"
          >
            <div>
              {/* Introduction */}
              <div className="mb-10">
                <p className="text-accent mb-3 font-mono text-xs tracking-[0.2em]">
                  LET&apos;S CONNECT
                </p>

                <h3 className="font-heading text-foreground mb-4 text-2xl font-semibold sm:text-3xl">
                  Have a project
                  <br />
                  in mind<span className="text-accent">?</span>
                </h3>

                <p className="text-muted max-w-md text-sm leading-7">
                  I&apos;m always open to discussing software development, creative ideas,
                  internship opportunities, and potential collaborations. Feel free to reach out
                  through any of the channels below.
                </p>
              </div>

              {/* Contact Links */}
              <div className="space-y-3">
                {contactLinks.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      target={item.name === "Email" ? undefined : "_blank"}
                      rel={item.name === "Email" ? undefined : "noopener noreferrer"}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="border-border bg-background/60 hover:border-accent/50 group flex items-center justify-between rounded-xl border p-4 transition-all duration-300 sm:p-5"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="bg-surface-card text-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-lg">
                          <Icon size={20} strokeWidth={1.7} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-muted mb-1 text-xs">{item.name}</p>

                          <p className="text-foreground truncate text-sm font-medium">
                            {item.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="text-muted group-hover:text-accent ml-3 shrink-0 transition-colors"
                      />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Closing Message */}
            <div className="border-border mt-10 border-t pt-6">
              <p className="text-foreground text-sm font-medium">
                Let&apos;s create something great together.
              </p>

              <p className="text-muted mt-2 text-xs leading-6">
                Whether it&apos;s an opportunity, an idea, or a simple conversation, I&apos;d be
                happy to hear from you.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="border-border bg-surface-card rounded-2xl border p-6 sm:p-8"
          >
            <div className="mb-8">
              <p className="text-foreground text-xl font-semibold">Send me a message</p>

              <p className="text-muted mt-2 text-sm leading-6">
                Have something in mind? Share a few details and let's start a conversation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="text-foreground mb-2 block text-sm font-medium">
                  Full Name <span className="text-accent">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-accent w-full rounded-lg border px-4 py-3 text-sm transition-colors outline-none"
                />
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="text-foreground mb-2 block text-sm font-medium">
                  Email Address <span className="text-accent">*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  autoComplete="email"
                  className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-accent w-full rounded-lg border px-4 py-3 text-sm transition-colors outline-none"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="text-foreground mb-2 block text-sm font-medium">
                  Subject <span className="text-accent">*</span>
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What is this regarding?"
                  required
                  className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-accent w-full rounded-lg border px-4 py-3 text-sm transition-colors outline-none"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="text-foreground mb-2 block text-sm font-medium">
                  Message <span className="text-accent">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-accent w-full resize-y rounded-lg border px-4 py-3 text-sm leading-6 transition-colors outline-none"
                />
              </div>

              {/* Submit Button */}
              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-accent/30 bg-accent/10 text-accent"
                      : "border-red-500/30 bg-red-500/10 text-red-400"
                  }`}
                >
                  {status.message}
                </div>
              )}
              <button
                type="submit"
                disabled={isSending}
                className="bg-accent text-background hover:bg-accent/90 flex w-full items-center justify-center gap-3 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending Message..." : "Send Message"}
                {!isSending && <ArrowUpRight size={18} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
