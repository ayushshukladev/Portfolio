"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  Sparkles,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function AbilityCardModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ability-card-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl overflow-hidden bg-[var(--bg-surface-solid)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]"
          >
            {/* Top accent gradient strip */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full"
              style={{ background: "var(--gradient-accent)" }}
            />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[var(--border-strong)] shrink-0 bg-[#0b132b]">
                    <Image
                      src={profile.portraitSrc}
                      alt={profile.portraitAlt}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      Engineer Ability Card
                    </span>
                    <h2
                      id="ability-card-title"
                      className="font-display text-2xl font-bold tracking-tight mt-0.5"
                    >
                      {profile.name}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {profile.role}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close ability card"
                  className="p-2 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Real experience & education */}
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                <div className="rounded-2xl p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-page)]/60">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                    Experience
                  </div>
                  <p className="text-sm font-semibold">
                    {profile.experienceHighlight.role}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {profile.experienceHighlight.company} · {profile.experienceHighlight.duration}
                  </p>
                </div>

                <div className="rounded-2xl p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-page)]/60">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-purple)]" aria-hidden="true" />
                    Education
                  </div>
                  <p className="text-sm font-semibold">
                    {profile.education[0].degree} · {profile.education[0].institution}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {profile.education[1].degree} · {profile.education[1].institution}
                  </p>
                </div>
              </div>

              {/* Core Stack */}
              <div className="mb-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3">
                  Core Technical Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.coreAbilities.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-mono border border-[var(--border-hairline)] bg-[var(--bg-page)]/55 text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  {profile.githubHandle}
                </a>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-[var(--pill-bg)] text-[var(--pill-fg)] hover:opacity-90 transition-opacity"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
