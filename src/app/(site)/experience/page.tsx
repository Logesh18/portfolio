import React from "react";
import type { Metadata } from "next";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import { DynamicExperienceView } from "@/components/views/dynamic-experience-view";

export const metadata: Metadata = {
  title: "Professional Experience & Freelance Work",
  description:
    "Complete software engineering career history of Logesh T across Techcedence Infosystems Pvt. Ltd., IResponsive Solutions, iamneo, and independent WordPress freelance engagements.",
};

export default function ExperiencePage() {
  const { experiences } = getPortfolioSnapshot();

  return <DynamicExperienceView experiences={experiences} />;
}
