import React from "react";
import type { Metadata } from "next";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import { DynamicContactView } from "@/components/views/dynamic-contact-view";

export const metadata: Metadata = {
  title: "Contact Logesh T",
  description:
    "Direct contact information and approved profiles for Logesh T — Software Engineer L2 at Techcedence Infosystems Pvt. Ltd.",
};

export default function ContactPage() {
  const { profile } = getPortfolioSnapshot();

  return <DynamicContactView profile={profile} />;
}
