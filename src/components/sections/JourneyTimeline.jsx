"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { History } from "lucide-react";
import { journeyMilestones, journeySectionMeta } from "@/data/journey";
import { JourneyMilestone } from "@/components/ui/JourneyMilestone";

export function JourneyTimeline() {
  const [activeId, setActiveId] = useState(journeyMilestones[0].id);
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 68%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const nodes = container.querySelectorAll("[data-milestone-id]");
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextId = visible[0].target.getAttribute("data-milestone-id");
          if (nextId) setActiveId(nextId);
        }
      },
      {
        rootMargin: "-26% 0px -38% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleActivate = useCallback((milestoneId, shouldScroll = false) => {
    setActiveId(milestoneId);
    if (shouldScroll) {
      const target = document.getElementById(`journey-${milestoneId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, []);

  const activeIndex = Math.max(
    0,
    journeyMilestones.findIndex((item) => item.id === activeId)
  );
  const activeMilestone = journeyMilestones[activeIndex] || journeyMilestones[0];
  const progressPercent = ((activeIndex + 1) / journeyMilestones.length) * 100;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative w-full py-24 sm:py-32 bg-[#080B14] text-[#F5F7FF] border-t border-white/[0.08] overflow-x-clip scroll-mt-16"
    >
      {/* Subtle dotted/grid cinematic texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Subtle ambient electric-blue / cyan lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-[520px] h-[420px] rounded-full blur-[140px] opacity-[0.14]"
        style={{
          background:
            "radial-gradient(circle, #3B82F6 0%, rgba(34, 211, 238, 0.25) 50%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-[440px] h-[360px] rounded-full blur-[150px] opacity-[0.1]"
        style={{
          background:
            "radial-gradient(circle, #22D3EE 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-14 sm:mb-20 lg:mb-24"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#22D3EE] mb-4">
            <History className="w-3.5 h-3.5" aria-hidden="true" />
            {journeySectionMeta.eyebrow}
          </span>
          <h2
            id="journey-heading"
            className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.35rem,5.2vw,4.15rem)] text-[#F5F7FF] mb-4"
          >
            {journeySectionMeta.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#A1A1AA] max-w-2xl">
            {journeySectionMeta.subtitle}
          </p>
        </motion.div>

        {/* Two-Column Interactive Editorial Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* LEFT COLUMN: Sticky Oversized Animated Year (desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative py-6 pr-6">
              {/* Soft radial lighting behind the large year */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 w-[380px] h-[240px] rounded-full blur-[95px] opacity-30"
                style={{
                  background:
                    "radial-gradient(circle, #3B82F6 0%, rgba(34, 211, 238, 0.35) 50%, transparent 72%)",
                }}
              />

              <div className="relative">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA] mb-5">
                  <History
                    className="w-3.5 h-3.5 text-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span>
                    Milestone {activeMilestone.step} of{" "}
                    {String(journeyMilestones.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Large Animated Year Typography */}
                <div className="min-h-[118px] xl:min-h-[138px] flex items-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={activeMilestone.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 26, filter: "blur(6px)" }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 1, y: 0, filter: "blur(0px)" }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -24, filter: "blur(6px)" }
                      }
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display font-bold tracking-[-0.04em] leading-[0.95] tabular-nums text-[clamp(4rem,6.6vw,6.25rem)] bg-gradient-to-br from-[#F5F7FF] via-[#DCEAFE] to-[#3B82F6] bg-clip-text text-transparent"
                    >
                      {activeMilestone.year}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Date range & title caption below the year */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${activeMilestone.id}-meta`}
                    initial={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                    }
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 space-y-1.5"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
                      {activeMilestone.dateRange}
                    </p>
                    <p className="text-sm font-medium text-[#E2E8F0]/90">
                      {activeMilestone.title}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {activeMilestone.institution}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Minimal Timeline Progress Indicator */}
                <div className="mt-10 max-w-xs">
                  <div className="h-[2px] w-full rounded-full bg-white/[0.1] overflow-hidden mb-4">
                    <motion.div
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]"
                    />
                  </div>

                  <div
                    className="flex items-center justify-between gap-2"
                    role="group"
                    aria-label="Jump to timeline milestone"
                  >
                    {journeyMilestones.map((item) => {
                      const selected = item.id === activeId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleActivate(item.id, true)}
                          aria-current={selected ? "step" : undefined}
                          className={`group flex flex-col items-start py-1 text-left cursor-pointer bg-transparent border-0 transition-colors ${
                            selected
                              ? "text-[#F5F7FF]"
                              : "text-[#A1A1AA]/70 hover:text-[#E2E8F0]"
                          }`}
                        >
                          <span className="font-mono text-[10px] tracking-[0.2em]">
                            {item.step}
                          </span>
                          <span
                            className={`text-xs font-medium mt-0.5 transition-colors ${
                              selected ? "text-[#22D3EE]" : ""
                            }`}
                          >
                            {item.year}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Timeline Track & Milestones */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-3">
            {/* Static subtle blue-grey vertical rail */}
            <div
              aria-hidden="true"
              className="absolute left-3 top-2 bottom-6 w-[2px] -translate-x-1/2 rounded-full bg-[#334155]/55"
            />

            {/* Scroll-linked animated progress rail */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: prefersReducedMotion ? 1 : smoothProgress,
                transformOrigin: "top center",
              }}
              className="absolute left-3 top-2 bottom-6 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#3B82F6] via-[#22D3EE] to-[#3B82F6] shadow-[0_0_12px_rgba(34,211,238,0.45)]"
            />

            <ol className="relative m-0 p-0 list-none">
              {journeyMilestones.map((milestone) => (
                <JourneyMilestone
                  key={milestone.id}
                  milestone={milestone}
                  isActive={activeId === milestone.id}
                  onActivate={(id) => handleActivate(id, false)}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
