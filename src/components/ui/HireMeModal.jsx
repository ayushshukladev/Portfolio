"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, LoaderCircle, X } from "lucide-react";

const opportunityOptions = ["Full Stack Web Development", "Frontend Development", "Backend Development", "Software Development", "Internship Opportunity", "Full-Time Job Opportunity", "Freelance Project", "Other"];
const technologyOptions = ["C++", "Python", "JavaScript", "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Django", "Power BI", "Machine Learning", "Other"];
const collaborationOptions = ["Remote", "On-site", "Hybrid", "Flexible"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initial = {
  opportunity: "", title: "", description: "", responsibilities: "",
  technologies: [], timeline: "", budget: "", collaboration: "",
  name: "", email: "", organization: "", companyWebsite: "", message: "", website: "",
};

export function HireMeModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", escape);
    };
  }, [open, onClose]);

  function setField(key, value) {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validate() {
    const next = {};
    if (step === 0 && !data.opportunity) next.opportunity = "Please select an opportunity type.";
    if (step === 1) {
      if (!data.title) next.title = "Project or job title is required.";
      if (!data.description) next.description = "Please add a short description.";
      if (!data.responsibilities) next.responsibilities = "Please describe the responsibilities or requirements.";
    }
    if (step === 2 && data.technologies.length === 0) next.technologies = "Select at least one technology.";
    if (step === 3) {
      if (!data.timeline) next.timeline = "Please enter an expected timeline.";
      if (!data.collaboration) next.collaboration = "Please select a collaboration type.";
    }
    if (step === 4) {
      if (!data.name) next.name = "Full name is required.";
      if (!data.email) next.email = "Work email is required.";
      else if (!emailPattern.test(data.email)) next.email = "Enter a valid email address.";
      if (!data.message) next.message = "Please add a message or additional details.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit() {
    if (!validate() || submitting) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, mode: "inquiry", honeyPot: data.website, technologies: data.technologies.join(", ") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your inquiry.");
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  function nextStep() {
    if (!validate()) return;
    if (step < 4) setStep((value) => value + 1);
    else submit();
  }

  function closeAndReset() {
    onClose();
    window.setTimeout(() => {
      setStep(0); setData(initial); setSubmitted(false); setSubmitError(""); setErrors({});
    }, 250);
  }

  const inputClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeAndReset} className="fixed inset-0 z-[110] flex items-center justify-center bg-[#02040a]/85 p-3 backdrop-blur-md sm:p-6">
          <motion.div role="dialog" aria-modal="true" aria-labelledby="hire-title" initial={{ opacity: 0, scale: 0.96, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: 18 }} onClick={(event) => event.stopPropagation()} className="relative flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] bg-[#f7f7f2] text-slate-950 shadow-[0_40px_140px_rgba(0,0,0,.8)]">
            <div className="flex items-start justify-between border-b border-slate-200 px-5 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-blue-600">Professional inquiry</p>
                <h2 id="hire-title" className="mt-1 font-display text-xl font-bold sm:text-3xl">TELL ME WHAT YOU NEED BUILT.</h2>
              </div>
              <button type="button" onClick={closeAndReset} aria-label="Close inquiry" className="ml-3 rounded-full border border-slate-300 p-2 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>

            {submitted ? (
              <div className="grid min-h-[430px] place-items-center px-6 py-12 text-center">
                <div><CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" /><h3 className="mt-5 font-display text-4xl font-bold">THANK YOU!</h3><p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">Your inquiry has been submitted successfully. I&apos;ll get back to you as soon as possible.</p><button type="button" onClick={closeAndReset} className="mt-7 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white">BACK TO PORTFOLIO</button></div>
              </div>
            ) : (
              <>
                <div className="px-5 pt-5 sm:px-8">
                  <div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500"><span>Step {step + 1} of 5</span><span>{(step + 1) * 20}%</span></div>
                  <div className="h-1 overflow-hidden rounded-full bg-slate-200"><motion.div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" animate={{ width: `${(step + 1) * 20}%` }} /></div>
                </div>
                <div className="overflow-y-auto px-5 py-6 sm:px-8">
                  <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.2 }}>
                      {step === 0 && <>
                        <h3 className="font-display text-2xl font-bold">What type of opportunity are you interested in?</h3>
                        <div className="mt-5 grid gap-2 sm:grid-cols-2">{opportunityOptions.map((option) => <button key={option} type="button" onClick={() => setField("opportunity", option)} className={`rounded-xl border px-4 py-3 text-left text-sm transition ${data.opportunity === option ? "border-blue-500 bg-blue-50 text-blue-800" : "border-slate-200 bg-white hover:border-blue-300"}`}>{option}</button>)}</div>
                      </>}
                      {step === 1 && <>
                        <h3 className="font-display text-2xl font-bold">Tell me a little about your project or opportunity.</h3>
                        <div className="mt-5 space-y-4">{[["title", "Project or job title"], ["description", "Short description"], ["responsibilities", "Expected responsibilities or requirements"]].map(([key, label]) => <label key={key} className="block"><span className="mb-2 block text-xs font-semibold">{label}</span>{key === "title" ? <input className={inputClass} value={data[key]} onChange={(event) => setField(key, event.target.value)} /> : <textarea rows={key === "description" ? 3 : 4} className={inputClass} value={data[key]} onChange={(event) => setField(key, event.target.value)} />}{errors[key] && <span className="mt-1 block text-xs text-red-600">{errors[key]}</span>}</label>)}</div>
                      </>}
                      {step === 2 && <>
                        <h3 className="font-display text-2xl font-bold">Which technologies are involved?</h3>
                        <div className="mt-5 flex flex-wrap gap-2">{technologyOptions.map((technology) => { const active = data.technologies.includes(technology); return <button key={technology} type="button" onClick={() => setField("technologies", active ? data.technologies.filter((item) => item !== technology) : [...data.technologies, technology])} className={`rounded-full border px-4 py-2 text-sm ${active ? "border-blue-500 bg-blue-600 text-white" : "border-slate-300 bg-white"}`}>{technology}</button>; })}</div>
                      </>}
                      {step === 3 && <>
                        <h3 className="font-display text-2xl font-bold">Project expectations</h3>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-xs font-semibold">Expected timeline</span><input className={inputClass} value={data.timeline} onChange={(event) => setField("timeline", event.target.value)} placeholder="e.g. 6–8 weeks" /></label><label><span className="mb-2 block text-xs font-semibold">Project budget (optional)</span><input className={inputClass} value={data.budget} onChange={(event) => setField("budget", event.target.value)} /></label></div>
                        <div className="mt-5"><span className="mb-2 block text-xs font-semibold">Preferred collaboration type</span><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{collaborationOptions.map((option) => <button key={option} type="button" onClick={() => setField("collaboration", option)} className={`rounded-xl border px-3 py-3 text-sm ${data.collaboration === option ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-white"}`}>{option}</button>)}</div></div>
                      </>}
                      {step === 4 && <>
                        <h3 className="font-display text-2xl font-bold">LAST STEP: HOW DO I REACH YOU?</h3>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">{[["name", "Full Name", "Full name"], ["email", "Work Email", "you@company.com"], ["organization", "Company / Organization (optional)", "Organization"], ["companyWebsite", "Company Website (optional)", "https://"]].map(([key, label, placeholder]) => <label key={key} className={key === "organization" || key === "companyWebsite" ? "" : "block"}><span className="mb-2 block text-xs font-semibold">{label}</span><input type={key === "email" ? "email" : "text"} className={inputClass} placeholder={placeholder} value={data[key]} onChange={(event) => setField(key, event.target.value)} />{errors[key] && <span className="mt-1 block text-xs text-red-600">{errors[key]}</span>}</label>)}</div>
                        <label className="mt-4 block"><span className="mb-2 block text-xs font-semibold">Message / Additional Details</span><textarea rows={4} className={inputClass} value={data.message} onChange={(event) => setField("message", event.target.value)} />{errors.message && <span className="mt-1 block text-xs text-red-600">{errors.message}</span>}</label>
                        <input tabIndex={-1} aria-hidden="true" autoComplete="off" value={data.website} onChange={(event) => setField("website", event.target.value)} className="hidden" />
                      </>}
                      {Object.values(errors).some(Boolean) && step !== 1 && step !== 4 && <p className="mt-4 text-xs text-red-600">{Object.values(errors).find(Boolean)}</p>}
                      {submitError && <p role="alert" className="mt-4 text-sm text-red-600">{submitError}</p>}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 sm:px-8">
                  <button type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2.5 text-sm disabled:opacity-40"><ArrowLeft className="h-4 w-4" /> Back</button>
                  <button type="button" disabled={submitting} onClick={nextStep} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60">{submitting ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending...</> : step === 4 ? <>SEND INQUIRY <ArrowRight className="h-4 w-4" /></> : <>Next <ArrowRight className="h-4 w-4" /></>}</button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
