"use client";

import { TypewriterText } from "@/components/ui/typewriter-text";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Download,
  ExternalLink,
  Layers,
  MapPin,
  Sparkles,
  User,
  ShieldCheck,
  Code2,
  BookOpen,
  Award,
  Zap,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  Building2,
  Maximize2,
  Calendar,
  Compass,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { InteractiveTechDeck } from "@/components/sections/interactive-tech-deck";
import type {
  ProfileData,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface BentoViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

export function BentoView({
  profile,
  experiences,
  allProjects,
  featuredProjects,
  skills,
  education,
  publications,
}: BentoViewProps) {
  const modalContext = usePortfolioModal();
  const [selectedSpotlightIndex, setSelectedSpotlightIndex] = useState(0);

  // Top flagship projects for the spotlight deck
  const spotlightList =
    featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 4);
  const currentSpotlight =
    spotlightList[selectedSpotlightIndex] || spotlightList[0];

  const triggerAssistant = () => {
    window.dispatchEvent(new CustomEvent("open-portfolio-assistant"));
  };

  const handleOpenBio = () => {
    modalContext.openProfileModal(profile);
  };

  const handleOpenProject = (project: ProjectItem) => {
    modalContext.openProjectModal(project);
  };

  const handleOpenExp = (exp: ExperienceItem) => {
    modalContext.openExperienceModal(exp);
  };

  const handleOpenPub = (pub: PublicationItem) => {
    modalContext.openCredentialModal({ type: "publication", data: pub });
  };

  const handleOpenEdu = (edu: EducationItem) => {
    modalContext.openCredentialModal({ type: "education", data: edu });
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-8 sm:space-y-10">
      {/* Dynamic Animated Ambient Glow in Background */}
      <div className="fixed top-12 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none animate-glow-shift" />
      <div className="fixed top-1/2 right-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px] pointer-events-none animate-glow-shift" />

      {/* Top Status Bar (Non-redundant layout indicator) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3">
        <div className="flex items-center gap-2">
          <Badge variant="accent" className="font-mono text-xs py-1 px-3">
            {profile.currentEmployer} • {profile.role}
          </Badge>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs text-muted-foreground bg-card/80 border border-border/80 px-2.5 py-0.5 rounded-md">
            <MapPin className="h-3 w-3 text-blue-500" />
            <span>{profile.location}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Available for High-Impact Roles & Consultation</span>
        </div>
      </div>

      {/* =========================================================================
          ROW 1: ASYMMETRIC BENTO GRID HERO & PRODUCTION TELEMETRY
         ========================================================================= */}
      <div id="sec-overview" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch scroll-mt-24">
        {/* Bento Tile 1: Hero Identity + Portrait (8 cols) */}
        <div className="bento-tile lg:col-span-8 rounded-3xl p-4 sm:p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
            {/* Portrait with Glowing Live Status Ring */}
            <div className="relative shrink-0">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 opacity-60 blur-md group-hover:opacity-100 transition-opacity" />
              <div className="relative h-28 w-28 sm:h-36 sm:w-36 overflow-hidden rounded-2xl border-2 border-border/90 bg-muted shadow-lg">
                <img
                  src="/images/logesh.jpg"
                  alt={profile.name}
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-background" />
              </span>
            </div>

            {/* Headline and Narrative */}
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-mono text-blue-700 dark:text-blue-300">
                <Sparkles className="h-3 w-3 text-amber-500" />
                <span>Software Engineer L2 • {profile.experienceYears} Exp</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
                {profile.name}
              </h1>
              <p className="min-h-[1.75rem] text-lg sm:text-xl font-bold text-foreground">
                <span className="text-muted-foreground">I&apos;m a </span>
                <TypewriterText className="text-blue-600 dark:text-blue-400" cursorClassName="bg-blue-500" />
              </p>
              <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed">
                {profile.headline}
              </p>
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {profile.summary}
              </p>
            </div>
          </div>

          {/* Action Pills */}
          <div className="pt-4 mt-4 sm:pt-6 sm:mt-6 border-t border-border/70 flex flex-wrap items-center gap-2 relative z-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-500 transition-all cursor-pointer"
            >
              <span>Explore 13 Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:bg-muted transition-all cursor-pointer"
            >
              <Briefcase className="h-3.5 w-3.5 text-blue-500" />
              <span>Career Record</span>
            </Link>
            <button
              type="button"
              onClick={triggerAssistant}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-all cursor-pointer"
            >
              <Bot className="h-3.5 w-3.5" />
              <span>Ask AI Assistant</span>
            </button>
            <button
              type="button"
              onClick={handleOpenBio}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:bg-muted transition-all cursor-pointer"
            >
              <User className="h-3.5 w-3.5 text-purple-500" />
              <span>Bio Dossier</span>
            </button>
            <a
              href="/documents/Logesh_T_Resume.pdf"
              download="Logesh_T_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all ml-auto"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </a>
            <a
              href="/documents/Logesh_T_CV.pdf"
              download="Logesh_T_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">CV</span>
            </a>
          </div>
        </div>

        {/* Bento Tile 2: Live Production Telemetry (4 cols) */}
        <div className="bento-tile lg:col-span-4 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-semibold">
              <Activity className="h-3.5 w-3.5 text-emerald-500" />
              <span>Production Telemetry</span>
            </span>
            <Badge variant="accent" className="font-mono text-[10px] py-0 px-1.5">
              LIVE
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 space-y-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight block">
                13
              </span>
              <span className="text-[11px] text-muted-foreground leading-tight block">
                Verified Projects Delivered
              </span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 space-y-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight block">
                4+ Yrs
              </span>
              <span className="text-[11px] text-muted-foreground leading-tight block">
                Software Engineering
              </span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 space-y-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight block">
                9.25
              </span>
              <span className="text-[11px] text-muted-foreground leading-tight block">
                B.E. CSE CGPA (Kongu)
              </span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 space-y-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400 tracking-tight block">
                2 IEEE
              </span>
              <span className="text-[11px] text-muted-foreground leading-tight block">
                Research Papers (CNN)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/60">
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>100% Audit Verified</span>
            </span>
            <Link
              href="/about"
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              Details &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ROW 2: INTERACTIVE SPOTLIGHT SHOWCASE & AI VELOCITY
         ========================================================================= */}
      <div id="sec-spotlight" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch scroll-mt-24">
        {/* Spotlight Project Showcase (7 cols) */}
        {currentSpotlight && (
          <div className="bento-tile lg:col-span-7 rounded-3xl p-4 sm:p-6 md:p-7 flex flex-col justify-between shadow-sm space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Flagship Project Showcase</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenProject(currentSpotlight)}
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-blue-500 transition-colors"
                >
                  <span>Open Case Study Popup</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>

              {/* Spotlight Selector Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {spotlightList.map((proj, idx) => (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => setSelectedSpotlightIndex(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 cursor-pointer ${
                      selectedSpotlightIndex === idx
                        ? "bg-blue-600 text-white font-semibold shadow-xs"
                        : "border border-border/70 bg-card text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {proj.title}
                  </button>
                ))}
              </div>

              {/* Selected Spotlight Card */}
              <div
                onClick={() => handleOpenProject(currentSpotlight)}
                className="rounded-2xl border border-border/80 bg-background/70 p-4 sm:p-5 space-y-3 cursor-pointer hover:border-blue-500/50 transition-colors group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent" className="font-mono text-xs">
                    {currentSpotlight.domain}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {currentSpotlight.employer} • {currentSpotlight.period}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>{currentSpotlight.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-blue-500" />
                  </h3>
                  <p className="text-xs text-muted-foreground font-medium">
                    {currentSpotlight.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed line-clamp-2">
                  {currentSpotlight.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentSpotlight.stack.map((tech) => (
                    <TechPill key={tech} name={tech} variant="compact" />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/60 pt-3">
              <span className="font-mono text-[11px]">
                Role: {currentSpotlight.role}
              </span>
              <button
                type="button"
                onClick={() => handleOpenProject(currentSpotlight)}
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Read full architecture &rarr;
              </button>
            </div>
          </div>
        )}

        {/* AI & Modern Prototyping Tile (5 cols) */}
        <div className="bento-tile lg:col-span-5 rounded-3xl p-4 sm:p-6 md:p-7 flex flex-col justify-between shadow-sm space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400 font-semibold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>AI Engineering Velocity</span>
              </span>
              <Badge variant="subtle" className="text-[10px] font-mono">
                Developer Productivity
              </Badge>
            </div>

            <h3 className="text-xl font-bold text-foreground">
              AI-Augmented Full-Stack Development
            </h3>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {profile.aiPositioningNote}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Google Antigravity", "OpenAI Codex", "ChatGPT", "Vibe Coding"].map((tool) => (
                <TechPill key={tool} name={tool} variant="colorful" />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-3 text-xs text-muted-foreground font-mono flex items-center gap-2">
            <span className="text-blue-500">ℹ</span>
            <span>Grounded architecture, zero synthetic claims, 100% verified.</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ROW 3: INTERACTIVE ANIMATED TECH STACK EXPLORER (Branded Tech Deck)
          Replaces boring static text lists with animated interactive cards!
         ========================================================================= */}
      <section id="sec-skills" className="scroll-mt-24 space-y-4">
        <div className="border-b border-border/80 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
              Interactive Technical Capabilities
            </h2>
            <p className="text-xs text-muted-foreground">
              Click any category or skill card to inspect where it was applied in production.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>Filter Projects by Stack &rarr;</span>
          </Link>
        </div>

        <InteractiveTechDeck skills={skills} allProjects={allProjects} />
      </section>

      {/* =========================================================================
          ROW 4: ENTERPRISE PROJECT PORTFOLIO BANNER & DIRECTORY ACCESS
          Curated preview that invites the user into the dedicated 13-project hub!
         ========================================================================= */}
      <section id="sec-projects" className="scroll-mt-24 space-y-5">
        <div className="border-b border-border/80 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
              Enterprise Project Inventory
            </h2>
            <p className="text-xs text-muted-foreground">
              13 verified production deliverables across Asset Management, Healthcare, Warehouse IoT, and EdTech.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span>Explore All 13 Projects Hub &rarr;</span>
          </Link>
        </div>

        {/* 4 Flagship Project Cards Grid (Compact & Non-redundant) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {allProjects.slice(0, 4).map((project) => (
            <div
              key={project.slug}
              onClick={() => handleOpenProject(project)}
              className="bento-tile rounded-2xl p-5 flex flex-col justify-between space-y-3 cursor-pointer hover:border-blue-500/50 hover:-translate-y-1 transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-1">
                  <Badge variant="accent" className="font-mono text-[10px]">
                    {project.domain}
                  </Badge>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {project.period}
                  </span>
                </div>
                <h3 className="text-base font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {project.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] text-muted-foreground">
                  {project.stack.slice(0, 2).join(", ")} +{project.stack.length - 2}
                </span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Popup &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Full Project Hub Invitation Card */}
        <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-purple-500/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-foreground flex items-center gap-2">
              <Compass className="h-4 w-4 text-blue-500" />
              <span>Looking for the complete 13 Case Studies?</span>
            </h4>
            <p className="text-xs text-muted-foreground max-w-2xl">
              Filter by Healthcare, Low-Code, BLE/RFID Warehouse IoT, Digital Identity, or EdTech with verified contributions and architecture specifications.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-blue-500 transition-colors shrink-0"
          >
            <span>Open Projects Directory (13)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* =========================================================================
          ROW 5: CAREER TRAJECTORY & RESEARCH PREVIEW
         ========================================================================= */}
      <div id="sec-experience" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24">
        {/* Left Column: Career Highlights (7 cols) */}
        <section className="lg:col-span-7 space-y-4">
          <div className="border-b border-border/80 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                Career Progression
              </h2>
              <p className="text-xs text-muted-foreground">
                Techcedence Infosystems L2 &rarr; IResponsive &rarr; iamneo &rarr; Freelance.
              </p>
            </div>
            <Link
              href="/experience"
              className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
            >
              Full Timeline &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                onClick={() => handleOpenExp(exp)}
                className="bento-tile rounded-2xl p-4 sm:p-5 space-y-2 cursor-pointer hover:border-blue-500/50 transition-colors group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {exp.company}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {exp.role}
                    </p>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {exp.period}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {exp.summary}
                </p>
                {exp.companyDescription && (
                  <div className="pt-1.5 border-t border-border/50 flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground truncate max-w-[220px]">
                      {exp.companyDescription}
                    </span>
                    {exp.companyUrl && (
                      <span className="text-blue-500 font-mono text-[10px] inline-flex items-center gap-0.5 shrink-0 ml-1">
                        Site <ArrowUpRight className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Right Column: Academic & IEEE Credentials (5 cols) */}
        <section id="sec-credentials" className="lg:col-span-5 space-y-4 scroll-mt-24">
          <div className="border-b border-border/80 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                Academic & IEEE Research
              </h2>
              <p className="text-xs text-muted-foreground">
                University honors & peer-reviewed papers.
              </p>
            </div>
            <Link
              href="/about"
              className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
            >
              Dossier &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {/* Education */}
            {education.map((edu) => (
              <div
                key={edu.id}
                onClick={() => handleOpenEdu(edu)}
                className="bento-tile rounded-2xl p-4 space-y-1.5 cursor-pointer hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-blue-500 font-semibold flex items-center gap-1">
                    <Award className="h-3.5 w-3.5" />
                    <span>Degree</span>
                  </span>
                  <Badge variant="accent" className="font-mono text-[10px]">
                    {edu.score}
                  </Badge>
                </div>
                <h3 className="text-sm font-bold text-foreground">{edu.degree}</h3>
                <p className="text-xs text-muted-foreground">{edu.institution} ({edu.period})</p>
              </div>
            ))}

            {/* IEEE Publications */}
            {publications.map((pub) => (
              <div
                key={pub.id}
                onClick={() => handleOpenPub(pub)}
                className="bento-tile rounded-2xl p-4 space-y-1.5 cursor-pointer hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="accent" className="font-mono text-[10px]">
                    {pub.label} • Doc #{pub.documentId}
                  </Badge>
                  <span className="text-[10px] font-mono text-blue-500">Popup &rarr;</span>
                </div>
                <h3 className="text-xs font-bold text-foreground leading-snug line-clamp-2">
                  &quot;{pub.title}&quot;
                </h3>
                <p className="text-[11px] text-muted-foreground line-clamp-1">
                  {pub.conference}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
