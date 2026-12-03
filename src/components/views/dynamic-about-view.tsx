"use client";

import React from "react";
import Link from "next/link";
import {
  Download,
  ShieldCheck,
  MapPin,
  Building2,
  Calendar,
  Award,
  BookOpen,
  Terminal,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  Gamepad2,
  Trophy,
  Swords,
  Flame,
  Zap,
} from "lucide-react";
import { useTemplate } from "@/components/layout/template-provider";
import { SectionHeader } from "@/components/ui/section-header";
import { CredentialsSection } from "@/components/sections/credentials-section";
import { SkillsAndAiSection } from "@/components/sections/skills-and-ai-section";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { AboutSkeleton, useViewMountTransition } from "@/components/ui/portfolio-skeleton";
import type {
  ProfileData,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface DynamicAboutViewProps {
  profile: ProfileData;
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

export function DynamicAboutView({
  profile,
  skills,
  education,
  certifications,
  publications,
}: DynamicAboutViewProps) {
  const { template } = useTemplate();
  const { isLoading } = useViewMountTransition(template);

  // If not yet mounted or during layout transition, render the structural skeleton loader
  if (isLoading) {
    return <AboutSkeleton template={template} />;
  }

  // Professional layouts (Nature, Showcase, Bento) share the polished card-based sub-pages;
  // only "gamified" should ever fall through to the arcade-styled view at the end.
  if (template === "bento" || template === "nature" || template === "showcase") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-16 animate-in fade-in duration-200">
        <section className="space-y-8">
          <SectionHeader
            eyebrow="About // Logesh T"
            title={`${profile.name} — ${profile.role}`}
            description={profile.headline}
            rightSlot={
              <div className="flex flex-wrap gap-2">
              <a
                href="/documents/Logesh_T_Resume.pdf"
                download="Logesh_T_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-blue-500/40 shadow-xs"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume (PDF)</span>
              </a>
              <a
                href="/documents/Logesh_T_CV.pdf"
                download="Logesh_T_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-blue-500/40 shadow-xs"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CV (PDF)</span>
              </a>
              </div>
            }
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-3xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-border/70 pb-6">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-2xl border-2 border-border/90 bg-muted shadow-md shrink-0">
                  <img
                    src="/images/logesh.jpg"
                    alt={profile.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <Badge variant="accent" className="font-mono text-xs">
                      {profile.currentEmployer}
                    </Badge>
                    <Badge variant="outline" className="font-mono text-xs">
                      {profile.experienceYears} Commercial Delivery
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{profile.role}</h3>
                  <p className="text-xs font-mono text-muted-foreground flex items-center justify-center sm:justify-start gap-1">
                    <MapPin className="h-3.5 w-3.5 text-blue-500" />
                    <span>{profile.location}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Executive Professional Dossier
                </h4>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {profile.summary}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-blue-500/30 bg-blue-500/5 p-6 space-y-3">
                <span className="font-mono text-xs uppercase font-bold text-blue-600 dark:text-blue-400">
                  Academic Standard
                </span>
                <p className="text-2xl font-black text-foreground">9.25 / 10 CGPA</p>
                <p className="text-xs text-muted-foreground">
                  Bachelor of Engineering in Computer Science & Engineering from Kongu Engineering College (First Class with Distinction).
                </p>
              </div>

              <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-3">
                <span className="font-mono text-xs uppercase font-bold text-emerald-600 dark:text-emerald-400">
                  IEEE Authorship
                </span>
                <p className="text-2xl font-black text-foreground">2 Publications</p>
                <p className="text-xs text-muted-foreground">
                  Deep learning and facial/group emotion recognition using convolutional neural networks published in IEEE conferences.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CredentialsSection
          education={education}
          certifications={certifications}
          publications={publications}
        />

        <SkillsAndAiSection skills={skills} aiPositioningNote={profile.aiPositioningNote} />
      </div>
    );
  }

  if (template === "minimal") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-10 animate-in fade-in duration-200 font-sans">
        <div className="border-b border-border/80 pb-4">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
            Executive Curriculum Vitae // Professional Profile
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            {profile.name} — Curriculum Vitae
          </h1>
          <p className="text-xs text-muted-foreground mt-1 max-w-3xl">
            {profile.headline}
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
            <h3 className="text-sm font-mono uppercase font-bold text-foreground">
              Professional Executive Summary
            </h3>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {profile.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
              <h3 className="text-sm font-mono uppercase font-bold text-foreground">
                Academic Background
              </h3>
              {education.map((e) => (
                <div key={e.id} className="space-y-1 border-b border-border/60 pb-3 last:border-none">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-foreground">{e.degree}</span>
                    <span className="font-mono text-muted-foreground">{e.period}</span>
                  </div>
                  <p className="text-xs text-blue-600 dark:text-blue-400">{e.institution}</p>
                  <p className="text-xs text-muted-foreground font-mono">Score: {e.score}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
              <h3 className="text-sm font-mono uppercase font-bold text-foreground">
                Peer-Reviewed IEEE Research
              </h3>
              {publications.map((p) => (
                <div key={p.id} className="space-y-1 border-b border-border/60 pb-3 last:border-none">
                  <h4 className="text-xs font-bold text-foreground">&ldquo;{p.title}&rdquo;</h4>
                  <p className="text-[11px] font-mono text-muted-foreground">{p.conference}</p>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-[11px] font-mono text-blue-500 hover:underline inline-flex items-center gap-1">
                      <span>IEEE Record #{p.documentId}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (template === "cyber") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-foreground font-bold text-sm">
              cat /etc/engineer.dossier.json
            </span>
          </div>
          <span className="text-muted-foreground">User: logesh_t (uid=1000)</span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 text-slate-300 shadow-2xl">
          <p><span className="text-purple-400">export const</span> <span className="text-cyan-300">EngineerDossier</span> = {"{"}</p>
          <div className="pl-6 space-y-1">
            <p><span className="text-blue-400">handle</span>: <span className="text-emerald-300">&quot;Logesh T&quot;</span>,</p>
            <p><span className="text-blue-400">role</span>: <span className="text-emerald-300">&quot;Software Engineer L2&quot;</span>,</p>
            <p><span className="text-blue-400">guild</span>: <span className="text-emerald-300">&quot;Techcedence Infosystems Pvt. Ltd.&quot;</span>,</p>
            <p><span className="text-blue-400">experience</span>: <span className="text-yellow-300">&quot;4+ Years&quot;</span>,</p>
            <p><span className="text-blue-400">academicStandard</span>: <span className="text-yellow-300">&quot;Kongu Engineering College (CGPA: 9.25/10)&quot;</span>,</p>
            <p><span className="text-blue-400">ieeePapers</span>: [
              {publications.map((p) => `"${p.title}"`).join(", ")}
            ],</p>
            <p><span className="text-blue-400">bioSummary</span>: <span className="text-slate-400">&quot;{profile.summary}&quot;</span>,</p>
          </div>
          <p>{"};"}</p>
        </div>
      </div>
    );
  }

  // Gamified layout
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans select-none">
      <div className="rounded-3xl border border-blue-500/40 bg-gradient-to-b from-blue-500/10 via-card to-card p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-3 border-b border-border/80 pb-4">
          <span className="rounded-2xl bg-blue-500/20 text-blue-500 p-2.5 border border-blue-500/40">
            <Gamepad2 className="h-6 w-6 animate-pulse" />
          </span>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
              Character Dossier // Hero Stats & Lore
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
              Hero Lore & Mastered Attributes
            </h1>
          </div>
        </div>
        <p className="text-xs text-muted-foreground font-mono">
          Full character stats, academic crests, and legendary research artifacts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h3 className="font-bold text-foreground text-sm uppercase font-mono">Level & Attributes</h3>
          </div>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Class:</span>
              <span className="font-bold text-foreground">Full Stack Architect</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Level:</span>
              <span className="font-bold text-blue-500">Level 2 (Software Engineer)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Commercial XP:</span>
              <span className="font-bold text-emerald-500">4+ Years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Academic Honor:</span>
              <span className="font-bold text-amber-500">9.25 CGPA Distinction</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <BookOpen className="h-5 w-5 text-blue-500" />
            <h3 className="font-bold text-foreground text-sm uppercase font-mono">Legendary Scrolls</h3>
          </div>
          <div className="space-y-2">
            {publications.map((p, idx) => (
              <div key={p.id} className="text-xs space-y-1">
                <span className="text-[10px] font-mono text-amber-500 font-bold block">📜 Scroll #{idx + 1}</span>
                <p className="font-bold text-foreground line-clamp-2">&ldquo;{p.title}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <Swords className="h-5 w-5 text-purple-500" />
            <h3 className="font-bold text-foreground text-sm uppercase font-mono">Current Guild Station</h3>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-bold text-foreground">{profile.currentEmployer}</p>
            <p className="text-muted-foreground">{profile.role}</p>
            <p className="text-muted-foreground leading-relaxed">{profile.summary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
