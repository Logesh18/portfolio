"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Building2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import type { ExperienceItem, ProjectItem } from "@/types/portfolio";

interface ExperienceDetailModalProps {
  experience: ExperienceItem;
  onClose: () => void;
  onSelectProject?: (slug: string) => void;
}

export function ExperienceDetailModal({
  experience,
  onClose,
  onSelectProject,
}: ExperienceDetailModalProps) {
  const router = useRouter();

  const handleGoCaseStudy = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    onClose();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio-quest-progress", {
          detail: { questId: "quest-experience", expId: experience.id },
        })
      );
    }
    router.push(`/projects/${slug}`);
  };
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-experience-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card text-foreground shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200 focus:outline-none">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border/80 bg-card/95 backdrop-blur-md px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Briefcase className="h-4 w-4" />
            </span>
            <Badge variant="accent" className="font-mono text-xs capitalize">
              {experience.type} Role
            </Badge>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close experience modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h2 id="modal-experience-title" className="text-2xl font-bold tracking-tight text-foreground">
              {experience.role}
            </h2>
            <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
              {experience.company}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground border-y border-border/70 py-3">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-blue-500" />
              <span>{experience.period}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-blue-500" />
              <span>{experience.location}</span>
            </span>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/20 p-5 space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
              Role & Responsibility Overview
            </span>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {experience.summary}
            </p>
          </div>

          {/* Corporate Profile & Official Website */}
          {experience.companyDescription && (
            <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase font-bold text-blue-600 dark:text-blue-400 tracking-wider flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  <span>About {experience.company}</span>
                </span>
                {experience.companyUrl && (
                  <a
                    href={experience.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>Visit Official Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                {experience.companyDescription}
              </p>
            </div>
          )}

          {/* Delivered Projects Breakdown */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Delivered Projects ({experience.projects.length})
            </h4>

            <div className="space-y-4">
              {experience.projects.map((proj) => (
                <div
                  key={proj.projectSlug}
                  className="rounded-xl border border-border/90 bg-card p-5 space-y-3.5 shadow-sm hover:border-blue-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2.5">
                    <h5 className="text-base font-semibold text-foreground">
                      {proj.name}
                    </h5>
                    {onSelectProject ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(proj.projectSlug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>View Project Popup</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <Link
                        href={`/projects/${proj.projectSlug}`}
                        onClick={(e) => handleGoCaseStudy(e, proj.projectSlug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>

                  <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                    {proj.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-border/50 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <TechPill key={tech} name={tech} variant="compact" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-border/80 bg-card/90 px-6 py-4 flex items-center justify-end gap-2 text-xs">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border bg-background px-4 py-2 font-medium text-foreground hover:bg-muted/70 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
