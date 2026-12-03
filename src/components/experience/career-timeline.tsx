"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Briefcase, ChevronDown, MapPin, Sprout } from "lucide-react";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { cn } from "@/lib/utils/cn";
import type { ExperienceItem, ProjectItem } from "@/types/portfolio";

interface CareerTimelineProps {
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  experienceYears: string;
}

const ACCENTS = [
  { node: "from-emerald-400 to-teal-500", ring: "ring-emerald-400/30", text: "text-emerald-600 dark:text-emerald-400", chip: "hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300", bar: "from-emerald-400 to-teal-500" },
  { node: "from-sky-400 to-blue-500", ring: "ring-sky-400/30", text: "text-sky-600 dark:text-sky-400", chip: "hover:border-sky-400 hover:text-sky-700 dark:hover:text-sky-300", bar: "from-sky-400 to-blue-500" },
  { node: "from-violet-400 to-indigo-500", ring: "ring-violet-400/30", text: "text-violet-600 dark:text-violet-400", chip: "hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300", bar: "from-violet-400 to-indigo-500" },
  { node: "from-amber-400 to-orange-500", ring: "ring-amber-400/30", text: "text-amber-600 dark:text-amber-400", chip: "hover:border-amber-400 hover:text-amber-700 dark:hover:text-amber-300", bar: "from-amber-400 to-orange-500" },
];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Parses "22 Jan 2024 – Present" / "Jul 2021 – Oct 2023" into month indexes. */
function parsePeriod(period: string, now: Date) {
  const found = [...period.matchAll(/([A-Za-z]{3})[a-z]*\s+(\d{4})/g)].map(
    (m) => ({ m: MONTHS.indexOf(m[1].toLowerCase()), y: Number(m[2]) })
  ).filter((d) => d.m >= 0);
  if (found.length === 0) return null;
  const start = found[0];
  const end = /present/i.test(period) ? { m: now.getMonth(), y: now.getFullYear() } : found[1] ?? start;
  const months = Math.max(1, (end.y - start.y) * 12 + (end.m - start.m) + 1);
  return { startYear: start.y, months, current: /present/i.test(period) };
}

function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo${m > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
}

function initials(name: string) {
  const word = name.replace(/Pvt\.|Ltd\.|Solutions|Infosystems/gi, "").trim().split(/\s+/)[0] ?? "";
  return word.slice(0, 2).toUpperCase() || "FL";
}

export function CareerTimeline({ experiences, allProjects, experienceYears }: CareerTimelineProps) {
  const modal = usePortfolioModal();
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Duration depends on "today": compute on the client only to avoid hydration mismatch.
  useEffect(() => setNow(new Date()), []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });

  const bySlug = useMemo(() => Object.fromEntries(allProjects.map((p) => [p.slug, p])), [allProjects]);
  const companies = experiences.filter((e) => e.type === "full-time").length;

  return (
    <section id="showcase-experience" className="scroll-mt-24 space-y-10">
      {/* Header */}
      <div className="text-center space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Career timeline</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          {experienceYears} · {companies} companies · {allProjects.length} projects
        </h2>
        <p className="mx-auto max-w-xl text-sm text-muted-foreground">
          Most recent first. Click a project to open its case study, or <span className="font-semibold">Role details</span> for the full list of deliverables.
        </p>
      </div>

      <div ref={containerRef} className="relative mx-auto max-w-6xl overflow-x-clip">
        {/* Spine: track + scroll-driven fill */}
        <div className="absolute top-0 bottom-0 left-5 w-1 -translate-x-1/2 rounded-full bg-border/70 lg:left-1/2" />
        <motion.div
          className="absolute top-0 bottom-0 left-5 w-1 -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-emerald-400 via-sky-500 to-violet-500 lg:left-1/2"
          style={{ scaleY: reduceMotion ? 1 : progress }}
        />

        <ol className="relative space-y-10 lg:space-y-14">
          {experiences.map((exp, idx) => {
            const accent = exp.type === "freelance" ? ACCENTS[3] : ACCENTS[idx % 3];
            const parsed = now ? parsePeriod(exp.period, now) : null;
            const isLeft = idx % 2 === 0;
            const freelance = exp.type === "freelance";
            const isOpen = !!expanded[exp.id];
            const stack = Array.from(
              new Set(exp.projects.flatMap((ep) => bySlug[ep.projectSlug]?.stack ?? ep.stack ?? []))
            ).slice(0, 6);
            const yearLabel = freelance ? "Side" : parsed?.startYear ?? exp.period.match(/\d{4}/)?.[0] ?? "";

            return (
              <li key={exp.id} className="relative lg:grid lg:grid-cols-2 lg:gap-16">
                {/* Node on the spine */}
                <motion.div
                  initial={reduceMotion ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="absolute left-5 top-6 z-10 -translate-x-1/2 lg:left-1/2"
                >
                  <div className={cn("flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-lg ring-4 lg:ring-8", accent.node, accent.ring)}>
                    {freelance ? <Sprout className="h-5 w-5" /> : <Briefcase className="h-5 w-5" />}
                  </div>
                  {parsed?.current && (
                    <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-400/40" />
                  )}
                </motion.div>

                {/* Year label on the opposite side (desktop) */}
                <div className={cn("hidden lg:flex items-start pt-7", isLeft ? "lg:order-2 justify-start pl-12" : "lg:order-1 justify-end pr-12")}>
                  <span className={cn("font-mono text-4xl font-black tracking-tight opacity-80", accent.text)}>{yearLabel}</span>
                </div>

                {/* Card */}
                <motion.article
                  initial={reduceMotion ? false : { opacity: 0, x: isLeft ? -40 : 40, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "relative ml-14 lg:ml-0 overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-sm backdrop-blur transition-shadow hover:shadow-xl",
                    isLeft ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <span className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", accent.bar)} />
                  <div className="p-5 sm:p-6 space-y-4">
                    {/* Title row */}
                    <div className="flex items-start gap-3">
                      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br font-mono text-sm font-black text-white", accent.node)}>
                        {initials(freelance ? "Freelance" : exp.company)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold leading-tight text-foreground">
                          {freelance ? "Freelance projects" : exp.company}
                        </h3>
                        <p className={cn("text-sm font-semibold", accent.text)}>{freelance ? "WordPress websites" : exp.role}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-muted px-2.5 py-1 font-medium text-foreground">{exp.period}</span>
                      {parsed && !freelance && (
                        <span className="rounded-full bg-muted px-2.5 py-1 font-medium text-muted-foreground">{formatDuration(parsed.months)}</span>
                      )}
                      {parsed?.current && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-bold text-emerald-700 dark:text-emerald-300">● Current</span>
                      )}
                      {!freelance && (
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" /> {exp.location}
                        </span>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">{exp.summary}</p>

                    {/* Projects */}
                    <div>
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Projects ({exp.projects.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.projects.map((ep) => {
                          const p = bySlug[ep.projectSlug];
                          return (
                            <button
                              key={ep.projectSlug}
                              type="button"
                              onClick={() => p && modal.openProjectModal(p)}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-lg border border-border bg-background/70 px-2.5 py-1 text-xs font-semibold text-foreground transition hover:-translate-y-0.5",
                                accent.chip
                              )}
                            >
                              {ep.name}
                              <ArrowUpRight className="h-3 w-3 opacity-50" />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Expandable highlights */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-2 overflow-hidden"
                        >
                          {exp.projects.map((ep) => (
                            <li key={ep.projectSlug} className="flex gap-2 text-sm text-foreground/90">
                              <span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br", accent.node)} />
                              <span>
                                <span className="font-semibold">{ep.name}:</span>{" "}
                                <span className="text-muted-foreground">{ep.highlights[0]}</span>
                              </span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>

                    {/* Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {stack.map((t) => (
                          <span key={t} className="rounded bg-muted/80 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => setExpanded((s) => ({ ...s, [exp.id]: !s[exp.id] }))}
                          aria-expanded={isOpen}
                          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                        >
                          {isOpen ? "Hide" : "Highlights"}
                          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", isOpen && "rotate-180")} />
                        </button>
                        {!freelance && (
                          <button
                            type="button"
                            onClick={() => modal.openExperienceModal(exp)}
                            className={cn("inline-flex items-center gap-1 hover:underline", accent.text)}
                          >
                            Role details <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
