"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-card)] px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Free, MIT licensed, open source.
          </h2>
          <p className="mb-8 text-base text-[var(--color-text-secondary)] sm:text-lg">
            No premium tier. No waitlist. No pitch deck.
          </p>
          <a
            href="https://github.com/garrytan/gstack"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-accent group inline-flex items-center gap-2.5 rounded-xl bg-[var(--color-accent)] px-7 py-3.5 text-base font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View on GitHub
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-0.5"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </motion.div>

        {/* Divider */}
        <div className="mx-auto mb-10 h-px max-w-xs bg-[var(--color-border)]" />

        {/* Built by */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-tertiary)]">
            <span>Built by</span>
            <span className="font-medium text-[var(--color-text-secondary)]">
              Garry Tan
            </span>
            <span>·</span>
            <span className="font-medium text-[var(--color-text-secondary)]">
              Y Combinator
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--color-text-tertiary)]">
            <a
              href="https://github.com/garrytan/gstack"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-text-secondary)]"
            >
              GitHub
            </a>
            <span className="text-[var(--color-border)]">·</span>
            <span>MIT License</span>
            <span className="text-[var(--color-border)]">·</span>
            <span>2026</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}