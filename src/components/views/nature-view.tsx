"use client";

import { TypewriterText } from "@/components/ui/typewriter-text";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Download,
  FileText,
  Github,
  GraduationCap,
  Leaf,
  Linkedin,
  Mail,
  MapPin,
  Sprout,
} from "lucide-react";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { cn } from "@/lib/utils/cn";
import type {
  ProfileData,
  ExperienceItem,
  ProjectItem,
  ProjectCategory,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface NatureViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

/** One colour per domain, reused everywhere a project appears. */
const DOMAIN_STYLE: Record<ProjectCategory, { dot: string; chip: string; bar: string; label: string }> = {
  "Enterprise & Asset Management": {
    label: "Enterprise & IoT",
    dot: "bg-emerald-500",
    bar: "from-emerald-400 to-teal-500",
    chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  Healthcare: {
    label: "Healthcare",
    dot: "bg-rose-500",
    bar: "from-rose-400 to-pink-500",
    chip: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30",
  },
  "Low-Code & Enterprise Pricing": {
    label: "Low-Code",
    dot: "bg-violet-500",
    bar: "from-violet-400 to-indigo-500",
    chip: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30",
  },
  "Mobile & Warehouse IoT": {
    label: "Mobile & Warehouse",
    dot: "bg-amber-500",
    bar: "from-amber-400 to-orange-500",
    chip: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
  "Digital Identity & Security": {
    label: "Identity & Access",
    dot: "bg-sky-500",
    bar: "from-sky-400 to-blue-500",
    chip: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30",
  },
  "EdTech & Cloud": {
    label: "EdTech & Cloud",
    dot: "bg-cyan-500",
    bar: "from-cyan-400 to-teal-500",
    chip: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
  },
  Freelance: {
    label: "Freelance",
    dot: "bg-lime-500",
    bar: "from-lime-400 to-green-500",
    chip: "bg-lime-500/10 text-lime-700 dark:text-lime-300 border-lime-500/30",
  },
};

const CARD =
  "rounded-3xl border border-white/60 dark:border-white/10 bg-white/75 dark:bg-slate-900/65 backdrop-blur-xl shadow-[0_8px_30px_rgba(16,94,74,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]";

function SectionTitle({ eyebrow, title, hint }: { eyebrow: string; title: string; hint?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
          <Leaf className="h-3.5 w-3.5" />
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      </div>
      {hint && <p className="text-sm text-slate-600 dark:text-slate-400">{hint}</p>}
    </div>
  );
}

export function NatureView({
  profile,
  experiences,
  allProjects,
  skills,
  education,
  certifications,
  publications,
}: NatureViewProps) {
  const modal = usePortfolioModal();
  const reduceMotion = useReducedMotion();
  const [domain, setDomain] = useState<ProjectCategory | "all">("all");

  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

  const projectBySlug = useMemo(
    () => Object.fromEntries(allProjects.map((p) => [p.slug, p])),
    [allProjects]
  );

  const domains = useMemo(
    () => Array.from(new Set(allProjects.map((p) => p.domain))),
    [allProjects]
  );

  const visibleProjects = useMemo(() => {
    const list = domain === "all" ? allProjects : allProjects.filter((p) => p.domain === domain);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [domain, allProjects]);

  const fullTimeCount = experiences.filter((e) => e.type === "full-time").length;
  const cgpa = education[0]?.score.replace(/CGPA:\s*/i, "").replace(/\s*\/\s*10/, "") ?? "";
  const linkedIn = profile.socialLinks.find((s) => s.id === "linkedin");
  const gitHub = profile.socialLinks.find((s) => s.id === "github");

  const stats = [
    { value: profile.experienceYears.replace(/\s*Years?/i, ""), label: "Years building" },
    { value: String(fullTimeCount), label: "Companies" },
    { value: String(allProjects.length), label: "Projects shipped" },
    { value: cgpa, label: "B.E. CGPA" },
  ];

  const openAssistant = () => window.dispatchEvent(new CustomEvent("open-portfolio-assistant"));

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 pb-24 pt-8 sm:pt-12 space-y-20 sm:space-y-28 text-slate-800 dark:text-slate-200">
      {/* ================= HERO ================= */}
      <section id="nature-overview" className="scroll-mt-24">
        <div className="grid items-center gap-8 md:gap-10 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.35fr_1fr]">
          <motion.div {...reveal} className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-white/70 dark:bg-slate-900/60 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300 backdrop-blur">
              <Sprout className="h-3.5 w-3.5" />
              {profile.role.split("|")[0].trim()} · {profile.currentEmployer}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-[2.6rem] lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 dark:from-emerald-300 dark:via-teal-300 dark:to-sky-300 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="min-h-[2.5rem] text-xl sm:text-3xl md:text-2xl lg:text-3xl font-bold text-slate-800 dark:text-slate-100">
              <span className="text-slate-500 dark:text-slate-400">I&apos;m a </span>
              <TypewriterText
                className="text-emerald-600 dark:text-emerald-300"
                cursorClassName="bg-emerald-500 dark:bg-emerald-300"
              />
            </p>
            <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">{profile.headline}</p>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#nature-projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:shadow-emerald-600/40"
              >
                See my work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/documents/Logesh_T_Resume.pdf"
                download="Logesh_T_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 dark:border-slate-600 bg-white/80 dark:bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 backdrop-blur transition hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <a
                href="/documents/Logesh_T_CV.pdf"
                download="Logesh_T_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 dark:border-slate-600 bg-white/80 dark:bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 backdrop-blur transition hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" /> CV
              </a>
              {linkedIn && (
                <a href={linkedIn.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="rounded-full border border-slate-300/80 dark:border-slate-600 bg-white/80 dark:bg-slate-900/70 p-2.5 text-sky-700 dark:text-sky-300 transition hover:-translate-y-0.5">
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {gitHub && (
                <a href={gitHub.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="rounded-full border border-slate-300/80 dark:border-slate-600 bg-white/80 dark:bg-slate-900/70 p-2.5 text-slate-800 dark:text-slate-100 transition hover:-translate-y-0.5">
                  <Github className="h-4 w-4" />
                </a>
              )}
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-rose-500" /> {profile.location}
              </span>
            </div>
          </motion.div>

          <motion.div
            {...(reduceMotion ? {} : { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.8, delay: 0.15 } })}
            className="relative mx-auto w-full max-w-[18rem] sm:max-w-xs lg:max-w-sm"
          >
            <div className="animate-float-subtle">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-300/60 via-sky-300/50 to-amber-200/60 dark:from-emerald-500/25 dark:via-sky-500/20 dark:to-violet-500/25 blur-2xl" />
            <div className={cn(CARD, "relative overflow-hidden p-3")}>
              <div className="relative aspect-square overflow-hidden rounded-[1.4rem]">
                <Image
                  src="/images/logesh-profile.jpg"
                  alt={`${profile.name} portrait`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 380px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-1 pt-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl px-1 py-2 text-center">
                    <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300">{s.value}</p>
                    <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CAREER TRAIL ================= */}
      <section id="nature-experience" className="scroll-mt-24">
        <motion.div {...reveal}>
          <SectionTitle eyebrow="Career trail" title="Where I've worked" hint="Tap a project to open its case study" />
        </motion.div>

        <ol className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-emerald-400 before:via-sky-400 before:to-amber-400 sm:before:left-[23px]">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.id}
              {...reveal}
              transition={{ ...(reveal as { transition?: object }).transition, delay: reduceMotion ? 0 : i * 0.08 }}
              className="relative pl-14 sm:pl-16"
            >
              <span
                className={cn(
                  "absolute left-0 top-4 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-4 border-white dark:border-slate-900 text-white shadow-md",
                  exp.type === "freelance" ? "bg-lime-500" : i === 0 ? "bg-emerald-500" : "bg-sky-500"
                )}
              >
                {exp.type === "freelance" ? <Sprout className="h-5 w-5" /> : <Briefcase className="h-5 w-5" />}
              </span>

              <div className={cn(CARD, "p-5 sm:p-6")}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {exp.type === "freelance" ? "Freelance" : exp.role}
                      {exp.type !== "freelance" && (
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300"> · {exp.company}</span>
                      )}
                    </h3>
                    <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">{exp.summary}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-900/5 dark:bg-white/10 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {exp.period}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {exp.projects.map((ep) => {
                    const p = projectBySlug[ep.projectSlug];
                    const style = p ? DOMAIN_STYLE[p.domain] : DOMAIN_STYLE.Freelance;
                    return (
                      <button
                        key={ep.projectSlug}
                        type="button"
                        onClick={() => p && modal.openProjectModal(p)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition hover:-translate-y-0.5 hover:shadow-sm",
                          style.chip
                        )}
                      >
                        <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
                        {ep.name}
                      </button>
                    );
                  })}
                  {exp.type !== "freelance" && (
                    <button
                      type="button"
                      onClick={() => modal.openExperienceModal(exp)}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                    >
                      Role details <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="nature-projects" className="scroll-mt-24">
        <motion.div {...reveal}>
          <SectionTitle eyebrow="Selected work" title={`${allProjects.length} projects across ${domains.length} domains`} />
        </motion.div>

        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by domain">
          {(["all", ...domains] as const).map((d) => {
            const active = domain === d;
            const label = d === "all" ? "All" : DOMAIN_STYLE[d].label;
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDomain(d)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition",
                  active
                    ? "border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow"
                    : "border-slate-300/70 dark:border-slate-600 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50"
                )}
              >
                {d !== "all" && <span className={cn("mr-1.5 inline-block h-2 w-2 rounded-full", DOMAIN_STYLE[d].dot)} />}
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((p, i) => {
            const style = DOMAIN_STYLE[p.domain];
            return (
              <motion.button
                key={p.slug}
                type="button"
                layout={!reduceMotion}
                {...(reduceMotion ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: i * 0.03 } })}
                onClick={() => modal.openProjectModal(p)}
                className={cn(CARD, "group relative flex flex-col overflow-hidden p-0 text-left transition hover:-translate-y-1 hover:shadow-xl")}
              >
                <span className={cn("h-1.5 w-full bg-gradient-to-r", style.bar)} />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn("rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", style.chip)}>{style.label}</span>
                    {p.featured && (
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-300">★ Featured</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">{p.subtitle}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {p.stack.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-md bg-slate-900/5 dark:bg-white/10 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                        {t}
                      </span>
                    ))}
                    {p.stack.length > 3 && (
                      <span className="px-1 py-0.5 text-[11px] text-slate-500">+{p.stack.length - 3}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/70 dark:border-slate-700/60 pt-3 text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      {p.originType === "freelance" ? "Freelance" : p.employer.replace(/ Pvt\. Ltd\.| Solutions/g, "")}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300 group-hover:gap-2 transition-all">
                      Case study <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="nature-skills" className="scroll-mt-24">
        <motion.div {...reveal}>
          <SectionTitle eyebrow="Toolkit" title="What I work with" />
        </motion.div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((g) => (
            <motion.div key={g.id} {...reveal} className={cn(CARD, "p-5")}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">{g.category}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <TechPill key={s} name={s} variant="compact" />
                ))}
              </div>
              {g.isAiAssisted && g.positioningDisclaimer && (
                <p className="mt-3 text-xs italic text-slate-500 dark:text-slate-400">{g.positioningDisclaimer}</p>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CREDENTIALS ================= */}
      <section id="nature-credentials" className="scroll-mt-24">
        <motion.div {...reveal}>
          <SectionTitle eyebrow="Foundations" title="Education, certifications & research" />
        </motion.div>
        <div className="grid gap-5 lg:grid-cols-3">
          {education.slice(0, 1).map((edu) => (
            <motion.button
              key={edu.id}
              type="button"
              {...reveal}
              onClick={() => modal.openCredentialModal({ type: "education", data: edu })}
              className={cn(CARD, "p-5 text-left transition hover:-translate-y-1")}
            >
              <GraduationCap className="h-6 w-6 text-sky-600 dark:text-sky-300" />
              <h3 className="mt-3 font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{edu.institution}</p>
              <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">{edu.period} · {edu.score}</p>
            </motion.button>
          ))}

          <motion.div {...reveal} className={cn(CARD, "p-5")}>
            <Award className="h-6 w-6 text-amber-500" />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white">Certifications</h3>
            <ul className="mt-2 space-y-2">
              {certifications.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => modal.openCredentialModal({ type: "certification", data: c })}
                    className="text-left text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300">
                    {c.title} <span className="text-xs text-slate-500">· {c.issuer}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...reveal} className={cn(CARD, "p-5")}>
            <FileText className="h-6 w-6 text-violet-500" />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white">IEEE publications</h3>
            <ul className="mt-2 space-y-2">
              {publications.map((pub) => (
                <li key={pub.id}>
                  <button type="button" onClick={() => modal.openCredentialModal({ type: "publication", data: pub })}
                    className="text-left text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300">
                    {pub.title}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="nature-contact" className="scroll-mt-24">
        <motion.div
          {...reveal}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600 dark:from-emerald-700 dark:via-teal-800 dark:to-indigo-800 p-8 sm:p-12 text-white shadow-2xl"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-300/30 blur-3xl" />
          <div className="relative grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Let&apos;s build something useful together.</h2>
              <p className="mt-3 max-w-xl text-white/85">
                Hiring for a full-stack, React/Angular or React Native role? I&apos;m happy to talk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 shadow transition hover:-translate-y-0.5">
                <Mail className="h-4 w-4" /> Contact me
              </Link>
              <button type="button" onClick={openAssistant} className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
                <Bot className="h-4 w-4" /> Ask my AI assistant
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
