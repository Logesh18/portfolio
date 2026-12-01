import React from "react";
import type { Metadata } from "next";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import { DynamicProjectsView } from "@/components/views/dynamic-projects-view";

export const metadata: Metadata = {
  title: "All Projects & Case Studies (13)",
  description:
    "Explore all 13 verified software engineering and freelance projects delivered by Logesh T: TracAssets, Ursamin, LCP, Pricing Calculator, Stock Take, B&D Plumbers, ISkreen, TN School Mobile App, Neo Platform, NeoExamShield, Neo Defenders, London Tamil Sangam, and Kongu Engineering College Alumni Website.",
};

export default function ProjectsPage() {
  const { allProjects } = getPortfolioSnapshot();

  return <DynamicProjectsView projects={allProjects} />;
}
