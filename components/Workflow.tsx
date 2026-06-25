"use client";

import { motion } from "framer-motion";

const lines = [
  { type: "prompt" as const, text: "I want to build a daily briefing app for my calendar." },
  { type: "command" as const, text: "/office-hours" },
  { type: "claude" as const, text: "[asks about the pain — specific examples, not hypotheticals]" },
  { type: "command" as const, text: "/plan-ceo-review" },
  { type: "command" as const, text: "/plan-eng-review" },
  { type: "comment" as const, text: "Approve plan. Exit plan mode." },
  { type: "output" as const, text: "[writes 2,400 lines across 11 files. ~8 minutes.]" },
  { type: "command" as const, text: "/review" },
  { type: "success" as const, text: "[AUTO-FIXED] 2 issues." },
  { type: "command" as const, text: "/qa https://staging.myapp.com" },
  { type: "command" as const, text: "/ship" },
  { type: "output" as const, text: "Tests: 42 → 51 (+9 new). PR: github.com/you/app/pull/42" },
];

function getLineColor(type: string): string {
  switch (type) {
    case "prompt":
      return "text-[var(--color-terminal-prompt)]";
    case "command":
      return "text-[var(--color-accent)]";
    case "claude":
      return "text-[var(--color-terminal-claude)]";
    case "comment":
      return "text-[var(--color-text-tertiary)]";
    case "output":
      return "text-[var(--color-text-secondary)]";
    case "success":
      return "text-[var(--color-terminal-green)]";
    default:
      return "text-[var(--color-text-secondary)]";
  }
}

function getLinePrefix(type: string): string {
  switch (type) {
    case "prompt":
      return "You:    ";
    case "command":
      return "You:    ";
    case "claude":
      return "Claude: ";
    case "comment":
      return "        ";
    case "output":
      return "        ";
    case "success":
      return "        ";
    default:
      return "";
  }
}

export function Workflow() {
  return (
    <section className="relative px-6 py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[400px] w-[600px] rounded-full bg-[var(--color-accent)] opacity-[0.03] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-accent-dim)] px-4 py-1.5 text-xs font-medium text-[var(--color-accent)]">
            See it work
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Idea to PR in minutes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[var(--color-text-secondary)]">
            A real gstack session — from vague idea to tested, reviewed, shipped
            pull request.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="code-block"
        >
          <div className="code-block-header">
            <div className="code-block-dot bg-[#ff5f57]" />
            <div className="code-block-dot bg-[#febc2e]" />
            <div className="code-block-dot bg-[#28c840]" />
            <span className="ml-3 text-xs text-[var(--color-text-tertiary)]">
              Claude Code — gstack session
            </span>
          </div>
          <div className="space-y-0.5 p-5 sm:p-6">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="terminal-line"
              >
                <span className={getLinePrefix(line.type) === "        " ? "" : ""}>
                  <span className="text-[var(--color-text-tertiary)] opacity-60">
                    {getLinePrefix(line.type)}
                  </span>
                  <span className={getLineColor(line.type)}>{line.text}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}