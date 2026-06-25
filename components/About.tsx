"use client";

import { motion } from "framer-motion";

const roles = [
  { role: "CEO", description: "Rethinks the product", icon: "🎯" },
  { role: "Eng Manager", description: "Locks architecture", icon: "🏗️" },
  { role: "Designer", description: "Catches AI slop", icon: "🎨" },
  { role: "Reviewer", description: "Finds production bugs", icon: "🔍" },
  { role: "QA Lead", description: "Opens a real browser", icon: "🧪" },
  { role: "Security Officer", description: "Runs OWASP + STRIDE audits", icon: "🛡️" },
  { role: "Release Engineer", description: "Ships the PR", icon: "🚀" },
];

export function About() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-accent-dim)] px-4 py-1.5 text-xs font-medium text-[var(--color-accent)]">
            What is gstack?
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            A virtual engineering team,
            <br className="hidden sm:block" /> inside your terminal
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg"
        >
          gstack turns Claude Code into a virtual engineering team — each role a
          single slash command. Built by{" "}
          <span className="font-medium text-[var(--color-text-primary)]">
            Garry Tan
          </span>
          , President & CEO of Y Combinator.
        </motion.p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-all hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card-hover)]"
            >
              <div className="mb-3 text-2xl">{item.icon}</div>
              <div className="mb-1 text-sm font-semibold text-[var(--color-text-primary)]">
                {item.role}
              </div>
              <div className="text-xs text-[var(--color-text-tertiary)]">
                {item.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}