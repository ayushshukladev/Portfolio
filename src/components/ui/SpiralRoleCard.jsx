"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SPIRAL_RINGS = Array.from({ length: 12 }, (_, i) => i);

function roleTextSize(role) {
  if (role.length > 24) return "clamp(24px, 2.15vw, 34px)";
  if (role.length > 16) return "clamp(28px, 2.45vw, 38px)";
  return "clamp(32px, 2.75vw, 42px)";
}

export function SpiralRoleCard({ roles = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const count = roles.length;
  const activeRole = roles[index] || "Software Engineer";
  const formattedIndex = String(index + 1).padStart(2, "0");
  const formattedTotal = String(count).padStart(2, "0");

  useEffect(() => {
    if (count <= 1 || paused || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 3400);
    return () => window.clearInterval(id);
  }, [count, paused, prefersReducedMotion]);

  const handleNext = () => {
    if (count <= 1) return;
    setIndex((prev) => (prev + 1) % count);
  };

  return (
    <div
      className="relative w-full max-w-[620px] pt-4 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={handleNext}
        aria-label={`Current role: ${activeRole}. Click to view next role (${index + 1} of ${count}).`}
        className="group relative block w-full text-left cursor-pointer focus-visible:outline-offset-4 bg-transparent border-0 p-0"
      >
        <div className="relative -rotate-[1.8deg] transition-transform duration-300 ease-out group-hover:-rotate-[0.6deg] group-active:scale-[0.985]">
          {/* Offset solid / gradient backing plate */}
          <div
            aria-hidden="true"
            className="role-card-backplate absolute inset-x-1 top-3 -bottom-2.5 rounded-[18px] translate-x-1.5 opacity-95"
          />

          {/* Stacked paper / glass edge layers */}
          <div
            aria-hidden="true"
            className="absolute inset-x-2 top-2 -bottom-1.5 rounded-[16px] bg-[var(--bg-surface-solid)] border border-[var(--border-hairline)] opacity-85"
          />

          {/* Metallic spiral binding rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 inset-x-4 sm:inset-x-6 flex items-center justify-between z-20"
          >
            {SPIRAL_RINGS.map((ring) => (
              <span key={ring} className="flex flex-col items-center">
                <span className="spiral-ring block w-[5px] sm:w-[6px] h-5 sm:h-6 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                <span className="block w-2 h-2 -mt-1 rounded-full bg-black/30 ring-1 ring-white/20" />
              </span>
            ))}
          </div>

          {/* Primary flip card face */}
          <div
            className="role-card-front relative z-10 flex h-[150px] items-center justify-center overflow-hidden rounded-[16px] px-7 pb-6 pt-8 sm:h-[150px] sm:px-9"
            style={{ perspective: "900px" }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeRole}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: -72, y: 12 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, rotateX: 0, y: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: 68, y: -12 }
                }
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "50% 10%",
                  fontSize: roleTextSize(activeRole),
                }}
                className="notebook-title block w-full font-display font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              >
                {activeRole}
              </motion.span>
            </AnimatePresence>

            {/* Card index counter */}
            <span
              aria-hidden="true"
              className="absolute right-4 bottom-2.5 font-mono text-[11px] tracking-widest text-[var(--text-muted)]"
            >
              {formattedIndex} / {formattedTotal}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
