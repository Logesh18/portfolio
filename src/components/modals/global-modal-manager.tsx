"use client";

import React from "react";
import { usePortfolioModal } from "./modal-context";
import { ProjectDetailModal } from "./project-detail-modal";
import { ExperienceDetailModal } from "./experience-detail-modal";
import { CredentialDetailModal } from "./credential-detail-modal";
import { ProfileDetailModal } from "./profile-detail-modal";
import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";

interface GlobalModalManagerProps {
  onAskAI?: () => void;
}

export function GlobalModalManager({ onAskAI }: GlobalModalManagerProps) {
  const {
    activeProject,
    activeExperience,
    activeCredential,
    isProfileOpen,
    profileData,
    closeAllModals,
    openProjectModal,
  } = usePortfolioModal();

  const handleSelectProjectBySlug = (slug: string) => {
    const snapshot = getPortfolioSnapshot();
    const proj = snapshot.allProjects.find((p) => p.slug === slug);
    if (proj) {
      openProjectModal(proj);
    }
  };

  return (
    <>
      {activeProject && (
        <ProjectDetailModal project={activeProject} onClose={closeAllModals} />
      )}

      {activeExperience && (
        <ExperienceDetailModal
          experience={activeExperience}
          onClose={closeAllModals}
          onSelectProject={handleSelectProjectBySlug}
        />
      )}

      {activeCredential && (
        <CredentialDetailModal
          credential={activeCredential}
          onClose={closeAllModals}
        />
      )}

      {isProfileOpen && profileData && (
        <ProfileDetailModal
          profile={profileData}
          onClose={closeAllModals}
          onAskAI={onAskAI}
        />
      )}
    </>
  );
}
