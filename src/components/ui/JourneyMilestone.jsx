"use client";

import { motion, useReducedMotion } from "motion/react";
import { Building2, Award } from "lucide-react";

export function JourneyMilestone({ milestone, isActive, onActivate }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.li
      id={`journey-${milestone.id}`}
      data-milestone-id={milestone.id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10 sm:pl-14 pb-16 sm:pb-20 last:pb-4 scroll-mt-28 group"
    >
      {/* Glowing circular timeline marker */}
      <button
        type="button"
        onClick={() => onActivate(milestone.id)}
        aria-label={`Jump to milestone ${milestone.step}: ${milestone.title}`}
        aria-current={isActive ? "step" : undefined}
        className="absolute left-0 top-1.5 sm:top-2 z-10 flex items-center justify-center w-6 h-6 -translate-x-1/2 rounded-full cursor-pointer bg-[#080B14] border-0 p-0 focus-visible:outline-offset-4"
      >
        {/* Outer soft cyan/blue halo */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-full transition-all duration-300 ${
            isActive
              ? "scale-125 bg-[#22D3EE]/20 shadow-[0_0_22px_rgba(34,211,238,0.55)]"
              : "scale-90 bg-[#3B82F6]/10 group-hover:scale-125 group-hover:bg-[#3B82F6]/20 group-hover:shadow-[0_0_16px_rgba(59,130,246,0.45)]"
          }`}
        />

        {/* Marker ring */}
        <span
          aria-hidden="true"
          className={`relative flex items-center justify-center w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
            isActive
              ? "border-[#22D3EE] bg-[#3B82F6] shadow-[0_0_14px_rgba(34,211,238,0.75)] scale-110"
              : "border-[#3B82F6]/60 bg-[#0d1424] group-hover:border-[#22D3EE] group-hover:bg-[#3B82F6]/80 group-hover:scale-110"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              isActive ? "bg-[#F5F7FF]" : "bg-[#22D3EE]/75 group-hover:bg-[#F5F7FF]"
            }`}
          />
        </span>
      </button>

      {/* Mobile / Tablet inline editorial year */}
      <div className="lg:hidden mb-3 flex items-baseline justify-between gap-3">
        <span
          className={`font-display font-bold tracking-tight tabular-nums leading-none text-4xl sm:text-5xl transition-colors duration-300 ${
            isActive ? "text-[#F5F7FF]" : "text-[#F5F7FF]/75"
          }`}
        >
          {milestone.year}
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#22D3EE]/85">
          {milestone.step}
        </span>
      </div>

      {/* Milestone surface */}
      <article
        onClick={() => onActivate(milestone.id)}
        className={`relative rounded-2xl border p-6 sm:p-8 backdrop-blur-md transition-all duration-300 ${
          isActive
            ? "bg-[#0d1324]/80 border-[#3B82F6]/40 shadow-[0_20px_50px_-28px_rgba(34,211,238,0.22)]"
            : "bg-[#0b101d]/55 border-white/[0.08] hover:border-[#3B82F6]/28 hover:bg-[#0d1324]/65"
        }`}
      >
        {/* Subtle top highlight line when active */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-6 top-0 h-px transition-opacity duration-300 bg-gradient-to-r from-transparent via-[#22D3EE]/70 to-transparent ${
            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
          }`}
        />

        {/* Date, step & optional status pill */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
            {milestone.dateRange}
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block w-1 h-1 rounded-full bg-white/25"
          />
          <span className="hidden sm:inline font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA]/80">
            MILESTONE {milestone.step}
          </span>

          {milestone.status && (
            <span className="inline-flex items-center gap-1.5 ml-auto px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#3B82F6]/15 text-[#93C5FD] border border-[#3B82F6]/35">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse"
              />
              {milestone.status}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display font-bold tracking-tight text-2xl sm:text-[1.75rem] leading-snug text-[#F5F7FF] mb-2.5">
          {milestone.title}
        </h3>

        {/* Institution & optional Board */}
        <div className="space-y-1.5 mb-5 text-sm">
          <p className="flex items-start gap-2 text-[#E2E8F0]/90 font-medium">
            <Building2
              className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{milestone.institution}</span>
          </p>
          {milestone.metaValue && (
            <p className="flex items-start gap-2 text-[#A1A1AA]">
              <Award
                className="w-4 h-4 text-[#22D3EE]/80 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <span className="text-[#F5F7FF]/80 font-medium">
                  {milestone.metaLabel}:
                </span>{" "}
                {milestone.metaValue}
              </span>
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-[15px] leading-relaxed text-[#A1A1AA] mb-5">
          {milestone.description}
        </p>

        {/* Achievements / current learning list */}
        {milestone.achievements.length > 0 && (
          <div className="mb-6 pt-5 border-t border-white/[0.08]">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#CBD5E1]/90 mb-3.5">
              {milestone.achievementsTitle}
            </h4>
            <ul className="space-y-2.5">
              {milestone.achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.65)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Highlight keywords */}
        <div className="flex flex-wrap gap-2" aria-label="Key topics">
          {milestone.keywords.map((keyword) => (
            <span
              key={keyword}
              className={`px-3 py-1 rounded-full text-xs font-mono border transition-colors duration-200 ${
                isActive
                  ? "border-[#3B82F6]/35 bg-[#3B82F6]/10 text-[#E0F2FE]"
                  : "border-white/[0.1] bg-white/[0.03] text-[#CBD5E1] group-hover:border-[#3B82F6]/25"
              }`}
            >
              {keyword}
            </span>
          ))}
        </div>
      </article>
    </motion.li>
  );
}
