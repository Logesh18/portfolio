import React from "react";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import { DynamicPortfolioView } from "@/components/views/dynamic-portfolio-view";

export default function HomePage() {
  const snapshot = getPortfolioSnapshot();

  return (
    <div className="w-full min-h-screen">
      <DynamicPortfolioView
        profile={snapshot.profile}
        experiences={snapshot.experiences}
        allProjects={snapshot.allProjects}
        featuredProjects={snapshot.featuredProjects}
        skills={snapshot.skills}
        education={snapshot.education}
        certifications={snapshot.certifications}
        publications={snapshot.publications}
      />
    </div>
  );
}
