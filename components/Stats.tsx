"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "1,237", label: "Contributions in 2026" },
  { value: "~810×", label: "Productivity increase" },
  { value: "23", label: "Specialist skills" },
  { value: "8", label: "Power tools" },
  { value: "MIT", label: "License, free forever" },
];

export function Stats() {
  return (
    <section className="relative border-y border-[var(--color-border)] bg-[var(--color-bg-card)]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-0 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex flex-col items-center py-8 text-center ${
                i < stats.length - 1
                  ? "border-r border-[var(--color-border)] last:border-r-0"
                  : ""
              } ${i >= 2 ? "hidden sm:flex" : ""} ${
                i >= 3 ? "hidden lg:flex" : ""
              }`}
            >
              <span className="mb-1.5 text-2xl font-bold text-[var(--color-accent)] sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}