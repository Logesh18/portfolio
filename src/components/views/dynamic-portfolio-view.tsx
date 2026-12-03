"use client";

import React, { useState, useEffect } from "react";
import { useTemplate } from "@/components/layout/template-provider";
import { ShowcaseView } from "./showcase-view";
import { BentoView } from "./bento-view";
import { ExecutiveView } from "./executive-view";
import { TerminalView } from "./terminal-view";
import { GamifiedView } from "./gamified-view";
import { NatureView } from "./nature-view";
import { PortfolioSkeleton, useViewMountTransition } from "@/components/ui/portfolio-skeleton";
import type {
  ProfileData,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface DynamicPortfolioViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

export function DynamicPortfolioView(props: DynamicPortfolioViewProps) {
  const { template } = useTemplate();
  const { isLoading } = useViewMountTransition(template);

  // If not yet mounted or during layout transition, render the structural skeleton loader
  if (isLoading) {
    return <PortfolioSkeleton template={template} />;
  }

  return (
    <div className="w-full animate-in fade-in duration-300">
      {template === "nature" && <NatureView {...props} />}
      {template === "showcase" && <ShowcaseView {...props} />}
      {template === "bento" && <BentoView {...props} />}
      {template === "minimal" && <ExecutiveView {...props} />}
      {template === "cyber" && <TerminalView {...props} />}
      {template === "gamified" && <GamifiedView {...props} />}
    </div>
  );
}
