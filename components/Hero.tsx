"use client";

import { motion } from "framer-motion";
import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)] transition-all hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
    >
      {copied ? (
        <>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
          Copied
        </>
      ) : (
        <>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
          Copy
        </>
      )}
    </button>
  );
}

export function Hero() {
  const installCommand =
    "git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup";

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-32">
      {/* Radial gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[600px] w-[800px] rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-[120px]" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <div className="h-[400px] w-[600px] rounded-full bg-[var(--color-accent)] opacity-[0.04] blur-[100px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="40" height="40" rx="8" fill="#f97316" fillOpacity="0.1" />
              <path
                d="M10 12L20 8L30 12V24L20 32L10 24V12Z"
                stroke="#f97316"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M20 8V32" stroke="#f97316" strokeWidth="2" />
              <path d="M10 12L30 24" stroke="#f97316" strokeWidth="2" opacity="0.5" />
              <path d="M30 12L10 24" stroke="#f97316" strokeWidth="2" opacity="0.5" />
            </svg>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="gradient-text">gstack</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-xl font-medium text-[var(--color-text-primary)] sm:text-2xl md:text-3xl"
        >
          Turn Claude Code into a virtual engineering team
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-base text-[var(--color-text-secondary)] sm:text-lg"
        >
          23 specialists and 8 power tools, all slash commands, all Markdown, all
          free, MIT license.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <a
            href="https://github.com/garrytan/gstack"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-accent group inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-7 py-3.5 text-base font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98]"
          >
            Install in 30 seconds
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-0.5"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        {/* Install command */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl"
        >
          <div className="code-block relative">
            <div className="code-block-header">
              <div className="code-block-dot bg-[#ff5f57]" />
              <div className="code-block-dot bg-[#febc2e]" />
              <div className="code-block-dot bg-[#28c840]" />
              <span className="ml-3 text-xs text-[var(--color-text-tertiary)]">Terminal</span>
            </div>
            <div className="overflow-x-auto p-4">
              <code className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-xs md:text-sm">
                <span className="text-[var(--color-terminal-green)]">$</span>{" "}
                {installCommand}
              </code>
            </div>
            <CopyButton text={installCommand} />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-[var(--color-border)] p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-[var(--color-text-tertiary)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}