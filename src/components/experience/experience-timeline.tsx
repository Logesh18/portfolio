"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Calendar, Globe, Maximize2, CheckCircle2, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
  onOpenExperienceModal?: (exp: ExperienceItem) => void;
}

export function ExperienceTimeline({
  experiences,
  onOpenExperienceModal,
}: ExperienceTimelineProps) {
  let modalContext: ReturnType<typeof usePortfolioModal> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    modalContext = usePortfolioModal();
  } catch {
    modalContext = null;
  }

  const handleOpenExp = (exp: ExperienceItem) => {
    if (onOpenExperienceModal) {
      onOpenExperienceModal(exp);
    } else if (modalContext) {
      modalContext.openExperienceModal(exp);
    }
  };

  const handleOpenProjectSlug = (e: React.MouseEvent, slug: string) => {
    if (modalContext) {
      e.preventDefault();
      const snapshot = getPortfolioSnapshot();
      const proj = snapshot.allProjects.find((p) => p.slug === slug);
      if (proj) {
        modalContext.openProjectModal(proj);
      }
    }
  };

  const employmentRoles = experiences.filter((e) => e.type === "full-time");
  const freelanceRoles = experiences.filter((e) => e.type === "freelance");

  return (
    <div className="space-y-12">
      {/* Full-Time Employment Hierarchy */}
      <div className="space-y-8">
        {employmentRoles.map((exp, idx) => (
          <div
            key={exp.id}
            className="group relative rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 sm:p-8 shadow-sm hover:border-blue-500/40 hover:shadow-xl dark:hover:shadow-blue-500/5 transition-all duration-300"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border/70 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {exp.company}
                  </h3>
                  {idx === 0 ? (
                    <Badge variant="accent" className="font-mono text-xs">
                      Current Role
                    </Badge>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handleOpenExp(exp)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md hover:bg-blue-500/20 transition-colors ml-auto sm:ml-2"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>View Role Popup</span>
                  </button>
                </div>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {exp.role}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                  <span>{exp.period}</span>
                </span>
                <span>{exp.location}</span>
              </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {exp.summary}
            </p>

            {/* Verified Corporate Profile & Official Website */}
            {exp.companyDescription && (
              <div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase font-bold text-blue-600 dark:text-blue-400 tracking-wider flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>About {exp.company}</span>
                  </span>
                  {exp.companyUrl && (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <span>Visit Official Website</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {exp.companyDescription}
                </p>
              </div>
            )}

            {/* Nested Project Contributions */}
            <div className="mt-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                <span>Key Projects & Contributions ({exp.projects.length})</span>
                <span className="text-[11px] text-blue-500 font-normal">
                  ✦ Click any project name for instant details popup
                </span>
              </p>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {exp.projects.map((proj) => (
                  <div
                    key={proj.projectSlug}
                    onClick={(e) => handleOpenProjectSlug(e, proj.projectSlug)}
                    className="flex flex-col justify-between rounded-xl border border-border/80 bg-background/60 p-4 space-y-3 hover:border-blue-500/50 hover:bg-background/90 transition-all cursor-pointer group/proj shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/projects/${proj.projectSlug}`}
                          onClick={(e) => handleOpenProjectSlug(e, proj.projectSlug)}
                          className="text-sm font-bold text-foreground group-hover/proj:text-blue-600 dark:group-hover/proj:text-blue-400 inline-flex items-center gap-1"
                        >
                          <span>{proj.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded">
                          Popup
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                        {proj.highlights.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-1.5">
                            <span className="text-blue-500 mt-1 shrink-0">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-2 border-t border-border/50">
                      {proj.stack.map((tech) => (
                        <TechPill key={tech} name={tech} variant="compact" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Freelance Work Section */}
      {freelanceRoles.length > 0 && (
        <div className="space-y-6 pt-4">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <Globe className="h-5 w-5 text-emerald-500" aria-hidden="true" />
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              Independent Delivery & Freelance Client Engagements
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {freelanceRoles.map((exp) => (
              <div
                key={exp.id}
                className="group rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 space-y-4 shadow-sm hover:border-emerald-500/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3 border-b border-border/70 pb-3">
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {exp.company}
                    </h4>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {exp.role}
                    </p>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs shrink-0">
                    {exp.period}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {exp.summary}
                </p>

                {/* Corporate Background for Freelance Organization */}
                {exp.companyDescription && (
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 tracking-wider flex items-center gap-1.5">
                        <Building2 className="h-3 w-3" />
                        <span>About {exp.company}</span>
                      </span>
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <span>Verified Link</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-foreground/85 leading-relaxed">
                      {exp.companyDescription}
                    </p>
                  </div>
                )}

                <div className="space-y-3 pt-2">
                  {exp.projects.map((proj) => (
                    <div
                      key={proj.projectSlug}
                      onClick={(e) => handleOpenProjectSlug(e, proj.projectSlug)}
                      className="rounded-xl border border-border/70 bg-background/60 p-3.5 space-y-2 cursor-pointer hover:border-emerald-500/50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={`/projects/${proj.projectSlug}`}
                          onClick={(e) => handleOpenProjectSlug(e, proj.projectSlug)}
                          className="text-xs font-bold text-foreground hover:text-emerald-500 inline-flex items-center gap-1"
                        >
                          <span>{proj.name}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                          Popup
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {proj.highlights[0]}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {proj.stack.map((tech) => (
                          <TechPill key={tech} name={tech} variant="compact" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
