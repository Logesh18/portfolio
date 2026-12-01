"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
  Bot,
  ExternalLink,
  Terminal,
  Gamepad2,
  Trophy,
  Flame,
  Swords,
} from "lucide-react";
import { useTemplate } from "@/components/layout/template-provider";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { ProjectDetailSkeleton, useViewMountTransition } from "@/components/ui/portfolio-skeleton";
import type { ProjectItem } from "@/types/portfolio";

interface DynamicProjectDetailViewProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
  currentIndex: number;
  totalProjects: number;
}

export function DynamicProjectDetailView({
  project,
  prevProject,
  nextProject,
  currentIndex,
  totalProjects,
}: DynamicProjectDetailViewProps) {
  const { template } = useTemplate();
  const { isLoading } = useViewMountTransition(template);

  // If not yet mounted or during layout transition, render the structural skeleton loader
  if (isLoading) {
    return <ProjectDetailSkeleton template={template} />;
  }

  // Carousel Header bar shared across all layouts
  const navigationBar = (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs font-mono">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to All 13 Projects</span>
      </Link>

      <div className="flex items-center gap-3">
        <Link
          href={`/projects/${prevProject.slug}`}
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>&larr; Prev</span>
          <span className="hidden sm:inline">({prevProject.title})</span>
        </Link>
        <span className="text-border">|</span>
        <span className="text-blue-500 font-bold">
          {currentIndex + 1} of {totalProjects}
        </span>
        <span className="text-border">|</span>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="hidden sm:inline">({nextProject.title})</span>
          <span>Next &rarr;</span>
        </Link>
      </div>
    </div>
  );

  // 1. CYBER TERMINAL LAYOUT
  if (template === "cyber") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 font-mono text-xs animate-in fade-in duration-200">
        {navigationBar}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-foreground font-bold">cat /projects/{project.slug}.spec.ts</span>
          </div>
          <span className="text-emerald-400">[100% PRODUCTION VERIFIED]</span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 text-slate-300 shadow-2xl">
          <p><span className="text-purple-400">export const</span> <span className="text-yellow-400">{project.title.replace(/\s+/g, "")}Spec</span> = {"{"}</p>
          <div className="pl-6 space-y-1">
            <p><span className="text-blue-400">title</span>: <span className="text-emerald-300">&quot;{project.title}&quot;</span>,</p>
            <p><span className="text-blue-400">organization</span>: <span className="text-emerald-300">&quot;{project.employer}&quot;</span>,</p>
            <p><span className="text-blue-400">role</span>: <span className="text-emerald-300">&quot;{project.role}&quot;</span>,</p>
            <p><span className="text-blue-400">timeline</span>: <span className="text-emerald-300">&quot;{project.period}&quot;</span>,</p>
            <p><span className="text-blue-400">domain</span>: <span className="text-cyan-300">&quot;{project.domain}&quot;</span>,</p>
            <p><span className="text-blue-400">stack</span>: [{project.stack.map(s => `"${s}"`).join(", ")}],</p>
            <p><span className="text-blue-400">scopeBoundary</span>: <span className="text-slate-400">&quot;{project.contributions[0]}&quot;</span>,</p>
            <p><span className="text-blue-400">problemStatement</span>: <span className="text-slate-400">&quot;{project.businessProblem}&quot;</span>,</p>
            <p><span className="text-blue-400">verifiedImpact</span>: [</p>
            <div className="pl-6 space-y-0.5">
              {project.verifiedImpact.map((vi, i) => (
                <p key={i} className="text-emerald-400">&quot;{vi}&quot;,</p>
              ))}
            </div>
            <p>],</p>
          </div>
          <p>{"};"}</p>
        </div>
      </div>
    );
  }

  // 2. GAMIFIED QUEST LAYOUT
  if (template === "gamified") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 font-sans select-none animate-in fade-in duration-200">
        {navigationBar}
        <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-b from-amber-500/10 via-card to-card p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
            <div className="flex items-center gap-3">
              <span className="rounded-2xl bg-amber-500/20 text-amber-500 p-2.5 border border-amber-500/40">
                <Gamepad2 className="h-6 w-6 animate-pulse" />
              </span>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
                  Mission Debriefing // {project.domain} Realm
                </span>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                  {project.title}
                </h1>
              </div>
            </div>
            <Badge variant="accent" className="font-mono text-xs">
              👑 S-Rank Cleared (+200 XP)
            </Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs pt-2">
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Guild / Client</span>
              <span className="font-bold text-foreground">{project.employer}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Hero Role</span>
              <span className="font-bold text-foreground">{project.role}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Timeline</span>
              <span className="font-bold text-foreground">{project.period}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Status</span>
              <span className="font-bold text-emerald-500">100% Production Verified</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-3">
              <h3 className="text-sm font-bold font-mono uppercase text-foreground">Mission Overview & Problem</h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">{project.summary}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{project.businessProblem}</p>
            </div>

            <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-3">
              <h3 className="text-sm font-bold font-mono uppercase text-emerald-500">Verified Impact & Outcomes</h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {project.verifiedImpact.map((vi, i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground/90">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{vi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-3">
              <h3 className="text-sm font-bold font-mono uppercase text-foreground">Relics & Tech Arsenal</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map(s => <TechPill key={s} name={s} variant="compact" />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. MINIMAL / EXECUTIVE LAYOUT
  if (template === "minimal") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 font-sans animate-in fade-in duration-200">
        {navigationBar}
        <div className="border-b border-border/80 pb-4 space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
            Executive Engineering Dossier // {project.domain}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="text-sm text-muted-foreground">{project.subtitle}</p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono border-b border-border/60 pb-4">
            <div><span className="text-muted-foreground block text-[10px] uppercase">Employer</span><span className="font-bold">{project.employer}</span></div>
            <div><span className="text-muted-foreground block text-[10px] uppercase">Role</span><span className="font-bold">{project.role}</span></div>
            <div><span className="text-muted-foreground block text-[10px] uppercase">Timeline</span><span className="font-bold">{project.period}</span></div>
            <div><span className="text-muted-foreground block text-[10px] uppercase">Domain</span><span className="font-bold text-blue-500">{project.domain}</span></div>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <h3 className="text-sm font-bold uppercase font-mono text-foreground mb-1">Scope & Engineering Problem</h3>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">{project.businessProblem}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase font-mono text-foreground mb-1">Verified Production Outcomes</h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {project.verifiedImpact.map((vi, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{vi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. MODERN BENTO LAYOUT (Default Widescreen 12-Col Master-Detail)
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      {navigationBar}

      {/* Hero Header Banner */}
      <header className="rounded-3xl border border-border/80 bg-card/95 backdrop-blur-xl p-6 sm:p-10 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" className="font-mono text-xs">
              {project.domain}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {project.originType === "freelance"
                ? "Freelance Engagement"
                : "Enterprise Employment"}
            </Badge>
          </div>

          <span className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Verified Case Study</span>
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground font-medium max-w-4xl">
            {project.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border/70 pt-6 text-xs">
          <div className="space-y-1">
            <span className="font-mono uppercase text-muted-foreground flex items-center gap-1.5 text-[11px]">
              <Building2 className="h-3.5 w-3.5 text-blue-500" />
              <span>Organization</span>
            </span>
            <p className="font-bold text-foreground text-sm truncate">{project.employer}</p>
          </div>

          <div className="space-y-1">
            <span className="font-mono uppercase text-muted-foreground flex items-center gap-1.5 text-[11px]">
              <Wrench className="h-3.5 w-3.5 text-blue-500" />
              <span>Engineering Role</span>
            </span>
            <p className="font-bold text-foreground text-sm truncate">{project.role}</p>
          </div>

          <div className="space-y-1">
            <span className="font-mono uppercase text-muted-foreground flex items-center gap-1.5 text-[11px]">
              <Calendar className="h-3.5 w-3.5 text-blue-500" />
              <span>Timeline</span>
            </span>
            <p className="font-bold text-foreground text-sm truncate">{project.period}</p>
          </div>

          <div className="space-y-1">
            <span className="font-mono uppercase text-muted-foreground flex items-center gap-1.5 text-[11px]">
              <ShieldAlert className="h-3.5 w-3.5 text-blue-500" />
              <span>Confidentiality</span>
            </span>
            <p className="font-bold text-emerald-500 text-sm">Grounded / Verified</p>
          </div>
        </div>
      </header>

      {/* Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5 space-y-2">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold font-mono text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Verified Scope Boundary</span>
            </div>
            <p className="text-xs text-foreground/90 leading-relaxed">
              {project.contributions[0]}
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4 shadow-xs">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-500" />
              <span>Production Technology Stack</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map(tech => <TechPill key={tech} name={tech} variant="compact" />)}
            </div>
          </div>
        </aside>

        <main className="lg:col-span-8 space-y-8">
          <section className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-3 shadow-xs">
            <h2 className="text-lg font-bold text-foreground">Operational Overview & Problem Solved</h2>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">{project.summary}</p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">{project.businessProblem}</p>
          </section>

          <section className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Verified Impact & Production Outcomes</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {project.verifiedImpact.map((impact, idx) => (
                <li key={idx} className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{impact}</span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
