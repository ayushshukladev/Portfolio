"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Eye } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

const techMarks = {
  "React.js": "Re", "JavaScript": "JS", "HTML5": "5", "CSS3": "3", "Tailwind CSS": "Tw",
  "Node.js": "No", "Express.js": "Ex", "REST APIs": "API", "MongoDB": "Mo", "Mongoose": "Mg",
  "JWT": "JWT", "bcrypt.js": "Bc", "Git": "Git", "GitHub": "GH", "VS Code": "VS", "Postman": "Pm",
  "Python": "Py", "Pandas": "Pd", "NumPy": "Np", "Matplotlib": "Mp", "Seaborn": "Sb",
  "Scikit-learn": "Sk", "Jupyter Notebook": "Jn", "OpenCV": "CV", "Face Recognition": "FR",
  "Django": "Dj", "Bootstrap": "Bs", "SQLite / MySQL": "DB",
};

function technologies(project) {
  return [...new Set(project.technologyGroups.flatMap((group) => group.items))];
}

export function ProjectCard({ project, index = 0, featured = false, onOpen }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();
  const allTech = technologies(project);

  const handleMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -5, y: x * 5 });
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : index * 0.08 }}
      animate={{ rotateX: tilt.x, rotateY: tilt.y, y: tilt.x || tilt.y ? -4 : 0 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => onOpen()}
      style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
      className={`group relative cursor-pointer overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0a1020]/90 p-[1px] shadow-[0_30px_90px_-45px_rgba(0,0,0,.9)] transition-shadow duration-500 hover:border-cyan-300/45 hover:shadow-[0_35px_100px_-38px_rgba(34,211,238,.32)] ${featured ? "lg:col-span-2" : ""}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 projects-card-glow" />
      <div className={`relative z-10 h-full overflow-hidden rounded-[27px] bg-[#090e1d]/95 text-slate-50 ${featured ? "lg:grid lg:grid-cols-[1.18fr_.82fr]" : ""}`}>
        <div className="relative overflow-hidden">
          <div className={`relative ${featured ? "aspect-[16/10] lg:h-full lg:min-h-[520px]" : "aspect-[16/10]"}`}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              unoptimized
              preload={index === 0}
              sizes={featured ? "(max-width:1024px) 100vw, 65vw" : "(max-width:768px) 100vw, 50vw"}
              className="object-contain bg-[#090d1b] transition-transform duration-700 group-hover:scale-[1.055]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#090e1d] via-transparent to-transparent" />
            <span className="absolute left-5 top-5 rounded-full border border-cyan-300/30 bg-[#050816]/80 px-3 py-1 font-mono text-[11px] tracking-[0.22em] text-cyan-300 backdrop-blur-md">{project.number}</span>
            <span className="absolute right-5 top-5 rounded-full border border-emerald-300/30 bg-emerald-950/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">Completed</span>
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">{project.category}</p>
          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-slate-50 sm:text-3xl">
            {project.title}
            {project.subtitle && <span className="mt-1 block text-sm font-medium text-blue-300 sm:text-base">{project.subtitle}</span>}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{project.description}</p>

          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">Technology Stack</p>
            <div className="flex flex-wrap gap-2">
              {allTech.map((tech) => (
                <span key={tech} title={tech} className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-2.5 py-1 text-[11px] text-slate-200 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <b className="grid h-5 w-5 place-items-center rounded-md bg-gradient-to-br from-cyan-400/30 to-purple-500/30 font-mono text-[8px] text-cyan-200">{techMarks[tech] || tech.slice(0, 2)}</b>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-white/[0.08] pt-5">
            <p className="mb-2.5 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">Key Features</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-xs leading-snug text-slate-300"><span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />{feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(); }} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(34,211,238,.25)]"><Eye className="h-4 w-4" /> Details</button>
            <a href={project.githubUrl} onClick={(event) => event.stopPropagation()} target="_blank" rel="noopener noreferrer" title={project.isPlaceholderGithub ? "Placeholder URL — update in projects.js" : `View ${project.title} on GitHub`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-4 py-2.5 text-xs font-medium text-slate-100 transition-all hover:border-cyan-300/50"><GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a href={project.liveDemoUrl} onClick={(event) => event.stopPropagation()} target="_blank" rel="noopener noreferrer" title={project.isPlaceholderDemo ? "Placeholder URL — update in projects.js" : `Open ${project.title} live demo`} className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-cyan-300">Live Demo <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
