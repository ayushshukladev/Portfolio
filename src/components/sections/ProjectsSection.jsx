"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FolderGit2 } from "lucide-react";
import { projects, projectsSectionMeta } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectOverviewModal } from "@/components/ui/ProjectOverviewModal";

const filters = ["All Projects", "Full Stack", "AI / Machine Learning", "Computer Vision"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const filteredProjects = useMemo(
    () => activeFilter === "All Projects" ? projects : projects.filter((project) => project.filter === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <section id="projects" aria-labelledby="projects-heading" className="relative w-full py-24 sm:py-32 overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-primary)] scroll-mt-16">
        <div aria-hidden="true" className="projects-grid absolute inset-0 opacity-50" />
        <motion.div aria-hidden="true" animate={prefersReducedMotion ? undefined : { opacity: [0.08, 0.16, 0.08], scale: [1, 1.08, 1] }} transition={{ duration: 8, repeat: Infinity }} className="absolute -top-32 left-[15%] h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[140px]" />
        <motion.div aria-hidden="true" animate={prefersReducedMotion ? undefined : { opacity: [0.07, 0.14, 0.07], x: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute bottom-0 right-[-100px] h-[480px] w-[480px] rounded-full bg-purple-600/20 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <motion.header initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} className="mb-10 sm:mb-14">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-cyan-400" />
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
                <FolderGit2 className="h-3.5 w-3.5" />
                Selected Works / 2024 — 2026
              </span>
            </div>
            <h2 id="projects-heading" className="font-display text-[clamp(2.55rem,6vw,5.6rem)] font-bold leading-[0.92] tracking-[-0.055em] text-[var(--text-primary)]">
              {projectsSectionMeta.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">{projectsSectionMeta.subtitle}</p>
          </motion.header>

          <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects">
            {filters.map((filter) => (
              <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${activeFilter === filter ? "border-cyan-300/70 bg-cyan-300 text-slate-950 shadow-[0_0_28px_rgba(34,211,238,.22)]" : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-cyan-300/40 hover:text-cyan-200"}`}>
                {filter}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} featured={project.id === "mern-ecommerce" && activeFilter === "All Projects"} onOpen={() => setSelectedProject(project)} />
            ))}
          </motion.div>
        </div>
      </section>
      <ProjectOverviewModal project={selectedProject} isOpen={Boolean(selectedProject)} onClose={() => setSelectedProject(null)} />
    </>
  );
}
