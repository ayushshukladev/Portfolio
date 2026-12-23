"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Layers3, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

export function ProjectOverviewModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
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
      {isOpen && project && (
        <motion.div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02040a]/85 p-3 backdrop-blur-md sm:p-6">
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: 16 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()} className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-cyan-300/20 bg-[#090e1d] shadow-[0_40px_120px_rgba(0,0,0,.85)]">
            <div className="sticky top-0 z-30 flex justify-end p-3">
              <button type="button" onClick={onClose} aria-label="Close project details" className="rounded-full border border-white/15 bg-[#050816]/85 p-2.5 text-slate-300 backdrop-blur-md hover:border-cyan-300/60 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="px-5 pb-7 sm:px-8 sm:pb-10">
              <div className="relative -mt-14 mb-7 aspect-[16/8] overflow-hidden rounded-2xl border border-white/10">
                <Image src={project.image} alt={project.imageAlt} fill unoptimized className="object-contain bg-[#090d1b]" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#090e1d] via-transparent to-transparent" />
              </div>
              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">Project {project.number} / {project.category}</p>
                  <h2 id="project-modal-title" className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">{project.title}{project.subtitle && <span className="mt-1 block text-lg text-blue-300 sm:text-xl">{project.subtitle}</span>}</h2>
                  <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">{project.description}</p>

                  <div className="mt-7">
                    <h3 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400"><Layers3 className="h-4 w-4 text-cyan-300" /> Architecture Overview</h3>
                    <p className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.045] p-4 font-mono text-xs leading-relaxed text-cyan-100">{project.architecture}</p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">Complete Technology Stack</h3>
                  <div className="space-y-3">
                    {project.technologyGroups.map((group) => (
                      <div key={group.label} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-300">{group.label}</p>
                        <div className="flex flex-wrap gap-1.5">{group.items.map((item) => <span key={item} className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-slate-300">{item}</span>)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-7">
                <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">Key Features</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />{feature}</li>)}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" title={project.isPlaceholderGithub ? "Placeholder URL — update in projects.js" : `View ${project.title} on GitHub`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-medium text-slate-100 hover:border-cyan-300/50"><GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight className="h-4 w-4" /></a>
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" title={project.isPlaceholderDemo ? "Placeholder URL — update in projects.js" : `Open ${project.title} live demo`} className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300">Live Demo <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
