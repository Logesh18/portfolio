"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Building2,
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  GitCommit,
  GitBranch,
  Gamepad2,
  Trophy,
  Shield,
  Layers,
} from "lucide-react";
import { useTemplate } from "@/components/layout/template-provider";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { ExperienceSkeleton, useViewMountTransition } from "@/components/ui/portfolio-skeleton";
import type { ExperienceItem } from "@/types/portfolio";

interface DynamicExperienceViewProps {
  experiences: ExperienceItem[];
}

export function DynamicExperienceView({ experiences }: DynamicExperienceViewProps) {
  const { template } = useTemplate();
  const modalContext = usePortfolioModal();
  const { isLoading } = useViewMountTransition(template);

  // If not yet mounted or during layout transition, render the structural skeleton loader
  if (isLoading) {
    return <ExperienceSkeleton template={template} />;
  }

  // Professional layouts (Nature, Showcase, Bento) share the polished card-based sub-pages;
  // only "gamified" should ever fall through to the arcade-styled view at the end.
  if (template === "bento" || template === "nature" || template === "showcase") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-12 animate-in fade-in duration-200">
        <SectionHeader
          eyebrow="Experience // Career History"
          title="Software Engineering Roles & Freelance Delivery"
          description="More than four years of software development experience across enterprise asset management, healthcare frontends, mobile warehouse auditing, low-code platforms, and EdTech."
          rightSlot={
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>Explore All 13 Project Case Studies</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <ExperienceTimeline experiences={experiences} />
      </div>
    );
  }

  if (template === "minimal") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans">
        <div className="border-b border-border/80 pb-4">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
            Executive Ledger // Employment & Delivery History
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Career Progression & Governance Record
          </h1>
          <p className="text-xs text-muted-foreground mt-1 max-w-3xl">
            Verified full-time software engineering roles and independent contractor assignments with corporate overviews and official site references.
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              onClick={() => modalContext.openExperienceModal(exp)}
              className="rounded-2xl border border-border/80 bg-card p-6 space-y-4 hover:border-foreground/40 transition-colors cursor-pointer group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/70 pb-3">
                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {exp.company}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-muted-foreground">
                    {exp.role} • {exp.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    {exp.period}
                  </Badge>
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400 group-hover:underline inline-flex items-center gap-0.5">
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                {exp.summary}
              </p>

              {exp.companyDescription && (
                <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-bold text-muted-foreground">
                      About Organization
                    </span>
                    {exp.companyUrl && (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Official Website</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.companyDescription}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                {exp.projects.map((p) => (
                  <span
                    key={p.projectSlug}
                    className="inline-flex items-center gap-1 rounded-md bg-muted/60 px-2 py-1 text-muted-foreground"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    <span>{p.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (template === "cyber") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-foreground font-bold text-sm">
              git log --career-history --graph --verbose
            </span>
          </div>
          <span className="text-muted-foreground">Branch: HEAD -&gt; production</span>
        </div>

        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              onClick={() => modalContext.openExperienceModal(exp)}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3 cursor-pointer hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                <div className="flex items-center gap-2">
                  <GitCommit className="h-4 w-4 text-yellow-400" />
                  <span className="text-yellow-400 font-bold">
                    commit {Math.random().toString(36).substring(2, 9)}
                  </span>
                  <span className="text-slate-500">({exp.id}.ts)</span>
                </div>
                <span className="text-[11px] text-cyan-400">{exp.period}</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-cyan-300">
                  {exp.role} @ {exp.company}
                </h3>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {exp.summary}
                </p>
              </div>

              {exp.companyDescription && (
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 uppercase">Corporate Metadata:</span>
                    {exp.companyUrl && (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-cyan-400 hover:underline"
                      >
                        {exp.companyUrl} ↗
                      </a>
                    )}
                  </div>
                  <p className="text-slate-400 text-[11px]">{exp.companyDescription}</p>
                </div>
              )}

              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-2 text-[11px] text-slate-400">
                <span className="text-purple-400">Delivered:</span>
                {exp.projects.map((p) => (
                  <span key={p.projectSlug} className="text-emerald-300">
                    [{p.name}]
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Gamified layout
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans select-none">
      <div className="rounded-3xl border border-purple-500/40 bg-gradient-to-b from-purple-500/10 via-card to-card p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-3 border-b border-border/80 pb-4">
          <span className="rounded-2xl bg-purple-500/20 text-purple-400 p-2.5 border border-purple-500/40">
            <Gamepad2 className="h-6 w-6 animate-pulse" />
          </span>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
              Guild Journey // Career Adventure
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
              Guild Stations & Rank Progression (4+ Years)
            </h1>
          </div>
        </div>
        <p className="text-xs text-muted-foreground font-mono">
          Explore Logesh&apos;s journey across commercial development guilds, unlocked roles, and verified corporate ecosystems.
        </p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            onClick={() => modalContext.openExperienceModal(exp)}
            className="group rounded-3xl border border-border/80 bg-card p-6 space-y-4 hover:border-purple-500/50 hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-3">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase font-bold text-purple-500 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                  {idx === 0 ? "🛡️ Current Main Guild" : `⚔️ Station #${experiences.length - idx}`}
                </span>
                <h3 className="text-xl font-bold text-foreground group-hover:text-purple-400 transition-colors">
                  {exp.company}
                </h3>
                <p className="text-xs font-mono font-semibold text-blue-500">
                  {exp.role} • {exp.period}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {exp.location}
                </Badge>
                <span className="rounded-xl bg-purple-500/15 border border-purple-500/30 px-3 py-1 text-xs font-mono font-bold text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all inline-flex items-center gap-1">
                  <span>Guild Intel</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {exp.summary}
            </p>

            {exp.companyDescription && (
              <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-purple-400 uppercase">
                    About Guild: {exp.company}
                  </span>
                  {exp.companyUrl && (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-xs font-bold text-purple-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Official Guild Website</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {exp.companyDescription}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
