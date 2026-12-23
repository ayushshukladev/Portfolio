"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ThemePullCord } from "@/components/ui/ThemePullCord";

function formatLocalClock(date) {
  const timeStr = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .replace(/\s+/g, "")
    .toLowerCase();

  const day = date.getDate();
  const month = new Intl.DateTimeFormat("en-GB", { month: "long" }).format(date);
  const year = date.getFullYear();

  return { timeStr, dateStr: `${day} ${month}, ${year}` };
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const updateClock = () => setClock(formatLocalClock(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isCream = theme === "cream";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-panel border-b border-[var(--border-hairline)] shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto max-w-[1380px] h-[72px] px-5 sm:px-8 lg:px-12 pr-14 sm:pr-20 lg:pr-24 flex items-center justify-between gap-6"
        >
          {/* Left nav links on desktop / Brand mark on mobile */}
          <a
            href="#home"
            className="lg:hidden font-display font-bold text-lg tracking-tight text-[var(--text-primary)]"
          >
            {profile.monogram}
            <span className="text-[var(--accent-cyan)]">.</span>
          </a>

          <ul className="hidden lg:flex items-center gap-7 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[var(--accent-cyan)] after:transition-all hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls: Local Time pill (desktop) + mobile menu button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-hire-modal"))}
              className="hidden sm:inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2 text-xs font-bold tracking-[0.12em] text-slate-950 shadow-[0_0_24px_rgba(34,211,238,.18)] transition-transform hover:-translate-y-0.5"
            >
              HIRE ME
            </button>
            <div
              aria-live="polite"
              className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md text-[12px] text-[var(--text-secondary)] whitespace-nowrap"
            >
              <span>Local time</span>
              <span className="font-mono font-semibold text-[var(--text-primary)]">
                {clock ? clock.timeStr : "--:--"}
              </span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span className="font-medium text-[var(--text-secondary)]">
                {clock ? clock.dateStr : "Loading"}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isCream ? "Switch to Black theme" : "Switch to Cream theme"}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {isCream ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden glass-panel border-t border-[var(--border-hairline)] px-6 py-5"
            >
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.dispatchEvent(new Event("open-hire-modal"));
                }}
                className="mt-4 w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950"
              >
                HIRE ME
              </button>
              {clock && (
                <p className="mt-4 pt-3 border-t border-[var(--border-hairline)] text-xs font-mono text-[var(--text-secondary)]">
                  Local time {clock.timeStr} · {clock.dateStr}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Tactile hanging pull-cord switch for Cream <-> Black theme */}
      <ThemePullCord />
    </>
  );
}
