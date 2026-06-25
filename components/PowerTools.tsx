"use client";

import { motion } from "framer-motion";

const tools = [
  { command: "/codex", title: "Second Opinion from OpenAI Codex CLI", description: "Get a second AI perspective using OpenAI's Codex CLI for cross-validation.", icon: "⚡" },
  { command: "/careful", title: "Safety Guardrails", description: "Adds confirmation prompts for destructive commands to prevent accidents.", icon: "🛡️" },
  { command: "/freeze", title: "Edit Lock", description: "Lock Claude's edits to one directory to prevent unwanted file changes.", icon: "🔒" },
  { command: "/guard", title: "Full Safety", description: "Combines careful + freeze for maximum safety during sensitive operations.", icon: "🔐" },
  { command: "/unfreeze", title: "Remove Edit Lock", description: "Remove the directory edit lock and restore full file system access.", icon: "🔓" },
  { command: "/open-gstack-browser", title: "GStack Browser", description: "Full browser with sidebar and stealth mode for testing and scraping.", icon: "🌐" },
  { command: "/setup-gbrain", title: "Persistent Knowledge", description: "Set up long-term memory so your coding agent remembers across sessions.", icon: "🧠" },
  { command: "/learn", title: "Session Knowledge", description: "Manage what gstack learned across sessions for continuous improvement.", icon: "📚" },
];

export function PowerTools() {
  return (
    <section className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-card)] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-accent-dim)] px-4 py-1.5 text-xs font-medium text-[var(--color-accent)]">
            8 Power Tools
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Supercharge your workflow
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[var(--color-text-secondary)]">
            Safety guards, cross-model validation, persistent memory, and more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.command}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] p-5 transition-all hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card-hover)]"
            >
              <div className="mb-3 text-2xl">{tool.icon}</div>
              <code className="mb-1.5 block text-sm font-semibold text-[var(--color-accent)]">
                {tool.command}
              </code>
              <div className="mb-1.5 text-sm font-medium text-[var(--color-text-primary)]">
                {tool.title}
              </div>
              <p className="text-xs leading-relaxed text-[var(--color-text-tertiary)]">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}