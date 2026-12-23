"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function ThemePullCord() {
  const { theme, toggleTheme } = useTheme();
  const [pulling, setPulling] = useState(false);

  const isCream = theme === "cream";
  const label = isCream ? "Switch to Black theme" : "Switch to Cream theme";

  const handlePull = () => {
    setPulling(true);
    toggleTheme();
    window.setTimeout(() => setPulling(false), 320);
  };

  return (
    <div className="fixed top-0 right-5 sm:right-7 lg:right-9 z-50 flex flex-col items-center select-none pointer-events-none">
      <button
        type="button"
        onClick={handlePull}
        aria-label={label}
        title={label}
        className="group relative flex flex-col items-center pointer-events-auto cursor-pointer focus-visible:outline-offset-4 bg-transparent border-0 p-0"
      >
        <motion.div
          animate={{ y: pulling ? 22 : 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 14, mass: 0.7 }}
          className="flex flex-col items-center"
        >
          {/* Braided / metallic vertical cord */}
          <span
            aria-hidden="true"
            className={
              isCream
                ? "block w-[3px] h-28 sm:h-40 rounded-b-full bg-gradient-to-b from-[#7a6855] via-[#bfa98a] to-[#8a7052] shadow-[1px_0_3px_rgba(0,0,0,0.18)]"
                : "block w-[2px] h-28 sm:h-40 rounded-b-full bg-gradient-to-b from-slate-600 via-cyan-300/80 to-purple-400 shadow-[0_0_10px_rgba(0,212,255,0.45)]"
            }
          />

          {/* Tactile pull knob */}
          <span
            aria-hidden="true"
            className={
              isCream
                ? "block w-5 h-7 -mt-0.5 rounded-t-[45%] rounded-b-[55%] bg-[radial-gradient(circle_at_35%_30%,#a66f3e_0%,#5c3214_62%,#2e1608_100%)] shadow-[0_8px_16px_-4px_rgba(20,20,20,0.45)] group-hover:scale-105 transition-transform"
                : "block w-5 h-7 -mt-0.5 rounded-t-[45%] rounded-b-[55%] bg-[radial-gradient(circle_at_35%_30%,#67e8f9_0%,#3b82f6_55%,#6b21a8_100%)] shadow-[0_0_20px_rgba(0,212,255,0.65),0_8px_16px_-4px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform"
            }
          />
        </motion.div>

        {/* Hover label */}
        <span
          aria-hidden="true"
          className={
            isCream
              ? "mt-2 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#141414] text-[#faf7f2] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 transition-all whitespace-nowrap"
              : "mt-2 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-slate-900/90 text-cyan-300 border border-cyan-400/35 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 transition-all whitespace-nowrap"
          }
        >
          {isCream ? "Black" : "Cream"}
        </span>
      </button>
    </div>
  );
}
