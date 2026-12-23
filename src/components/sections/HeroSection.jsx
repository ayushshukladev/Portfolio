"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { heroRoles, profile } from "@/data/profile";
import { SpiralRoleCard } from "@/components/ui/SpiralRoleCard";
import { AbilityCardModal } from "@/components/ui/AbilityCardModal";

export function HeroSection() {
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handlePortraitMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateY: x * 8,
      rotateX: -y * 6,
    });
  };

  const resetPortraitTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <>
      <section
        id="home"
        aria-label="Introduction"
        className="hero-canvas-surface relative min-h-screen w-full flex flex-col justify-between pt-[72px] overflow-x-clip"
      >
        {/* Subtle neon ambient glow accents in Black mode */}
        <div
          aria-hidden="true"
          className="hero-ambient-glow pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full blur-[120px]"
          style={{
            background: "radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="hero-ambient-glow pointer-events-none absolute bottom-10 right-10 w-[380px] h-[380px] rounded-full blur-[130px]"
          style={{
            background: "radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)",
          }}
        />

        {/* Main Hero Grid */}
        <div className="relative z-10 flex-1 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 items-end gap-10 lg:grid-cols-[58%_42%] lg:gap-0">
          {/* Left Column: Status + Heading + Spiral Flip Role Card + CTAs */}
          <div className="flex min-w-0 flex-col justify-center self-center pt-8 pb-4 sm:pt-12 lg:pt-4 lg:pb-10 lg:pr-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 text-[13px] font-medium text-[var(--text-secondary)] mb-5 sm:mb-7"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-dot)] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--status-dot)]" />
              </span>
              <span>{profile.role}</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.04em] leading-[0.9] text-[clamp(3.2rem,5.2vw,5.6rem)] text-[var(--text-primary)]"
            >
              <span className="block">Hi, I&apos;m Ayush</span>
              <span className="block">Shukla.</span>
              <span className="mt-3 block text-[var(--text-muted)] text-[0.72em] font-semibold leading-[0.9]">
                I work as a
              </span>
            </motion.h1>

            {/* Reference-inspired interactive spiral flip role card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 sm:mt-5 min-w-0"
            >
              <SpiralRoleCard roles={heroRoles} />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 sm:mt-11 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] font-medium text-sm shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                <span>Hire me</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--pill-icon-bg)] text-[var(--pill-icon-fg)] group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center px-6 py-3 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-secondary-bg)] hover:bg-[var(--cta-secondary-hover)] text-[var(--text-primary)] font-medium text-sm transition-colors"
              >
                See my work
              </a>
            </motion.div>
          </div>

          {/* Right Column: Ayush's Real Portrait + Floating "My ability card" Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full justify-center self-end lg:justify-end"
          >
            <div
              className="relative w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[470px]"
              style={{ perspective: "900px" }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={resetPortraitTilt}
            >
              {/* Soft neon rim aura behind the portrait frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-t-[2.6rem] blur-2xl opacity-35"
                style={{ background: "var(--gradient-accent)" }}
              />

              {/* Sculpted Portrait Container flush to bottom hairline */}
              <div
                className="hero-portrait-frame hero-reference-frame relative w-full aspect-[4/5] overflow-hidden rounded-[2rem] transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  src={profile.portraitSrc}
                  alt={profile.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 430px, 470px"
                  className="hero-portrait-img object-cover object-[50%_20%]"
                />

                {/* Subtle bottom gradient for seamless integration with the hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                />
              </div>

              {/* Floating "My ability card" badge (like the reference) */}
              <button
                type="button"
                onClick={() => setAbilityOpen(true)}
                className="group absolute bottom-6 left-4 sm:bottom-9 sm:-left-6 z-20 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border backdrop-blur-md shadow-[0_14px_34px_-10px_rgba(0,0,0,0.55)] hover:scale-[1.04] active:scale-[0.98] transition-all cursor-pointer"
                style={{
                  background: "var(--badge-float-bg)",
                  color: "var(--badge-float-fg)",
                  borderColor: "var(--badge-float-border)",
                }}
              >
                <Sparkles
                  className="w-3.5 h-3.5 text-[var(--accent-cyan)] group-hover:rotate-12 transition-transform"
                  aria-hidden="true"
                />
                <span>My ability card</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Status Strip (pinned cleanly on 1px hairline) */}
        <div className="relative z-10 w-full border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 backdrop-blur-sm">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            <span>{profile.availabilityText}</span>
            <span className="hidden sm:inline">{profile.locationText}</span>
            <a
              href="#journey"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
            >
              <span>{profile.scrollHint}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <AbilityCardModal
        isOpen={abilityOpen}
        onClose={() => setAbilityOpen(false)}
      />
    </>
  );
}
