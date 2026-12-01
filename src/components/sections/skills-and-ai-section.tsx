"use client";

import React, { useState } from "react";
import {
  Cpu,
  Sparkles,
  TerminalSquare,
  Layers,
  Code2,
  Database,
  Cloud,
  Smartphone,
  Radio,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { TechPill } from "@/components/ui/tech-icon";
import type { SkillGroup } from "@/types/portfolio";

interface SkillsAndAiSectionProps {
  skills: SkillGroup[];
  aiPositioningNote: string;
}

export function SkillsAndAiSection({
  skills,
  aiPositioningNote,
}: SkillsAndAiSectionProps) {
  const [searchSkill, setSearchSkill] = useState("");

  const coreSkills = skills.filter((s) => !s.isAiAssisted);
  const aiSkillGroup = skills.find((s) => s.isAiAssisted);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "frontend":
        return <Code2 className="h-4 w-4 text-cyan-500" />;
      case "backend":
        return <TerminalSquare className="h-4 w-4 text-emerald-500" />;
      case "data":
        return <Database className="h-4 w-4 text-blue-500" />;
      case "mobile":
        return <Smartphone className="h-4 w-4 text-violet-500" />;
      case "cloud-devops":
        return <Cloud className="h-4 w-4 text-sky-500" />;
      case "iot-enterprise":
        return <Radio className="h-4 w-4 text-amber-500" />;
      default:
        return <Cpu className="h-4 w-4 text-blue-500" />;
    }
  };

  const getCategoryGradient = (id: string) => {
    switch (id) {
      case "frontend":
        return "from-cyan-500/10 via-transparent to-transparent";
      case "backend":
        return "from-emerald-500/10 via-transparent to-transparent";
      case "data":
        return "from-blue-500/10 via-transparent to-transparent";
      case "mobile":
        return "from-violet-500/10 via-transparent to-transparent";
      case "cloud-devops":
        return "from-sky-500/10 via-transparent to-transparent";
      case "iot-enterprise":
        return "from-amber-500/10 via-transparent to-transparent";
      default:
        return "from-blue-500/10 via-transparent to-transparent";
    }
  };

  return (
    <div className="space-y-16">
      {/* 1. Core Technical Skills */}
      <section id="skills" className="scroll-mt-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="03 // Technical Capabilities"
            title="Full-Stack, Mobile, Data, Cloud & IoT Stack"
            description="Production technologies applied across enterprise asset tracking, healthcare frontends, offline warehouse auditing, and EdTech systems."
          />

          {/* Quick Skill Search */}
          <div className="relative shrink-0 sm:w-64">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchSkill}
              onChange={(e) => setSearchSkill(e.target.value)}
              placeholder="Search technologies..."
              className="w-full rounded-xl border border-border bg-card/80 pl-9 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreSkills.map((group) => {
            const displayedSkills = searchSkill.trim()
              ? group.skills.filter((s) =>
                  s.toLowerCase().includes(searchSkill.toLowerCase())
                )
              : group.skills;

            if (searchSkill.trim() && displayedSkills.length === 0) {
              return null;
            }

            return (
              <div
                key={group.id}
                className={`group relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 space-y-4 shadow-sm hover:border-blue-500/50 hover:shadow-xl dark:hover:shadow-blue-500/5 transition-all duration-300 bg-gradient-to-br ${getCategoryGradient(
                  group.id
                )}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-card border border-border shadow-xs">
                      {getCategoryIcon(group.id)}
                    </span>
                    <h3 className="text-base font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {group.category}
                    </h3>
                  </div>
                  <Badge variant="subtle" className="font-mono text-[10px]">
                    {group.skills.length} Tech
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {group.description}
                </p>

                {/* Skills with branded icons */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                  {displayedSkills.map((skill) => (
                    <TechPill key={skill} name={skill} variant="colorful" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. AI-Assisted Engineering Workflow */}
      {aiSkillGroup ? (
        <section id="ai-workflow" className="scroll-mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-blue-500/40 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-cyan-500/10 p-6 sm:p-10 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 flex items-center gap-1.5 font-bold">
                  <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <span>04 // AI-Assisted Engineering Workflow</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  {aiSkillGroup.category}
                </h2>
              </div>
              <Badge variant="accent" className="w-fit font-mono text-xs py-1 px-3">
                ✦ High-Velocity Prototyping
              </Badge>
            </div>

            <p className="text-sm text-foreground/90 leading-relaxed max-w-3xl">
              {aiPositioningNote}
            </p>

            {/* AI Tools with custom tech icons */}
            <div className="flex flex-wrap gap-2.5">
              {aiSkillGroup.skills.map((tool) => (
                <TechPill key={tool} name={tool} variant="colorful" />
              ))}
            </div>

            {aiSkillGroup.positioningDisclaimer ? (
              <div className="rounded-xl border border-border/70 bg-background/60 p-3.5 text-xs text-muted-foreground font-mono flex items-center gap-2">
                <span className="text-blue-500">ℹ</span>
                <span>Transparency note: {aiSkillGroup.positioningDisclaimer}</span>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
