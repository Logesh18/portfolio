"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Layers,
  ArrowRight,
  Code2,
  Server,
  Smartphone,
  Database,
  Bot,
  CheckCircle2,
  ExternalLink,
  Flame,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/ui/tech-icon";
import type { SkillGroup, ProjectItem } from "@/types/portfolio";

interface InteractiveTechDeckProps {
  skills: SkillGroup[];
  allProjects?: ProjectItem[];
}

export function InteractiveTechDeck({ skills, allProjects = [] }: InteractiveTechDeckProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    skills[0]?.id || "frontend"
  );
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const activeGroup = skills.find((g) => g.id === activeCategoryId) || skills[0];

  // Map each skill to the projects using it
  const getProjectsUsingTech = (techName: string) => {
    return allProjects.filter((p) =>
      p.stack.some((s) => s.toLowerCase() === techName.toLowerCase())
    );
  };

  const getCategoryIcon = (id: string) => {
    if (id.includes("frontend")) return <Code2 className="h-4 w-4 text-cyan-500" />;
    if (id.includes("backend")) return <Server className="h-4 w-4 text-emerald-500" />;
    if (id.includes("mobile") || id.includes("iot")) return <Smartphone className="h-4 w-4 text-purple-500" />;
    if (id.includes("database")) return <Database className="h-4 w-4 text-blue-500" />;
    if (id.includes("ai")) return <Bot className="h-4 w-4 text-amber-500" />;
    return <Layers className="h-4 w-4 text-blue-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Category Tab Bar with Glowing Indicator */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {skills.map((group) => {
          const isActive = group.id === activeCategoryId;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => {
                setActiveCategoryId(group.id);
                setSelectedTech(null);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-[1.02]"
                  : "border border-border/80 bg-card/80 text-muted-foreground hover:text-foreground hover:border-blue-500/40 hover:bg-muted/50"
              }`}
            >
              {getCategoryIcon(group.id)}
              <span>{group.category}</span>
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {group.skills.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Category Description & Verification Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-muted-foreground">
            {activeGroup.description}
          </p>
        </div>
        <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 flex items-center gap-1 shrink-0">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          <span>Production-Validated Stack</span>
        </span>
      </div>

      {/* Interactive Grid of Animated Skill Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {activeGroup.skills.map((tech) => {
          const matchingProjects = getProjectsUsingTech(tech);
          const isSelected = selectedTech === tech;

          return (
            <div
              key={tech}
              onClick={() => setSelectedTech(isSelected ? null : tech)}
              className={`group relative rounded-2xl border p-3.5 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10 ring-2 ring-blue-500/30 -translate-y-1"
                  : "border-border/80 bg-card hover:border-blue-500/50 hover:-translate-y-1 hover:shadow-md"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="p-2 rounded-xl bg-muted/60 border border-border/60 group-hover:scale-110 group-hover:bg-background transition-all">
                  <TechIcon name={tech} size={20} className="h-5 w-5" />
                </div>
                {matchingProjects.length > 0 && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted/70 text-muted-foreground font-semibold">
                    {matchingProjects.length} Proj
                  </span>
                )}
              </div>

              <div className="mt-3 space-y-0.5">
                <h4 className="text-xs font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                  {tech}
                </h4>
                <p className="text-[10px] text-muted-foreground font-mono truncate">
                  {matchingProjects.length > 0
                    ? `${matchingProjects[0].title}`
                    : "Applied Core"}
                </p>
              </div>

              {/* Sub-drawer if selected */}
              {isSelected && matchingProjects.length > 0 && (
                <div className="mt-2 pt-2 border-t border-border/60 text-[10px] space-y-1 animate-in fade-in duration-200">
                  <span className="text-muted-foreground block font-mono">
                    Used in:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {matchingProjects.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/projects/${p.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
                      >
                        {p.title} &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* AI Engineering Velocity Banner */}
      {activeGroup.isAiAssisted && (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold">
              <Sparkles className="h-4 w-4" />
              <span>AI-Augmented Development Workflow</span>
            </div>
            <p className="text-muted-foreground max-w-3xl">
              {activeGroup.positioningDisclaimer ||
                "Accelerates architecture scaffolding, rapid prototyping, and automated testing with zero synthetic output claims."}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-purple-600 dark:text-purple-400 font-semibold hover:underline shrink-0"
          >
            <span>Learn Methodology &rarr;</span>
          </Link>
        </div>
      )}
    </div>
  );
}
