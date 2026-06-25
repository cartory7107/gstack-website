"use client";

import { motion } from "framer-motion";

const skills = [
  { command: "/office-hours", role: "YC Office Hours", description: "Six forcing questions that reframe your product before you write code." },
  { command: "/plan-ceo-review", role: "CEO / Founder", description: "Rethink the problem. Find the 10-star product hiding inside the request." },
  { command: "/plan-eng-review", role: "Eng Manager", description: "Lock in architecture, data flow, diagrams, edge cases, and tests." },
  { command: "/plan-design-review", role: "Senior Designer", description: "Rates each design dimension 0-10, explains what a 10 looks like." },
  { command: "/plan-devex-review", role: "Developer Experience Lead", description: "Interactive DX review with 20-45 forcing questions." },
  { command: "/design-consultation", role: "Design Partner", description: "Build a complete design system from scratch." },
  { command: "/review", role: "Staff Engineer", description: "Find the bugs that pass CI but blow up in production." },
  { command: "/investigate", role: "Debugger", description: "Systematic root-cause debugging. Iron Law: no fixes without investigation." },
  { command: "/design-review", role: "Designer Who Codes", description: "Same audit as /plan-design-review, then fixes what it finds." },
  { command: "/devex-review", role: "DX Tester", description: "Live developer experience audit." },
  { command: "/design-shotgun", role: "Design Explorer", description: "Generates 4-6 AI mockup variants, comparison board in browser." },
  { command: "/design-html", role: "Design Engineer", description: "Turn a mockup into production HTML that actually works." },
  { command: "/qa", role: "QA Lead", description: "Test your app, find bugs, fix them with atomic commits, re-verify." },
  { command: "/qa-only", role: "QA Reporter", description: "Same methodology but report only. Pure bug report without code changes." },
  { command: "/pair-agent", role: "Multi-Agent Coordinator", description: "Share your browser with any AI agent." },
  { command: "/cso", role: "Chief Security Officer", description: "OWASP Top 10 + STRIDE threat model." },
  { command: "/ship", role: "Release Engineer", description: "Sync main, run tests, audit coverage, push, open PR." },
  { command: "/land-and-deploy", role: "Release Engineer", description: "Merge the PR, wait for CI and deploy, verify production health." },
  { command: "/canary", role: "SRE", description: "Post-deploy monitoring loop." },
  { command: "/benchmark", role: "Performance Engineer", description: "Baseline page load times, Core Web Vitals." },
  { command: "/document-release", role: "Technical Writer", description: "Update all project docs to match what you just shipped." },
  { command: "/document-generate", role: "Documentation Author", description: "Generate missing docs from scratch using Diataxis framework." },
  { command: "/retro", role: "Eng Manager", description: "Team-aware weekly retro." },
];

function getCategoryColor(command: string): string {
  if (command.startsWith("/plan-")) return "text-amber-400";
  if (command.startsWith("/design-") || command === "/design-consultation") return "text-pink-400";
  if (command === "/review" || command === "/investigate") return "text-cyan-400";
  if (command.startsWith("/qa")) return "text-green-400";
  if (command === "/cso") return "text-red-400";
  if (command === "/ship" || command === "/land-and-deploy") return "text-orange-400";
  if (command === "/canary" || command === "/benchmark") return "text-blue-400";
  if (command.startsWith("/document-")) return "text-violet-400";
  if (command === "/retro") return "text-teal-400";
  return "text-[var(--color-text-tertiary)]";
}

export function SkillsGrid() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-accent-dim)] px-4 py-1.5 text-xs font-medium text-[var(--color-accent)]">
            23 Specialist Skills
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Every role on your team,{" "}
            <span className="gradient-text">one slash command away</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[var(--color-text-secondary)]">
            From product thinking to production deployment — each specialist
            brings deep expertise to your Claude Code session.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.command}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: i * 0.03,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-all hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card-hover)]"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <code className="text-sm font-semibold text-[var(--color-accent)]">
                  {skill.command}
                </code>
                <span
                  className={`text-[10px] font-medium uppercase tracking-wider ${getCategoryColor(
                    skill.command
                  )}`}
                >
                  {skill.role}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}