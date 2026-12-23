"use client";

import { motion, useReducedMotion } from "motion/react";
import { Cpu } from "lucide-react";
import { skills, skillsSectionMeta } from "@/data/skills";
import { SkillCard } from "@/components/ui/SkillCard";

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative w-full py-24 sm:py-28 border-t border-[var(--border-hairline)] overflow-x-clip scroll-mt-16"
    >
      {/* Ambient subtle accents adapting to Cream / Black theme */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute top-10 right-1/4 w-[420px] h-[340px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, var(--accent-blue) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute bottom-10 left-10 w-[360px] h-[300px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, var(--accent-purple) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-cyan)] mb-4">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              {skillsSectionMeta.eyebrow}
            </span>
            <h2
              id="skills-heading"
              className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.2rem,4.6vw,3.6rem)] text-[var(--text-primary)] mb-4"
            >
              {skillsSectionMeta.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {skillsSectionMeta.subtitle}
            </p>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] shrink-0">
            {skills.length} Core Technologies
          </p>
        </motion.div>

        {/* Skills Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
