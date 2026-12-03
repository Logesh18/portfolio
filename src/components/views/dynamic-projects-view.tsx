"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Folder,
  FileCode,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
  ChevronRight,
  Filter,
  Sparkles,
  Gamepad2,
  Flame,
  Award,
  Layers,
  Wrench,
  Calendar,
  Building2,
  Play,
} from "lucide-react";
import { useTemplate } from "@/components/layout/template-provider";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { ProjectsSkeleton, useViewMountTransition } from "@/components/ui/portfolio-skeleton";
import type { ProjectItem } from "@/types/portfolio";

interface DynamicProjectsViewProps {
  projects: ProjectItem[];
}

export function DynamicProjectsView({ projects }: DynamicProjectsViewProps) {
  const { template } = useTemplate();
  const modalContext = usePortfolioModal();
  const { isLoading } = useViewMountTransition(template);

  // If not yet mounted or during layout transition, render the structural skeleton loader
  if (isLoading) {
    return <ProjectsSkeleton template={template} />;
  }

  // If bento layout, use the visual modern grid
  // Professional layouts (Nature, Showcase, Bento) share the polished card-based sub-pages;
  // only "gamified" should ever fall through to the arcade-styled view at the end.
  if (template === "bento" || template === "nature" || template === "showcase") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-10 animate-in fade-in duration-200">
        <SectionHeader
          eyebrow="Complete Project Inventory // 13 Case Studies"
          title="Enterprise, Healthcare, Mobile IoT, EdTech & Freelance Projects"
          description="Every project below is documented with its verified overview, business problem, role scope, technology stack, key contributions, challenges, impact, and confidentiality-safe architecture notes."
        />
        <ProjectsExplorer projects={projects} />
      </div>
    );
  }

  // If minimal / executive layout, render executive project ledger table
  if (template === "minimal") {
    return <ExecutiveProjectsView projects={projects} onOpenProject={modalContext.openProjectModal} />;
  }

  // If cyber layout, render IDE Project Code Explorer
  if (template === "cyber") {
    return <CyberProjectsView projects={projects} onOpenProject={modalContext.openProjectModal} />;
  }

  // If gamified layout, render Quest Mission Directory
  return <GamifiedProjectsView projects={projects} onOpenProject={modalContext.openProjectModal} />;
}

/* =========================================================================
   1. EXECUTIVE PROJECTS VIEW (Minimalist Audit Ledger)
   ========================================================================= */
function ExecutiveProjectsView({
  projects,
  onOpenProject,
}: {
  projects: ProjectItem[];
  onOpenProject: (p: ProjectItem) => void;
}) {
  const [selectedDomain, setSelectedDomain] = useState("all");

  const domains = useMemo(() => {
    const list = Array.from(new Set(projects.map((p) => p.domain)));
    return ["all", ...list];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedDomain === "all") return projects;
    return projects.filter((p) => p.domain === selectedDomain);
  }, [selectedDomain, projects]);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans">
      <div className="border-b border-border/80 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
            Executive View // Commercial Production Ledger
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Audited Project Inventory ({projects.length})
          </h1>
          <p className="text-xs text-muted-foreground mt-1 max-w-3xl">
            Formal architectural breakdown of production systems engineered across enterprise asset management, healthcare, warehouse IoT, and educational technology.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {domains.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setSelectedDomain(dom)}
              className={`rounded-lg px-2.5 py-1 text-xs font-mono capitalize transition-colors ${
                selectedDomain === dom
                  ? "bg-foreground text-background font-bold shadow-xs"
                  : "border border-border/70 bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {dom === "all" ? "All Domains" : dom}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-border/60 border-y border-border/80">
        {filtered.map((proj, idx) => (
          <div
            key={proj.slug}
            onClick={() => onOpenProject(proj)}
            className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-muted/30 px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-muted-foreground">
                  [{String(idx + 1).padStart(2, "0")}]
                </span>
                <h3 className="text-base font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {proj.title}
                </h3>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {proj.domain}
                </Badge>
                <span className="text-xs font-mono text-muted-foreground">
                  • {proj.employer} ({proj.period})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                {proj.summary}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {proj.stack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded border border-border/50"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
              <span className="text-blue-600 dark:text-blue-400 font-semibold group-hover:underline inline-flex items-center gap-1">
                <span>View Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   2. CYBER TERMINAL PROJECTS VIEW (IDE Code & Spec Explorer)
   ========================================================================= */
function CyberProjectsView({
  projects,
  onOpenProject,
}: {
  projects: ProjectItem[];
  onOpenProject: (p: ProjectItem) => void;
}) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const activeProj = useMemo(
    () => projects.find((p) => p.slug === activeSlug) ?? projects[0],
    [activeSlug, projects]
  );

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200 font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-border/70 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-500" />
          <span className="text-foreground font-bold text-sm">
            src/projects/ — Cyber File Inspector ({projects.length} Files)
          </span>
        </div>
        <span className="text-muted-foreground">IDE Mode: Active</span>
      </div>

      {/* Split Pane IDE Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-2xl border border-border/80 bg-slate-950 text-slate-100 overflow-hidden shadow-2xl">
        {/* Left File Tree Sidebar (4 cols) */}
        <div className="lg:col-span-4 border-r border-slate-800 p-4 space-y-2 max-h-[700px] overflow-y-auto">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 px-2 py-1 flex items-center justify-between">
            <span>Explorer: projects/</span>
            <span className="text-[10px] text-emerald-400">13 Modules</span>
          </div>

          <div className="space-y-1">
            {projects.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setActiveSlug(p.slug)}
                className={`w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${
                  activeSlug === p.slug
                    ? "bg-blue-600/30 text-cyan-300 font-bold border border-blue-500/40"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <FileCode className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">{p.slug}.spec.ts</span>
                </div>
                <span className="text-[10px] text-slate-500 shrink-0">
                  {p.domain.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Code Editor Pane (8 cols) */}
        {activeProj && (
          <div className="lg:col-span-8 p-6 space-y-6 flex flex-col justify-between max-h-[700px] overflow-y-auto">
            <div className="space-y-4">
              {/* Tab Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">// Inspecting:</span>
                  <span className="text-yellow-400 font-bold">{activeProj.slug}.spec.ts</span>
                  <Badge variant="accent" className="font-mono text-[10px]">
                    {activeProj.domain}
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProject(activeProj)}
                    className="inline-flex items-center gap-1 rounded bg-blue-600/30 border border-blue-500/50 px-2 py-1 text-[11px] text-cyan-200 hover:bg-blue-600/50"
                  >
                    <span>Execute Spec Popup</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <Link
                    href={`/projects/${activeProj.slug}`}
                    className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
                  >
                    <span>Full Route &rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Code Payload Display */}
              <div className="space-y-1 leading-relaxed text-[11px] text-slate-300">
                <p>
                  <span className="text-purple-400">export const</span>{" "}
                  <span className="text-cyan-300">{activeProj.title.replace(/\s+/g, "")}CaseStudy</span> = {"{"}
                </p>
                <div className="pl-6 space-y-1">
                  <p>
                    <span className="text-blue-400">title</span>:{" "}
                    <span className="text-emerald-300">&quot;{activeProj.title}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">domain</span>:{" "}
                    <span className="text-emerald-300">&quot;{activeProj.domain}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">organization</span>:{" "}
                    <span className="text-emerald-300">&quot;{activeProj.employer}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">role</span>:{" "}
                    <span className="text-emerald-300">&quot;{activeProj.role}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">period</span>:{" "}
                    <span className="text-emerald-300">&quot;{activeProj.period}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">techStack</span>: [
                    {activeProj.stack.map((s) => `"${s}"`).join(", ")}],
                  </p>
                  <p>
                    <span className="text-blue-400">summary</span>:{" "}
                    <span className="text-slate-400">&quot;{activeProj.summary}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">businessProblem</span>:{" "}
                    <span className="text-slate-400">&quot;{activeProj.businessProblem}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-400">keyHighlights</span>: [
                  </p>
                  <div className="pl-6 space-y-0.5">
                    {activeProj.keyFeatures.map((kf, i) => (
                      <p key={i} className="text-slate-400">
                        &quot;{kf}&quot;,
                      </p>
                    ))}
                  </div>
                  <p>],</p>
                </div>
                <p>{"};"}</p>
              </div>
            </div>

            {/* Test Run Status Footer */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
              <span className="text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5" /> 100% Production Tested & Verified
              </span>
              <span>Encoding: UTF-8</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   3. GAMIFIED PROJECTS VIEW (Arcade Quest Board)
   ========================================================================= */
function GamifiedProjectsView({
  projects,
  onOpenProject,
}: {
  projects: ProjectItem[];
  onOpenProject: (p: ProjectItem) => void;
}) {
  const [selectedRealm, setSelectedRealm] = useState("all");

  const realms = [
    { id: "all", label: "All Quest Worlds (13)", icon: "🌌" },
    { id: "iot", label: "Enterprise IoT Realm", icon: "🛰️", filter: (p: ProjectItem) => ["tracassets", "stock-take", "iskreen", "bd-plumbers"].includes(p.slug) },
    { id: "health", label: "Healthcare Sanctuary", icon: "🏥", filter: (p: ProjectItem) => p.slug === "ursamin" },
    { id: "lowcode", label: "Low-Code Alchemy", icon: "⚙️", filter: (p: ProjectItem) => ["lcp", "pricing-calculator"].includes(p.slug) },
    { id: "edtech", label: "EdTech Colosseum", icon: "⚔️", filter: (p: ProjectItem) => ["neo-platform", "neo-exam-shield", "neo-defenders"].includes(p.slug) },
    { id: "web", label: "Citadel Web Portals", icon: "🏰", filter: (p: ProjectItem) => ["london-tamil-sangam", "kec-alumni", "tn-school-mobile-app"].includes(p.slug) },
  ];

  const filtered = useMemo(() => {
    if (selectedRealm === "all") return projects;
    const target = realms.find((r) => r.id === selectedRealm);
    return target?.filter ? projects.filter(target.filter) : projects;
  }, [selectedRealm, projects]);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans select-none">
      <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-b from-amber-500/10 via-card to-card p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded-2xl bg-amber-500/20 text-amber-500 p-2.5 border border-amber-500/40">
              <Gamepad2 className="h-6 w-6 animate-pulse" />
            </span>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
                Quest Directory // All Active Missions
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                Arcade Mission Board ({projects.length} Quests)
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="accent" className="font-mono text-xs">
              Total Loot: +1,650 XP Available
            </Badge>
          </div>
        </div>

        {/* Realm Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-2">
          {realms.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRealm(r.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-mono font-bold transition-all ${
                selectedRealm === r.id
                  ? "bg-amber-500 text-slate-950 font-black shadow-md scale-105"
                  : "border border-border/80 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>{r.icon}</span>
              <span>{r.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quest Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((proj) => {
          const isBoss = ["tracassets", "ursamin", "stock-take", "neo-platform"].includes(proj.slug);
          const xp = isBoss ? 200 : 100;

          return (
            <div
              key={proj.slug}
              className={`rounded-3xl border p-5 sm:p-6 space-y-4 flex flex-col justify-between transition-all ${
                isBoss
                  ? "border-amber-500/50 bg-amber-500/5 hover:border-amber-400 hover:shadow-xl"
                  : "border-border/80 bg-card hover:border-blue-500/50 hover:shadow-lg"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span
                    className={`font-bold px-2 py-0.5 rounded-full border ${
                      isBoss
                        ? "border-amber-500/50 bg-amber-500/20 text-amber-500"
                        : "border-blue-500/30 bg-blue-500/10 text-blue-500"
                    }`}
                  >
                    {isBoss ? "👑 S-Rank Boss Quest" : "⚔️ A-Rank Mission"}
                  </span>
                  <span className="font-bold text-amber-500">+{xp} XP</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {proj.title}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground">
                    {proj.employer} • {proj.period}
                  </p>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {proj.summary}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {proj.stack.slice(0, 4).map((tech) => (
                    <TechPill key={tech} name={tech} variant="compact" />
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenProject(proj)}
                  className="rounded-xl bg-blue-600/15 border border-blue-500/30 px-3 py-1.5 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-all inline-flex items-center gap-1"
                >
                  <span>Accept Mission</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>

                <Link
                  href={`/projects/${proj.slug}`}
                  className="rounded-xl border border-border/80 bg-background p-1.5 text-muted-foreground hover:text-foreground"
                >
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
