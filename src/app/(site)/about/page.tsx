import React from "react";
import type { Metadata } from "next";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import { DynamicAboutView } from "@/components/views/dynamic-about-view";

export const metadata: Metadata = {
  title: "About Logesh T",
  description:
    "Learn about Logesh T — Software Engineer L2 at Techcedence Infosystems Pvt. Ltd., full-stack web & mobile developer, B.E. CSE graduate from Kongu Engineering College (9.25 CGPA), and IEEE author.",
};

export default function AboutPage() {
  const { profile, skills, education, certifications, publications } =
    getPortfolioSnapshot();

  return (
    <DynamicAboutView
      profile={profile}
      skills={skills}
      education={education}
      certifications={certifications}
      publications={publications}
    />
  );
}
