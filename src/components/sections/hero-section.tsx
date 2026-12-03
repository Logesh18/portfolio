"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Download,
  ExternalLink,
  MapPin,
  Sparkles,
  Layers,
  User,
  SlidersHorizontal,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { TemplateSwitcher } from "@/components/layout/template-switcher";
import type { ProfileData } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  let modalContext: ReturnType<typeof usePortfolioModal> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    modalContext = usePortfolioModal();
  } catch {
    modalContext = null;
  }

  const triggerAssistant = () => {
    window.dispatchEvent(new CustomEvent("open-portfolio-assistant"));
  };

  const handleOpenBio = () => {
    if (modalContext) {
      modalContext.openProfileModal(profile);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-background/40 via-card/30 to-background/40 backdrop-blur-xs">
      {/* Background colorful decorative glows */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />
      <div className="absolute top-20 -right-32 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 py-12 sm:px-6 sm:py-20 lg:px-10 space-y-10">
        {/* Template Switcher & Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" className="font-mono text-xs py-1 px-3 shadow-xs">
              {profile.currentEmployer} • {profile.experienceYears} Experience
            </Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground bg-card/80 border border-border/80 px-2.5 py-1 rounded-md">
              <MapPin className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          </div>

          <TemplateSwitcher variant="pill" />
        </div>

        {/* Hero Main Content: Left Column (Text & CTAs) + Right Column (Portrait Photo Card) */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">
          {/* Left Column: Headlines & Actions */}
          <div className="flex-1 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono uppercase tracking-widest">
                {profile.name} — {profile.role}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
              {profile.headline}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-1 max-w-2xl mx-auto lg:mx-0">
              {profile.subheadline}
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href="#featured-projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-500 transition-all hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>{profile.heroActions.exploreProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:border-blue-500/50 hover:bg-muted/60 transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Briefcase className="h-4 w-4 text-blue-500" aria-hidden="true" />
                <span>{profile.heroActions.viewExperience}</span>
              </a>

              <button
                type="button"
                onClick={triggerAssistant}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Bot className="h-4 w-4" aria-hidden="true" />
                <span>{profile.heroActions.askAssistant}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenBio}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/70 transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <User className="h-4 w-4 text-purple-500" />
                <span>Full Bio (Popup)</span>
              </button>

              <a
                href="/documents/Logesh_T_Resume.pdf"
                download="Logesh_T_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-background/80 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profile.heroActions.downloadResume}</span>
              </a>
              <a
                href="/documents/Logesh_T_CV.pdf"
                download="Logesh_T_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-background/80 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: High-Impact Portrait Photo Card */}
          <div className="relative group shrink-0">
            {/* Colorful glowing ambient halo */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 opacity-60 blur-xl group-hover:opacity-90 transition-all duration-500" />

            <div className="relative overflow-hidden rounded-3xl border-2 border-border/90 bg-card p-3 shadow-2xl">
              <div className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80 overflow-hidden rounded-2xl bg-muted">
                <img
                  src="/images/logesh.jpg"
                  alt="Logesh T — Software Engineer L2"
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlaid status badge */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/20 bg-background/85 backdrop-blur-md p-2.5 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-semibold text-foreground">
                      Full-Stack & Mobile L2
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-bold">
                    Techcedence
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Core Tech Strip with Branded Icons */}
        <div className="pt-6 border-t border-border/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-muted-foreground flex items-center gap-1.5 mr-1 font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              <span>Core Stack:</span>
            </span>
            {["React", "Next.js", "Angular", "Node.js", "TypeScript", "PostgreSQL", "React Native", "Prisma ORM"].map((tech) => (
              <TechPill key={tech} name={tech} variant="compact" />
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            {profile.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/80 px-2.5 py-1 text-muted-foreground hover:text-foreground hover:border-blue-500/40 transition-colors"
              >
                <span>{social.label}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
