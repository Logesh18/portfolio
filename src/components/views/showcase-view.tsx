"use client";

import { TypewriterText } from "@/components/ui/typewriter-text";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Building2,
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Wrench,
  Sparkles,
  Download,
  Mail,
  Phone,
  MapPin,
  Bot,
  Search,
  Filter,
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  Maximize2,
  Copy,
  Check,
  Cpu,
  Flame,
  Zap,
  Globe,
  Radio,
  Star,
  Compass,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { copyToClipboard } from "@/lib/utils/clipboard";
import { CareerTimeline } from "@/components/experience/career-timeline";
import type {
  ProfileData,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface ShowcaseViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

export function ShowcaseView({
  profile,
  experiences,
  allProjects,
  featuredProjects,
  skills,
  education,
  certifications,
  publications,
}: ShowcaseViewProps) {
  const modalContext = usePortfolioModal();

  // Search & Filter state for Projects section
  const [projectSearch, setProjectSearch] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("All");

  // Interactive timeline active era selection

  // Active skills category tab
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>("all");

  // Copy feedback state
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (field: string, text: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const openAssistant = (prompt?: string) => {
    window.dispatchEvent(
      new CustomEvent("open-portfolio-assistant", {
        detail: { prompt },
      })
    );
  };

  // Distinct domains across all 13 projects
  const domains = useMemo(() => {
    const set = new Set<string>();
    allProjects.forEach((p) => set.add(p.domain));
    return ["All", ...Array.from(set)];
  }, [allProjects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      const matchesDomain =
        selectedDomain === "All" || p.domain === selectedDomain;
      const q = projectSearch.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.employer.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesDomain && matchesSearch;
    });
  }, [allProjects, selectedDomain, projectSearch]);


  // Distinct skill categories
  const skillCategories = useMemo(() => {
    return ["all", ...skills.map((s) => s.category)];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (activeSkillCategory === "all") return skills;
    return skills.filter((s) => s.category === activeSkillCategory);
  }, [skills, activeSkillCategory]);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 pb-36 sm:pb-44 space-y-16 animate-in fade-in duration-300">
      {/* =====================================================================
          1. HERO & VALUE PROPOSITION BANNER (#showcase-overview)
         ===================================================================== */}
      <section
        id="showcase-overview"
        className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-blue-500/25 dark:border-border/80 bg-gradient-to-br from-white via-slate-50/95 to-blue-50/60 dark:from-card/95 dark:via-card/85 dark:to-blue-950/20 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-xl shadow-blue-500/5 dark:shadow-none"
      >
        {/* Top Chromatic Gradient Accent Ribbon */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400" />

        {/* Colorful internal ambient gradient ribbons */}
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-400/25 to-emerald-400/20 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-500/25 via-purple-500/20 to-pink-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-12">
          {/* Left Column: Portrait & Identity Details */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left flex-1">
            <div className="relative group shrink-0">
              <div className="relative h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-3xl border-2 border-border/90 bg-muted shadow-2xl p-0.5 bg-gradient-to-tr from-blue-500 via-indigo-500 to-emerald-400">
                <img
                  src="/images/logesh.jpg"
                  alt={profile.name}
                  className="h-full w-full object-cover object-top rounded-[22px] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span
                className="absolute -bottom-2.5 -right-2.5 flex items-center gap-1 rounded-full border border-emerald-500/60 bg-emerald-950 text-emerald-200 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-mono font-bold shadow-lg"
                title="Commercial production verified"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Verified L2</span>
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <Badge variant="accent" className="font-mono text-xs py-1 px-3 bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 font-bold">
                  {profile.currentEmployer}
                </Badge>
                <Badge variant="outline" className="font-mono text-xs py-1 px-3 font-semibold text-slate-800 dark:text-slate-200">
                  {profile.role}
                </Badge>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-muted-foreground bg-muted/80 border border-border/70 px-2.5 py-1 rounded-full font-medium">
                  <MapPin className="h-3 w-3 text-blue-500" />
                  <span>{profile.location}</span>
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-foreground">
                  {profile.name}
                </h1>
                <p className="mt-1.5 min-h-[2rem] text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">
                  <span className="text-slate-500 dark:text-slate-400">I&apos;m a </span>
                  <TypewriterText className="bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 dark:from-blue-300 dark:via-violet-300 dark:to-fuchsia-300 bg-clip-text text-transparent" cursorClassName="bg-violet-500" />
                </p>
                <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                  {profile.headline}
                </p>
              </div>

              {/* Verified Impact Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent p-3 text-center sm:text-left shadow-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-blue-700 dark:text-blue-400 block">Experience</span>
                  <span className="text-lg font-black text-slate-900 dark:text-foreground">{profile.experienceYears}</span>
                </div>
                <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-teal-500/5 to-transparent p-3 text-center sm:text-left shadow-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-cyan-700 dark:text-cyan-400 block">Projects</span>
                  <span className="text-lg font-black text-cyan-700 dark:text-cyan-300">13 Built</span>
                </div>
                <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-transparent p-3 text-center sm:text-left shadow-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 block">Stack</span>
                  <span className="text-lg font-black text-emerald-700 dark:text-emerald-300">Full-Stack</span>
                </div>
                <div className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 via-fuchsia-500/5 to-transparent p-3 text-center sm:text-left shadow-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-purple-700 dark:text-purple-400 block">Research</span>
                  <span className="text-lg font-black text-purple-700 dark:text-purple-300">IEEE Author</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Instant CTAs & Hiring Shortcuts */}
          <div className="flex flex-col gap-3 w-full sm:w-auto lg:min-w-[260px] shrink-0">
            <a
              href="/documents/Logesh_T_Resume.pdf"
              download="Logesh_T_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-700 hover:to-indigo-700 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-102"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
            <a
              href="/documents/Logesh_T_CV.pdf"
              download="Logesh_T_CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-700 hover:to-indigo-700 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-102"
            >
              <Download className="h-4 w-4" />
              <span>Download CV (PDF)</span>
            </a>

            <button
              type="button"
              onClick={() => openAssistant("Tell me why Logesh is a strong candidate for an engineering role")}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-500/40 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-5 py-2.5 text-xs font-bold text-blue-700 dark:text-blue-300 transition-colors shadow-xs"
            >
              <Bot className="h-4 w-4" />
              <span>Ask AI About Candidate Fit</span>
            </button>

            <button
              type="button"
              onClick={() => modalContext.openProfileModal(profile)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-border/80 bg-white dark:bg-card hover:bg-slate-100 dark:hover:bg-muted px-5 py-2.5 text-xs font-semibold text-slate-800 dark:text-foreground transition-colors shadow-xs"
            >
              <Maximize2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Open Detailed Bio Popup</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CAREER TIMELINE (#showcase-experience)
         ===================================================================== */}
      <CareerTimeline
        experiences={experiences}
        allProjects={allProjects}
        experienceYears={profile.experienceYears}
      />

      {/* =====================================================================
          3. COMPLETE 13-PROJECT INVENTORY & QUICK VIEW POPUPS (#showcase-projects)
         ===================================================================== */}
      <section id="showcase-projects" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/70 pb-4">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
              <Layers className="h-4 w-4" />
              <span>Complete Portfolio Inventory // 13 Production Case Studies</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Production Applications & Deliverables
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl">
              Inspect any project below with a 1-click modal popup to review the verified scope boundary, architectural deliverables, impact metrics, and technology stacks.
            </p>
          </div>

          <div className="font-mono text-xs text-muted-foreground bg-muted/40 border border-border/70 px-3 py-1.5 rounded-xl shrink-0">
            Showing <span className="font-bold text-foreground">{filteredProjects.length}</span> of {allProjects.length} Projects
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/90 dark:bg-card/60 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/90 dark:border-border/80 shadow-xs">
          {/* Domain Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {domains.map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setSelectedDomain(dom)}
                className={`rounded-xl px-3 py-1.5 text-xs font-mono transition-all ${
                  selectedDomain === dom
                    ? "bg-blue-600 text-white font-bold shadow-xs"
                    : "bg-slate-50 dark:bg-muted/40 border border-slate-200 dark:border-border/70 text-slate-700 dark:text-muted-foreground hover:text-blue-600 hover:border-blue-500/40"
                }`}
              >
                {dom}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-slate-500 dark:text-muted-foreground absolute left-3 top-2.5" />
            <input
              type="text"
              value={projectSearch}
              onChange={(e) => setProjectSearch(e.target.value)}
              placeholder="Search stack, title, client..."
              className="w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-background pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-foreground placeholder:text-slate-400 dark:placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* 3-Column Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <article
              key={p.slug}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 dark:border-border/80 bg-white/95 dark:bg-card/90 backdrop-blur-sm p-6 shadow-md shadow-blue-500/5 dark:shadow-none hover:shadow-xl hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Domain & Employer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                  <Badge variant="accent" className="font-mono text-xs bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 font-bold">
                    {p.domain}
                  </Badge>
                  <span className="font-mono text-[11px] text-slate-600 dark:text-muted-foreground flex items-center gap-1 font-medium">
                    <Building2 className="h-3 w-3 text-blue-500" />
                    <span className="truncate max-w-[160px]">{p.employer}</span>
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-muted-foreground font-medium line-clamp-1">
                    {p.subtitle}
                  </p>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed line-clamp-3">
                  {p.summary}
                </p>

                {/* Verified Scope Boundary Banner */}
                <div className="rounded-xl border border-blue-500/25 bg-blue-50/70 dark:bg-blue-500/5 p-3 space-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300 flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
                    <span>Verified Scope Boundary</span>
                  </span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 line-clamp-2 leading-relaxed">
                    {p.contributions[0]}
                  </p>
                </div>

                {/* Technology Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.stack.slice(0, 4).map((tech) => (
                    <TechPill key={tech} name={tech} variant="compact" />
                  ))}
                  {p.stack.length > 4 && (
                    <span className="font-mono text-[10px] text-slate-600 dark:text-muted-foreground bg-slate-100 dark:bg-muted/60 border border-slate-200 dark:border-border/60 px-1.5 py-0.5 rounded font-medium">
                      +{p.stack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer Actions: Quick Modal Popup + Link */}
              <div className="mt-5 pt-4 border-t border-border/70 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => modalContext.openProjectModal(p)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition-colors hover:scale-102"
                  title="Open quick case study modal"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Quick View</span>
                </button>

                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-muted-foreground hover:text-blue-600 dark:hover:text-foreground transition-colors py-1.5 px-2.5 rounded-lg border border-slate-200 dark:border-border/70 bg-slate-50 dark:bg-muted/30 hover:bg-slate-100"
                  title="Open dedicated page"
                >
                  <span>Full Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          4. SKILLS & MODERN AI ENGINEERING MATRIX (#showcase-skills)
         ===================================================================== */}
      <section id="showcase-skills" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/70 pb-4">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400 font-bold flex items-center gap-1.5">
              <Cpu className="h-4 w-4" />
              <span>Engineering Competency // Technical Arsenal</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Core Skills & Modern AI Dev Stack
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl">
              Categorized technologies utilized across real-world commercial platforms, real-time IoT architectures, and AI-accelerated workflows.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 bg-muted/60 border border-border/70 p-1 rounded-2xl text-xs font-mono">
            {skillCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveSkillCategory(cat)}
                className={`px-3 py-1.5 rounded-xl capitalize transition-all ${
                  activeSkillCategory === cat
                    ? "bg-card text-foreground font-bold shadow-xs border border-border/80"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((grp) => (
            <div
              key={grp.category}
              className="rounded-3xl border border-slate-200/90 dark:border-border/80 bg-white/95 dark:bg-card/90 backdrop-blur-sm p-6 space-y-4 shadow-md shadow-blue-500/5 dark:shadow-none hover:border-blue-500/40 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <h3 className="font-bold text-base text-slate-900 dark:text-foreground capitalize flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>{grp.category}</span>
                </h3>
                <span className="font-mono text-xs text-blue-700 dark:text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded-md font-bold">
                  {grp.skills.length} Skills
                </span>
              </div>

              {grp.description && (
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{grp.description}</p>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                {grp.skills.map((skillName) => (
                  <Badge
                    key={skillName}
                    variant="outline"
                    className="font-mono text-xs bg-slate-100/90 dark:bg-muted/30 border border-slate-200 dark:border-border/60 text-slate-800 dark:text-slate-200 font-semibold hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 px-2.5"
                  >
                    {skillName}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          5. CREDENTIALS, EDUCATION & IEEE RESEARCH (#showcase-credentials)
         ===================================================================== */}
      <section id="showcase-credentials" className="scroll-mt-24 space-y-6">
        <div className="border-b border-border/70 pb-4 space-y-1">
          <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4" />
            <span>Academic Qualifications & Peer-Reviewed Literature</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Degrees, Certifications & IEEE Publications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Education Card */}
          <div className="rounded-3xl border-2 border-blue-500/25 dark:border-border/80 bg-white/95 dark:bg-card p-6 space-y-4 shadow-md shadow-blue-500/5">
            <h3 className="text-base font-bold text-slate-900 dark:text-foreground flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-blue-500" />
              <span>University Education</span>
            </h3>
            {education.map((edu, idx) => (
              <div
                key={idx}
                onClick={() =>
                  modalContext.openCredentialModal({ type: "education", data: edu })
                }
                className="rounded-2xl border border-slate-200/90 dark:border-border/70 bg-slate-50/80 dark:bg-muted/20 p-4 space-y-2 cursor-pointer hover:border-blue-500/50 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <span className="text-sm font-bold text-slate-900 dark:text-foreground">{edu.degree}</span>
                  <Badge variant="accent" className="font-mono text-[10px] bg-blue-500/15 text-blue-700 dark:text-blue-300 font-bold">
                    {edu.period}
                  </Badge>
                </div>
                <p className="text-xs text-slate-600 dark:text-muted-foreground font-medium">{edu.institution}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    CGPA: {edu.score}
                  </span>
                  <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-bold flex items-center gap-0.5">
                    <span>Inspect</span>
                    <Maximize2 className="h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* IEEE Research Publication Card */}
          <div className="rounded-3xl border-2 border-purple-500/30 dark:border-purple-500/40 bg-white/95 dark:bg-card p-6 space-y-4 shadow-md shadow-purple-500/10">
            <h3 className="text-base font-bold text-slate-900 dark:text-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-purple-500" />
              <span>Peer-Reviewed Publication</span>
            </h3>
            {publications.map((pub, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-purple-500/30 bg-purple-50/60 dark:bg-purple-500/5 p-4 space-y-3"
              >
                <Badge variant="accent" className="font-mono text-[10px] bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/40 font-bold">
                  IEEE Conference Research
                </Badge>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground leading-snug">
                  {pub.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-muted-foreground font-medium">{pub.conference}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[10px] text-slate-600 dark:text-muted-foreground font-medium">
                    Doc ID: {pub.documentId}
                  </span>
                  {pub.url && (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white px-2.5 py-1 text-[11px] font-bold transition-colors shadow-xs"
                    >
                      <span>IEEE Xplore</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Card */}
          <div className="rounded-3xl border-2 border-amber-500/25 dark:border-border/80 bg-white/95 dark:bg-card p-6 space-y-4 shadow-md shadow-amber-500/5">
            <h3 className="text-base font-bold text-slate-900 dark:text-foreground flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <span>Professional Credentials</span>
            </h3>
            <div className="space-y-3">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  onClick={() =>
                    modalContext.openCredentialModal({ type: "certification", data: cert })
                  }
                  className="rounded-2xl border border-slate-200/90 dark:border-border/70 bg-slate-50/80 dark:bg-muted/20 p-3.5 space-y-1.5 cursor-pointer hover:border-amber-500/50 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-900 dark:text-foreground">{cert.title}</span>
                    {cert.verified && (
                      <Badge variant="accent" className="font-mono text-[9px] bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/40 font-bold">
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-muted-foreground font-medium">{cert.issuer}</p>
                  <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-bold block pt-0.5">
                    {cert.credentialLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. DIRECT CONTACT & HIRE ME GATEWAY (#showcase-contact)
         ===================================================================== */}
      <section
        id="showcase-contact"
        className="scroll-mt-24 rounded-3xl border border-slate-200/90 dark:border-border/80 bg-white/95 dark:bg-card/90 backdrop-blur-xl p-6 sm:p-10 space-y-8 shadow-xl shadow-blue-500/5 dark:shadow-none"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/70 pb-6">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1.5">
              <Mail className="h-4 w-4" />
              <span>Direct Hiring & Professional Consultation Gateway</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-foreground">
              Let&apos;s Build Together
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-muted-foreground max-w-2xl font-medium">
              Open for full-stack engineering roles, technical architecture contracts, healthcare platforms, and IoT deliveries.
            </p>
          </div>

          <a
            href="/documents/Logesh_T_Resume.pdf"
            download="Logesh_T_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-blue-500/30 transition-all hover:scale-102 shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
          <a
            href="/documents/Logesh_T_CV.pdf"
            download="Logesh_T_CV.pdf"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-blue-500/30 transition-all hover:scale-102 shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Email Box */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-border/80 bg-slate-50/80 dark:bg-muted/20 p-5 space-y-2 flex flex-col justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-500/15 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase font-bold text-slate-500 dark:text-muted-foreground block">Email Address</span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground truncate block">
                  {profile.contactInfo.email}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("email", profile.contactInfo.email)}
              className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card py-2 text-xs font-mono font-bold text-slate-800 dark:text-foreground hover:bg-slate-100 dark:hover:bg-muted transition-colors shadow-xs"
            >
              {copiedField === "email" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedField === "email" ? "Copied to Clipboard!" : "Copy Email"}</span>
            </button>
          </div>

          {/* Phone Box */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-border/80 bg-slate-50/80 dark:bg-muted/20 p-5 space-y-2 flex flex-col justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase font-bold text-slate-500 dark:text-muted-foreground block">Direct Phone</span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground truncate block">
                  {profile.contactInfo.phone}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("phone", profile.contactInfo.phone)}
              className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card py-2 text-xs font-mono font-bold text-slate-800 dark:text-foreground hover:bg-slate-100 dark:hover:bg-muted transition-colors shadow-xs"
            >
              {copiedField === "phone" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedField === "phone" ? "Copied!" : "Copy Phone"}</span>
            </button>
          </div>

          {/* Approved Public Profiles Box */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-border/80 bg-slate-50/80 dark:bg-muted/20 p-5 space-y-3 flex flex-col justify-between shadow-xs">
            <span className="font-mono text-[10px] uppercase font-bold text-slate-500 dark:text-muted-foreground block">
              Verified Public Links
            </span>
            <div className="flex flex-wrap gap-2">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card py-2 px-3 text-xs font-bold text-slate-800 dark:text-foreground hover:border-blue-500/50 hover:text-blue-600 transition-colors shadow-xs"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3 text-slate-500" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-muted-foreground font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Grounded & Privacy Compliant</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
