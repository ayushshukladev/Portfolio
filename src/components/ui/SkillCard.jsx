"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SkillLogo } from "@/components/ui/SkillLogos";

export function SkillCard({ skill, index }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const prefersReducedMotion = useReducedMotion();

  const handleMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
      transition={{
        duration: 0.34,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative rounded-2xl p-5 glass-panel overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
    >
      {/* Pointer-reactive brand-tinted spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(200px circle at ${spot.x}% ${spot.y}%, ${skill.accent}26, transparent 70%)`,
        }}
      />

      {/* Subtle brand top highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${skill.accent}, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo container */}
        <div
          className="relative flex items-center justify-center w-16 h-16 rounded-2xl mb-4 border border-[var(--border-hairline)] bg-[var(--bg-page)]/65 text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-110"
          style={{
            boxShadow: spot.active ? `0 10px 28px -12px ${skill.accent}88` : "none",
          }}
        >
          <SkillLogo id={skill.id} className="w-10 h-10" />
        </div>

        {/* Name */}
        <h3 className="font-display font-semibold text-base tracking-tight text-[var(--text-primary)]">
          {skill.name}
        </h3>

        {/* Role / practical note */}
        <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">
          {skill.summary}
        </p>

        {/* Category micro-label */}
        <span className="mt-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] border border-[var(--border-hairline)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:border-[var(--border-strong)] transition-colors">
          {skill.categoryLabel}
        </span>
      </div>
    </motion.div>
  );
}
