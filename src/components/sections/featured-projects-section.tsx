"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectCard } from "@/components/projects/project-card";
import { usePortfolioModal } from "@/components/modals/modal-context";
import type { ProjectItem } from "@/types/portfolio";

interface FeaturedProjectsSectionProps {
  featuredProjects: ProjectItem[];
}

export function FeaturedProjectsSection({
  featuredProjects,
}: FeaturedProjectsSectionProps) {
  let modalContext: ReturnType<typeof usePortfolioModal> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    modalContext = usePortfolioModal();
  } catch {
    modalContext = null;
  }

  return (
    <section id="featured-projects" className="scroll-mt-20 space-y-6">
      <SectionHeader
        eyebrow="01 // Featured Work"
        title="Selected Enterprise, Healthcare, Mobile & EdTech Systems"
        description="Highlighted engineering projects across Techcedence Infosystems and iamneo."
        rightSlot={
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] text-blue-600 dark:text-blue-400">
              ✦ Click any card for instant popup
            </span>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>View All 13 Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onOpenModal={modalContext ? modalContext.openProjectModal : undefined}
          />
        ))}
      </div>
    </section>
  );
}
