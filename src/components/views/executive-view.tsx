"use client";

import { TypewriterText } from "@/components/ui/typewriter-text";
import React, { useState, useMemo } from "react";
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
  Mail,
  Phone,
  ArrowUpRight,
  ChevronRight,
  Building2,
  Maximize2,
  Calendar,
  CheckCircle2,
  Filter,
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
  ProjectCategory,
} from "@/types/portfolio";

interface ExecutiveViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

const EXEC_DOMAINS: ("All" | ProjectCategory)[] = [
  "All",
  "Enterprise & Asset Management",
  "Healthcare",
  "Low-Code & Enterprise Pricing",
  "Mobile & Warehouse IoT",
  "Digital Identity & Security",
  "EdTech & Cloud",
  "Freelance",
];

export function ExecutiveView({
  profile,
  experiences,
  allProjects,
  skills,
  education,
  certifications,
  publications,
}: ExecutiveViewProps) {
  const modalContext = usePortfolioModal();
  const [activeDomainFilter, setActiveDomainFilter] = useState<"All" | ProjectCategory>("All");
  const [searchFilter, setSearchFilter] = useState("");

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

  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      if (activeDomainFilter !== "All" && p.domain !== activeDomainFilter) {
        return false;
      }
      if (searchFilter.trim()) {
        const q = searchFilter.toLowerCase();
        const hay = [p.title, p.subtitle, p.employer, p.domain, p.summary, ...p.stack].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allProjects, activeDomainFilter, searchFilter]);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* =========================================================================
            LEFT COLUMN: STICKY EXECUTIVE DOSSIER SIDEBAR (4 cols)
            Anchors the executive overview, contact channels, and domain navigator.
           ========================================================================= */}
        <aside id="sec-overview" className="lg:col-span-4 lg:sticky lg:top-20 space-y-6 scroll-mt-24">
          <div className="rounded-3xl border border-border/80 bg-card/95 backdrop-blur-md p-6 space-y-6 shadow-sm">
            {/* Sidebar Identity Header */}
            <div className="flex items-center justify-between border-b border-border/70 pb-3">
              <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <span>❖ Executive Dossier</span>
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                Verified Facts
              </span>
            </div>

            {/* Author Portrait + Live Identity */}
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl border-2 border-border/80 bg-muted shrink-0 shadow-md">
                <img
                  src="/images/logesh.jpg"
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-1 right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-background" />
                </span>
              </div>

              <div className="space-y-1 min-w-0">
                <h1 className="text-xl font-extrabold text-foreground tracking-tight truncate">
                  {profile.name}
                </h1>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 min-h-[1rem] break-words">
                  <TypewriterText cursorClassName="w-[2px] bg-blue-500" />
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {profile.currentEmployer}
                </p>
              </div>
            </div>

            {/* Executive Bio */}
            <p className="text-xs text-foreground/90 leading-relaxed">
              {profile.summary}
            </p>

            {/* Executive Gamified Competency Meter */}
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                  <span>Level 2 Competency</span>
                </span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  350 XP (Verified)
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 w-[85%]" />
              </div>
              <span className="text-[10px] text-muted-foreground block font-mono">
                ✦ 13 Enterprise Deliveries • 100% Audit Verified
              </span>
            </div>

            {/* Core Snapshot Metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                <span className="text-[10px] text-muted-foreground block">Project Scope</span>
                <span className="font-extrabold text-foreground text-sm">13 Case Studies</span>
              </div>
              <div className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                <span className="text-[10px] text-muted-foreground block">Career Track</span>
                <span className="font-extrabold text-foreground text-sm">4+ Years</span>
              </div>
              <div className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                <span className="text-[10px] text-muted-foreground block">Academic Rank</span>
                <span className="font-extrabold text-foreground text-sm">9.25 CGPA</span>
              </div>
              <div className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                <span className="text-[10px] text-muted-foreground block">Publications</span>
                <span className="font-extrabold text-foreground text-sm">2 IEEE Papers</span>
              </div>
            </div>

            {/* Interactive Domain Filter Navigator */}
            <div className="space-y-2 border-y border-border/70 py-4">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Filter className="h-3 w-3 text-blue-500" />
                  <span>Domain Dossier Filter</span>
                </span>
                {activeDomainFilter !== "All" && (
                  <button
                    type="button"
                    onClick={() => setActiveDomainFilter("All")}
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EXEC_DOMAINS.map((dom) => {
                  const isActive = activeDomainFilter === dom;
                  return (
                    <button
                      key={dom}
                      type="button"
                      onClick={() => setActiveDomainFilter(dom)}
                      className={`text-left px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                        isActive
                          ? "bg-blue-600 text-white font-semibold shadow-xs"
                          : "border border-border/70 bg-card text-muted-foreground hover:text-foreground hover:bg-muted/70"
                      }`}
                    >
                      {dom === "All" ? "All 13 Projects" : dom}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Section Jump Anchors */}
            <nav aria-label="Executive Sections" className="space-y-1">
              {[
                { label: "Executive Project Dossiers", href: "#sec-projects" },
                { label: "Career Progression Ledger", href: "#sec-experience" },
                { label: "Architecture & Capabilities", href: "#sec-skills" },
                { label: "Academic & IEEE Research", href: "#sec-credentials" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                </a>
              ))}
            </nav>

            {/* Direct Contact Channels */}
            <div className="space-y-2 text-xs border-t border-border/70 pt-4">
              <a
                href={`mailto:${profile.contactInfo.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span className="truncate">{profile.contactInfo.email}</span>
              </a>
              <a
                href={`tel:${profile.contactInfo.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span>{profile.contactInfo.phone}</span>
              </a>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span>{profile.contactInfo.address}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={triggerAssistant}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
              >
                <Bot className="h-3.5 w-3.5" />
                <span>Consult AI Portfolio Assistant</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenBio}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <User className="h-3.5 w-3.5 text-purple-500" />
                  <span>Bio Dossier</span>
                </button>
                <a
                  href="/documents/Logesh_T_Resume.pdf"
                  download="Logesh_T_Resume.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
                <a
                  href="/documents/Logesh_T_CV.pdf"
                  download="Logesh_T_CV.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>CV</span>
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* =========================================================================
            RIGHT COLUMN: EXECUTIVE PROJECT DOSSIERS & ENTERPRISE LEDGER (8 cols)
            High-density master-detail rows, distinct from Bento & Cyber layouts.
           ========================================================================= */}
        <main className="lg:col-span-8 space-y-12">
          {/* SECTION 1: EXECUTIVE PROJECT DOSSIER ROWS */}
          <section id="sec-projects" className="scroll-mt-24 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/80 pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                  Executive Project Dossiers
                </h2>
                <p className="text-xs text-muted-foreground">
                  Showing {filteredProjects.length} of {allProjects.length} enterprise deliverables. Click any row for popup dossier.
                </p>
              </div>
              <span className="text-xs font-mono text-blue-500">
                ✦ Click row for instant popup details
              </span>
            </div>

            {/* High-Density Executive Master Rows */}
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <article
                  key={project.slug}
                  onClick={() => handleOpenProject(project)}
                  className="group rounded-2xl border border-border/80 bg-card p-5 sm:p-6 transition-all duration-200 hover:border-blue-500/50 hover:shadow-lg cursor-pointer space-y-4"
                >
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="accent" className="font-mono text-xs">
                        {project.domain}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.period}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <Building2 className="h-3.5 w-3.5 text-blue-500" />
                      <span>{project.employer}</span>
                    </span>
                  </div>

                  {/* Title & Core Business Summary */}
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-blue-500 transition-colors" />
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {project.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed pt-1">
                      {project.summary}
                    </p>
                  </div>

                  {/* Architecture & Business Scope Highlight */}
                  <div className="rounded-xl border border-border/70 bg-muted/20 p-3 space-y-1 text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                      <Layers className="h-3 w-3 text-blue-500" />
                      <span>Engineering Contribution</span>
                    </span>
                    <p className="text-foreground/90 leading-relaxed line-clamp-2">
                      {project.contributions[0]}
                    </p>
                  </div>

                  {/* Technology Pills & Action Trigger */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/60">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <TechPill key={tech} name={tech} variant="compact" />
                      ))}
                      {project.stack.length > 5 && (
                        <span className="inline-flex items-center rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                          +{project.stack.length - 5} more
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenProject(project);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <span>Open Dossier Popup</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 2: CAREER PROGRESSION EXECUTIVE LEDGER */}
          <section id="sec-experience" className="scroll-mt-24 space-y-4">
            <div className="border-b border-border/80 pb-3">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                Career Trajectory & Delivery Record
              </h2>
              <p className="text-xs text-muted-foreground">
                Full-time employment roles and independent engineering assignments.
              </p>
            </div>

            <div className="space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  onClick={() => handleOpenExp(exp)}
                  className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 cursor-pointer hover:border-blue-500/50 hover:shadow-md transition-all group space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {exp.company}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {exp.role} • {exp.location}
                      </p>
                    </div>
                    <Badge variant="outline" className="font-mono text-xs">
                      {exp.period}
                    </Badge>
                  </div>

                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Corporate Overview & Official Website */}
                  {exp.companyDescription && (
                    <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-3.5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 tracking-wider flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          <span>About {exp.company}</span>
                        </span>
                        {exp.companyUrl && (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            <span>Visit Official Site</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {exp.companyDescription}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2 pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                      Associated Project Deliverables:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {exp.projects.map((p) => (
                        <span
                          key={p.projectSlug}
                          className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-muted/30 px-2.5 py-1 text-xs font-mono text-foreground"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                          <span>{p.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: ARCHITECTURE & SKILL GOVERNANCE */}
          <section id="sec-skills" className="scroll-mt-24 space-y-4">
            <div className="border-b border-border/80 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                  Technical Stack & Architectural Capabilities
                </h2>
                <p className="text-xs text-muted-foreground">
                  Production-validated expertise across frontend, backend, mobile IoT, and database systems.
                </p>
              </div>
              <Link
                href="/projects"
                className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
              >
                Inspect by Project Stack &rarr;
              </Link>
            </div>

            <InteractiveTechDeck skills={skills} allProjects={allProjects} />
          </section>

          {/* SECTION 4: ACADEMIC CREDENTIALS & RESEARCH */}
          <section id="sec-credentials" className="scroll-mt-24 space-y-4">
            <div className="border-b border-border/80 pb-3">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                Academic Record & IEEE Research Publications
              </h2>
              <p className="text-xs text-muted-foreground">
                Formal qualifications, university honors, and peer-reviewed research papers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Education */}
              {education.map((edu) => (
                <div
                  key={edu.id}
                  onClick={() => handleOpenEdu(edu)}
                  className="rounded-2xl border border-border/80 bg-card p-5 space-y-2 cursor-pointer hover:border-blue-500/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-blue-500 font-semibold flex items-center gap-1">
                      <Award className="h-3.5 w-3.5" />
                      <span>Bachelor of Engineering</span>
                    </span>
                    <Badge variant="accent" className="font-mono text-xs">
                      {edu.score}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {edu.institution} • {edu.period}
                  </p>
                  <p className="text-xs text-foreground/80 pt-1">
                    {edu.highlights[0]}
                  </p>
                </div>
              ))}

              {/* Publications */}
              {publications.map((pub) => (
                <div
                  key={pub.id}
                  onClick={() => handleOpenPub(pub)}
                  className="rounded-2xl border border-border/80 bg-card p-5 space-y-2 cursor-pointer hover:border-blue-500/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="accent" className="font-mono text-[10px]">
                      {pub.label} • Doc #{pub.documentId}
                    </Badge>
                    <span className="text-[10px] font-mono text-blue-500 group-hover:underline">
                      View Details &rarr;
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-foreground leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    &quot;{pub.title}&quot;
                  </h3>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                    {pub.conference}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
