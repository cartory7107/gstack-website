"use client";

import { motion } from "framer-motion";

export function Quote() {
  return (
    <section className="relative px-6 py-32">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[300px] w-[500px] rounded-full bg-[var(--color-accent)] opacity-[0.03] blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Quote mark */}
          <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-[var(--color-accent)]"
            >
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z" />
              <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
            </svg>
          </div>

          <blockquote className="text-lg font-medium leading-relaxed text-[var(--color-text-primary)] sm:text-xl md:text-2xl">
            I don&apos;t think I&apos;ve typed like a line of code probably since
            December, basically, which is an extremely large change.
          </blockquote>

          <div className="mt-8 flex flex-col items-center gap-2">
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
              Andrej Karpathy
            </span>
            <span className="text-xs text-[var(--color-text-tertiary)]">
              No Priors podcast, March 2026
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}