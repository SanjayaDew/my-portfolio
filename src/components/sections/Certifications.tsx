"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, X, ZoomIn, ExternalLink, Copy, Check } from "lucide-react";

interface Certification {
  title: string;
  description: string;
  institution: string;
  year: string;
  image: string;
  verificationUrl: string;
  verificationCode?: string;
}

const certifications: Certification[] = [
  {
    title: "Generative AI Essentials",
    description: "From Fundamentals to Real-World Applications",
    institution: "IBM / Coursera",
    year: "2026",
    image: "/images/certificates/generative-ai-essentials.png",
    verificationUrl: "https://example.com/verify-generative-ai",
  },
  {
    title: "Python Master Course",
    description: "Python programming",
    institution: "Epic Learn Institute",
    year: "2026",
    image: "/images/certificates/python-master-course.png",
    verificationUrl: "https://example.com/verify-python",
    verificationCode: "PYTHON-2026-XXXX",
  },
  {
    title: "Diploma in English",
    description: "English language studies",
    institution: "LPEC Campus",
    year: "2025",
    image: "/images/certificates/diploma-in-english.png",
    verificationUrl: "https://example.com/verify-english",
    verificationCode: "LPEC-2025-XXXX",
  },
  {
    title: "Python Programming",
    description: "Python programming",
    institution: "Centre for Open & Distance Learning (CODL), University of Moratuwa",
    year: "2026",
    image: "/images/certificates/python-programming-uom.png",
    verificationUrl: "https://open.uom.lk/verify",
    verificationCode: "YQCdMYIY3m",
  },
  {
    title: "Python for Beginners",
    description: "Python programming fundamentals",
    institution: "Centre for Open & Distance Learning (CODL), University of Moratuwa",
    year: "2026",
    image: "/images/certificates/python-for-beginners-uom.png",
    verificationUrl: "https://open.uom.lk/verify",
    verificationCode: "Fc3lz3CvPK",
  },
];

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certification | null>(null);

  const [copied, setCopied] = useState(false);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const closePreview = () => {
    setSelectedCertificate(null);
    setCopied(false);
  };

  return (
    <section id="certifications" className="relative overflow-hidden py-20 sm:py-4">
      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-border mb-8 flex items-center justify-between border-t pt-8"
        >
          <div className="flex items-center gap-3">
            <Award className="text-accent" size={25} />

            <h2 className="font-heading text-foreground text-xl font-semibold sm:text-2xl">
              Always learning
            </h2>
          </div>

          <span className="text-muted font-mono text-[10px] tracking-[0.2em] sm:text-xs">
            CERTIFICATIONS
          </span>
        </motion.div>

        {/* Certification Cards */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification, index) => (
            <motion.button
              key={certification.title}
              type="button"
              onClick={() => {
                setCopied(false);
                setSelectedCertificate(certification);
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -4 }}
              aria-label={`View certificate preview: ${certification.title}`}
              className="group border-border bg-surface hover:border-accent/50 flex w-full items-start gap-4 rounded-xl border p-5 text-left transition-colors duration-300 sm:p-6"
            >
              {/* Certificate Icon */}
              <Award
                size={21}
                className="text-muted group-hover:text-accent mt-0.5 shrink-0 transition-colors"
              />

              {/* Certificate Information */}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-foreground text-sm font-semibold sm:text-base">
                    {certification.title}
                  </h3>

                  <span className="text-accent shrink-0 text-xs font-medium">
                    {certification.year}
                  </span>
                </div>

                <p className="text-muted mt-2 text-xs leading-5">{certification.description}</p>

                <p className="text-muted mt-4 text-xs">{certification.institution}</p>

                <div className="text-accent mt-4 flex items-center gap-2 text-xs font-medium transition-colors">
                  <ZoomIn size={14} />
                  View Certificate Preview
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePreview}
            className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCertificate.title} certificate preview`}
              className="border-border bg-surface relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border"
            >
              {/* Modal Header */}
              <div className="border-border flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <h3 className="font-heading text-foreground text-base font-semibold sm:text-lg">
                    {selectedCertificate.title}
                  </h3>

                  <p className="text-muted mt-1 text-xs">
                    {selectedCertificate.institution} · {selectedCertificate.year}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closePreview}
                  aria-label="Close certificate preview"
                  className="border-border text-muted hover:border-accent hover:text-accent shrink-0 rounded-full border p-2 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Certificate Image */}
              <div className="relative flex max-h-[65vh] items-center justify-center overflow-auto bg-black/30 p-3 sm:p-6">
                <Image
                  src={selectedCertificate.image}
                  alt={`${selectedCertificate.title} certificate`}
                  width={1400}
                  height={1000}
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="h-auto max-h-[55vh] w-full object-contain"
                />
              </div>

              {/* Verification Information */}
              <div className="border-border flex flex-col gap-4 border-t px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="flex min-w-0 flex-col gap-2">
                  <span className="text-muted font-mono text-[10px] tracking-widest">
                    CERTIFICATE VERIFICATION
                  </span>

                  {selectedCertificate.verificationCode && (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-muted text-xs">Verification Code:</span>

                      <code className="text-foreground text-xs">
                        {selectedCertificate.verificationCode}
                      </code>

                      <button
                        type="button"
                        onClick={() => handleCopyCode(selectedCertificate.verificationCode!)}
                        aria-label="Copy verification code"
                        className="text-muted hover:text-accent transition-colors"
                      >
                        {copied ? <Check size={15} /> : <Copy size={15} />}
                      </button>

                      {copied && <span className="text-accent text-xs">Copied!</span>}
                    </div>
                  )}
                </div>

                <a
                  href={selectedCertificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-background inline-flex w-fit shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                >
                  Verify Certificate
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
