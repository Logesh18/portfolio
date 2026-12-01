"use client";

import React from "react";
import {
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Users,
  Maximize2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { usePortfolioModal } from "@/components/modals/modal-context";
import type {
  CertificationItem,
  EducationItem,
  PublicationItem,
} from "@/types/portfolio";

interface CredentialsSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
  onOpenCredential?: (data: any) => void;
}

export function CredentialsSection({
  education,
  certifications,
  publications,
  onOpenCredential,
}: CredentialsSectionProps) {
  let modalContext: ReturnType<typeof usePortfolioModal> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    modalContext = usePortfolioModal();
  } catch {
    modalContext = null;
  }

  const handleOpenEducation = (edu: EducationItem) => {
    if (onOpenCredential) {
      onOpenCredential({ type: "education", data: edu });
    } else if (modalContext) {
      modalContext.openCredentialModal({ type: "education", data: edu });
    }
  };

  const handleOpenCert = (cert: CertificationItem) => {
    if (onOpenCredential) {
      onOpenCredential({ type: "certification", data: cert });
    } else if (modalContext) {
      modalContext.openCredentialModal({ type: "certification", data: cert });
    }
  };

  const handleOpenPub = (pub: PublicationItem) => {
    if (onOpenCredential) {
      onOpenCredential({ type: "publication", data: pub });
    } else if (modalContext) {
      modalContext.openCredentialModal({ type: "publication", data: pub });
    }
  };

  return (
    <section id="credentials" className="scroll-mt-20 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <SectionHeader
          eyebrow="05 // Academic & Professional Credentials"
          title="Education, Certifications & IEEE Publications"
          description="Verified academic record, industry certifications, and peer-reviewed IEEE conference publications."
        />
        <span className="text-xs font-mono text-blue-600 dark:text-blue-400">
          ✦ Click any item to view credential popup
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Education */}
        <div className="group rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 space-y-4 shadow-sm hover:border-blue-500/40 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-base font-bold text-foreground">
                Education
              </h3>
            </div>
            <Badge variant="subtle" className="font-mono text-[10px]">
              Academic
            </Badge>
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                onClick={() => handleOpenEducation(edu)}
                className="rounded-xl border border-border/70 bg-background/60 p-4 space-y-2 cursor-pointer hover:border-blue-500/50 hover:bg-background/90 transition-all shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400">
                    {edu.degree}
                  </p>
                  <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded shrink-0">
                    Popup
                  </span>
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  {edu.institution}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/50">
                  <span className="font-mono text-xs text-muted-foreground">
                    {edu.period}
                  </span>
                  <Badge variant="accent" className="font-mono text-xs">
                    {edu.score}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="group rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 space-y-4 shadow-sm hover:border-blue-500/40 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Award className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-base font-bold text-foreground">
                Certifications
              </h3>
            </div>
            <Badge variant="subtle" className="font-mono text-[10px]">
              Industry
            </Badge>
          </div>

          <div className="space-y-4">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                onClick={() => handleOpenCert(cert)}
                className="rounded-xl border border-border/70 bg-background/60 p-4 space-y-2 cursor-pointer hover:border-blue-500/50 hover:bg-background/90 transition-all shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400">
                    {cert.title}
                  </p>
                  <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded shrink-0">
                    Popup
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                <div className="flex items-center justify-between pt-1 border-t border-border/50">
                  <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {cert.credentialLabel}
                  </span>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"
                    title="Open verification link"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="group rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 space-y-4 shadow-sm hover:border-blue-500/40 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-base font-bold text-foreground">
                IEEE Publications
              </h3>
            </div>
            <Badge variant="subtle" className="font-mono text-[10px]">
              Peer-Reviewed
            </Badge>
          </div>

          <div className="space-y-4">
            {publications.map((pub) => (
              <div
                key={pub.id}
                onClick={() => handleOpenPub(pub)}
                className="rounded-xl border border-border/70 bg-background/60 p-4 space-y-2 cursor-pointer hover:border-blue-500/50 hover:bg-background/90 transition-all shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent" className="font-mono text-[10px]">
                    {pub.label}
                  </Badge>
                  <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded">
                    Popup
                  </span>
                </div>
                <p className="text-xs font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400 line-clamp-2">
                  &quot;{pub.title}&quot;
                </p>
                <p className="text-[11px] text-muted-foreground line-clamp-1">
                  {pub.conference}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[11px]">
                  <span className="font-mono text-muted-foreground">
                    Doc #{pub.documentId}
                  </span>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>IEEE Xplore</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
