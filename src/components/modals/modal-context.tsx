"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import type {
  ProjectItem,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  PublicationItem,
  ProfileData,
} from "@/types/portfolio";

export type CredentialModalData =
  | { type: "education"; data: EducationItem }
  | { type: "certification"; data: CertificationItem }
  | { type: "publication"; data: PublicationItem };

interface ModalContextType {
  activeProject: ProjectItem | null;
  activeExperience: ExperienceItem | null;
  activeCredential: CredentialModalData | null;
  isProfileOpen: boolean;
  profileData: ProfileData | null;
  openProjectModal: (project: ProjectItem) => void;
  openExperienceModal: (exp: ExperienceItem) => void;
  openCredentialModal: (cred: CredentialModalData) => void;
  openProfileModal: (profile?: ProfileData) => void;
  closeAllModals: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({
  children,
  defaultProfile = null,
}: {
  children: React.ReactNode;
  defaultProfile?: ProfileData | null;
}) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [activeCredential, setActiveCredential] = useState<CredentialModalData | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData | null>(defaultProfile);
  const pathname = usePathname();

  const closeAllModals = useCallback(() => {
    setActiveProject(null);
    setActiveExperience(null);
    setActiveCredential(null);
    setIsProfileOpen(false);
  }, []);

  // Automatically close all modals whenever the URL/route changes
  useEffect(() => {
    closeAllModals();
  }, [pathname, closeAllModals]);

  const openProjectModal = useCallback((project: ProjectItem) => {
    closeAllModals();
    setActiveProject(project);
  }, [closeAllModals]);

  const openExperienceModal = useCallback((exp: ExperienceItem) => {
    closeAllModals();
    setActiveExperience(exp);
  }, [closeAllModals]);

  const openCredentialModal = useCallback((cred: CredentialModalData) => {
    closeAllModals();
    setActiveCredential(cred);
  }, [closeAllModals]);

  const openProfileModal = useCallback((prof?: ProfileData) => {
    closeAllModals();
    if (prof) setProfileData(prof);
    setIsProfileOpen(true);
  }, [closeAllModals]);

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    const hasOpenModal = !!activeProject || !!activeExperience || !!activeCredential || isProfileOpen;

    if (hasOpenModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAllModals();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, activeExperience, activeCredential, isProfileOpen, closeAllModals]);

  return (
    <ModalContext.Provider
      value={{
        activeProject,
        activeExperience,
        activeCredential,
        isProfileOpen,
        profileData,
        openProjectModal,
        openExperienceModal,
        openCredentialModal,
        openProfileModal,
        closeAllModals,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function usePortfolioModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("usePortfolioModal must be used within a ModalProvider");
  }
  return context;
}
