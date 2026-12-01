"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  User,
  Sparkles,
  Maximize2,
  CheckCircle2,
  Layers,
  Award,
  MapPin,
  Building2,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { usePortfolioModal } from "@/components/modals/modal-context";
import type { ProfileData } from "@/types/portfolio";

interface AboutOverviewSectionProps {
  profile: ProfileData;
}

export function AboutOverviewSection({ profile }: AboutOverviewSectionProps) {
  let modalContext: ReturnType<typeof usePortfolioModal> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    modalContext = usePortfolioModal();
  } catch {
    modalContext = null;
  }

  const handleOpenBio = (e: React.MouseEvent) => {
    if (modalContext) {
      e.preventDefault();
      modalContext.openProfileModal(profile);
    }
  };

  return (
    <section id="about" className="scroll-mt-20 space-y-6">
      <SectionHeader
        eyebrow="00 // Professional Profile"
        title="Engineering Production Web, Mobile & Enterprise Platforms"
        description={profile.summary}
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenBio}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline bg-blue-500/10 px-2.5 py-1 rounded-md"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Full Profile Popup</span>
            </button>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <span>About Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 sm:p-8 space-y-4 shadow-sm hover:border-blue-500/30 transition-all flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Executive Summary</span>
              </span>
              <Badge variant="subtle" className="font-mono text-[10px]">
                Verified Background
              </Badge>
            </div>

            {profile.aboutParagraphs.slice(0, 2).map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-foreground/90 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleOpenBio}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500"
            >
              <span>Read complete career journey, ethics & positioning in popup</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <span className="font-mono text-xs text-muted-foreground">
              B.E. CSE • 9.25 CGPA
            </span>
          </div>
        </div>

        {/* At a Glance Profile Card with Photo */}
        <div className="rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 space-y-4 flex flex-col justify-between shadow-sm hover:border-blue-500/30 transition-all">
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-border/60 pb-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-border/80 bg-muted shadow-sm shrink-0">
                <img
                  src="/images/logesh.jpg"
                  alt="Logesh T"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-foreground truncate">
                  Logesh T
                </h4>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium truncate">
                  Software Engineer L2
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenBio}
                className="text-[10px] font-mono text-blue-500 hover:underline shrink-0"
              >
                Expand
              </button>
            </div>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground text-xs">Employer</dt>
                <dd className="font-semibold text-foreground text-right text-xs">
                  Techcedence Infosystems
                </dd>
              </div>
              <div className="flex justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground text-xs">Experience</dt>
                <dd className="font-semibold text-foreground text-right text-xs">
                  4+ Years (Since Jul 2021)
                </dd>
              </div>
              <div className="flex justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground text-xs">Verified Projects</dt>
                <dd className="font-semibold text-blue-600 dark:text-blue-400 text-right text-xs">
                  13 Case Studies
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground text-xs">Education</dt>
                <dd className="font-semibold text-foreground text-right text-xs">
                  B.E. CSE (9.25 CGPA)
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-3 border-t border-border/60 flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Verified against official CV & source-of-truth audit.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
