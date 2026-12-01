import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPortfolioSnapshot,
  getProjectCaseStudy,
} from "@/features/portfolio/application/queries";
import { DynamicProjectDetailView } from "@/components/views/dynamic-project-detail-view";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { allProjects } = getPortfolioSnapshot();
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.domain} Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const { allProjects } = getPortfolioSnapshot();
  const project = getProjectCaseStudy(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <DynamicProjectDetailView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      currentIndex={currentIndex}
      totalProjects={allProjects.length}
    />
  );
}
