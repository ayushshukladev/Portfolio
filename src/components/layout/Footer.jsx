"use client";

import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { LinkedinIcon } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <a href="#home" className="font-display text-2xl font-bold text-[var(--text-primary)]">
              {profile.monogram}<span className="text-[var(--accent-cyan)]">.</span>
            </a>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {profile.name} — Software Development Engineer.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a href={`mailto:${profile.email}`} aria-label="Email Ayush" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"><Mail className="h-4 w-4" /></a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"><GithubIcon className="h-4 w-4" /></a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"><LinkedinIcon className="h-4 w-4" /></a>
            <a href="#home" aria-label="Back to top" className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] transition hover:bg-[var(--accent-cyan)]"><ArrowUp className="h-4 w-4" /></a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ayush Shukla. All rights reserved.</p>
          <p>Built with Next.js &amp; React.</p>
        </div>
      </div>
    </footer>
  );
}
