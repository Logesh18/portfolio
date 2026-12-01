"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, Layers, Maximize2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onOpenModal?: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onOpenModal }: ProjectCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    // If the click is directly on an anchor link or button, let that action handle it
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) {
      return;
    }
    if (onOpenModal) {
      e.preventDefault();
      onOpenModal(project);
    }
  };

  const handleCaseStudyClick = (e: React.MouseEvent) => {
    if (onOpenModal) {
      e.preventDefault();
      onOpenModal(project);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl dark:hover:shadow-blue-500/5 cursor-pointer"
    >
      <div className="space-y-4">
        {/* Domain Badge & Employer Tag */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="accent" className="font-mono text-xs">
            {project.domain}
          </Badge>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
            <Building2 className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
            <span className="truncate max-w-[170px]">{project.employer}</span>
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            {onOpenModal && (
              <span
                title="Quick details popup"
                className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-mono font-normal text-blue-500 flex items-center gap-0.5 bg-blue-500/10 px-2 py-0.5 rounded-md"
              >
                <Maximize2 className="h-3 w-3" />
                <span>Popup</span>
              </span>
            )}
          </h3>
          <p className="text-xs font-medium text-muted-foreground line-clamp-1">
            {project.subtitle}
          </p>
        </div>

        {/* Summary Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {project.summary}
        </p>

        {/* Key Contribution & Scope Banner */}
        <div className="rounded-xl border border-border/70 bg-muted/30 p-3 space-y-1 group-hover:border-blue-500/30 transition-colors">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <Layers className="h-3 w-3 text-blue-500" aria-hidden="true" />
            <span>Key Contribution & Scope</span>
          </p>
          <p className="text-xs text-foreground/90 leading-relaxed line-clamp-2">
            {project.contributions[0]}
          </p>
        </div>
      </div>

      {/* Bottom Stack & Case Study Action */}
      <div className="mt-5 pt-4 border-t border-border/70 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <TechPill key={tech} name={tech} variant="compact" />
          ))}
          {project.stack.length > 4 && (
            <span className="inline-flex items-center rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              +{project.stack.length - 4} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="font-mono text-[11px] text-muted-foreground">
            {project.period}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            onClick={handleCaseStudyClick}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline py-1 px-2 rounded-md hover:bg-blue-500/10 transition-colors"
          >
            <span>Read Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
