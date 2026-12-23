"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowRight, CheckCircle2, LoaderCircle, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { LinkedinIcon } from "@/components/ui/SocialLinks";
import { HireMeModal } from "@/components/ui/HireMeModal";

export function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [general, setGeneral] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [generalStatus, setGeneralStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const open = () => setModalOpen(true);
    window.addEventListener("open-hire-modal", open);
    return () => window.removeEventListener("open-hire-modal", open);
  }, []);

  async function submitGeneral(event) {
    event.preventDefault();
    setGeneralStatus({ type: "", text: "" });
    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...general, mode: "general", honeyPot: general.website }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your message.");
      setGeneral({ name: "", email: "", subject: "", message: "", website: "" });
      setGeneralStatus({ type: "success", text: "Message sent successfully. I'll get back to you soon." });
    } catch (error) {
      setGeneralStatus({ type: "error", text: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  const cards = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: GithubIcon, label: "GitHub", value: "ayushshukladev", href: profile.githubUrl },
    { icon: LinkedinIcon, label: "LinkedIn", value: "Connect on LinkedIn", href: profile.linkedinUrl },
    { icon: MapPin, label: "Location", value: "Uttar Pradesh, India", href: null },
  ];

  return (
    <>
      <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-24 text-[var(--text-primary)] sm:py-32">
        <div aria-hidden="true" className="absolute left-1/2 top-12 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <motion.header initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">05 / Contact</p>
            <h2 id="contact-heading" className="font-display text-[clamp(3rem,8vw,7.5rem)] font-bold leading-[0.86] tracking-[-0.06em] text-[var(--text-primary)]">LET&apos;S CONNECT.</h2>
            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">Have an idea, opportunity or just want to talk about technology? I&apos;d love to hear from you.</p>
              <a href="#contact-form" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-3 text-sm font-bold text-[var(--pill-fg)] transition-all hover:bg-[var(--accent-cyan)]">LET&apos;S TALK <ArrowRight className="h-4 w-4" /></a>
            </div>
          </motion.header>

          <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-emerald-600"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> OPEN TO OPPORTUNITIES</div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {cards.map(({ icon: Icon, label, value, href }) => {
                  const content = <><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-cyan)]"><Icon className="h-5 w-5" /></span><span><span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)]">{label}</span><span className="mt-1 block text-sm text-[var(--text-primary)]">{value}</span></span><ArrowDownRight className="ml-auto h-4 w-4 text-[var(--text-muted)]" /></>;
                  return href ? <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-[var(--border-strong)]">{content}</a> : <div key={label} className="flex items-center gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 backdrop-blur-xl">{content}</div>;
                })}
              </div>
              <button type="button" onClick={() => setModalOpen(true)} className="mt-5 w-full rounded-2xl border border-[var(--border-strong)] bg-gradient-to-r from-blue-500/15 to-purple-500/15 px-5 py-4 text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent-cyan)]">Start a detailed inquiry →</button>
            </div>

            <form id="contact-form" onSubmit={submitGeneral} className="rounded-[28px] bg-[#f7f7f2] p-5 text-slate-950 shadow-[0_32px_100px_-45px_rgba(34,211,238,.35)] sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">General inquiry</p><h3 className="mt-1 font-display text-2xl font-bold">Send a message</h3></div>
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["name", "Name", "Your name"],
                  ["email", "Email", "you@company.com"],
                  ["subject", "Subject", "What is this about?"],
                ].map(([key, label, placeholder]) => (
                  <label key={key} className={key === "subject" ? "sm:col-span-2" : ""}>
                    <span className="mb-2 block text-xs font-semibold text-slate-700">{label}</span>
                    <input required={key !== "subject"} type={key === "email" ? "email" : "text"} value={general[key]} onChange={(event) => setGeneral((prev) => ({ ...prev, [key]: event.target.value }))} placeholder={placeholder} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
                  </label>
                ))}
                <label className="sm:col-span-2"><span className="mb-2 block text-xs font-semibold text-slate-700">Message</span><textarea required rows={5} value={general.message} onChange={(event) => setGeneral((prev) => ({ ...prev, message: event.target.value }))} placeholder="Tell me about your idea or opportunity..." className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" /></label>
                <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={general.website} onChange={(event) => setGeneral((prev) => ({ ...prev, website: event.target.value }))} className="hidden" />
              </div>
              {generalStatus.text && <p role="status" className={`mt-4 flex items-center gap-2 text-sm ${generalStatus.type === "success" ? "text-emerald-700" : "text-red-600"}`}>{generalStatus.type === "success" && <CheckCircle2 className="h-4 w-4" />}{generalStatus.text}</p>}
              <button disabled={submitting} type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending...</> : <>Send message <ArrowRight className="h-4 w-4" /></>}</button>
            </form>
          </div>
        </div>
      </section>
      <HireMeModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
