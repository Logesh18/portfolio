"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Gamepad2,
  Trophy,
  Zap,
  Shield,
  Swords,
  Sparkles,
  Compass,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
  ChevronRight,
  Flame,
  Award,
  BookOpen,
  MapPin,
  Building2,
  Calendar,
  Layers,
  Cpu,
  Bot,
  Volume2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { TemplateSwitcher } from "@/components/layout/template-switcher";
import type {
  ProfileData,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface GamifiedViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

const REALMS = [
  { id: "all", label: "All Worlds (13)", icon: "🌌" },
  { id: "iot", label: "Enterprise IoT Realm", icon: "🛰️", filter: (p: ProjectItem) => ["tracassets", "stock-take", "iskreen", "bd-plumbers"].includes(p.slug) },
  { id: "health", label: "Healthcare Sanctuary", icon: "🏥", filter: (p: ProjectItem) => p.slug === "ursamin" },
  { id: "lowcode", label: "Low-Code Alchemy", icon: "⚙️", filter: (p: ProjectItem) => ["lcp", "pricing-calculator"].includes(p.slug) },
  { id: "edtech", label: "EdTech Colosseum", icon: "⚔️", filter: (p: ProjectItem) => ["neo-platform", "neo-exam-shield", "neo-defenders"].includes(p.slug) },
  { id: "web", label: "Citadel Web Portals", icon: "🏰", filter: (p: ProjectItem) => ["london-tamil-sangam", "kec-alumni", "tn-school-mobile-app"].includes(p.slug) },
];

export function GamifiedView({
  profile,
  experiences,
  allProjects,
  featuredProjects,
  skills,
  education,
  certifications,
  publications,
}: GamifiedViewProps) {
  const modalContext = usePortfolioModal();
  const [activeRealm, setActiveRealm] = useState("all");
  const [claimedQuests, setClaimedQuests] = useState<Record<string, boolean>>({});
  const [scoreToast, setScoreToast] = useState<{ text: string; xp: number } | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeRealm === "all") return allProjects;
    const targetRealm = REALMS.find((r) => r.id === activeRealm);
    if (!targetRealm?.filter) return allProjects;
    return allProjects.filter(targetRealm.filter);
  }, [activeRealm, allProjects]);

  const handleOpenProject = (p: ProjectItem) => {
    modalContext.openProjectModal(p);
  };

  const handleOpenExp = (exp: ExperienceItem) => {
    modalContext.openExperienceModal(exp);
  };

  const handleClaimXp = (slug: string, xp: number) => {
    if (claimedQuests[slug]) return;
    setClaimedQuests((prev) => ({ ...prev, [slug]: true }));
    setScoreToast({ text: `Quest Intel Claimed!`, xp });
    setTimeout(() => setScoreToast(null), 3000);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-12 font-sans select-none">
      {/* Floating Score Toast */}
      {scoreToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2 rounded-2xl border border-amber-500/50 bg-amber-950/95 text-amber-200 px-4 py-2.5 font-mono text-xs shadow-2xl animate-in slide-in-from-top-3 duration-200">
          <Sparkles className="h-4 w-4 text-amber-400 shrink-0 animate-spin" />
          <span className="font-bold">{scoreToast.text}</span>
          <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300 font-extrabold">
            +{scoreToast.xp} XP
          </span>
        </div>
      )}

      {/* =========================================================================
          HERO RPG CHARACTER HUD & STATUS BAR
         ========================================================================= */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-500/40 bg-gradient-to-b from-card via-card/90 to-background p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-purple-500/20 text-purple-600 dark:text-purple-400 p-2 border border-purple-500/40">
              <Gamepad2 className="h-5 w-5 animate-pulse" />
            </span>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
                Portfolio Mode: Arcade Quest
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
                <span>{profile.name}</span>
                <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
                  [LEVEL 2: SOFTWARE ENGINEER]
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TemplateSwitcher variant="pill" />
          </div>
        </div>

        {/* Character Sheet Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Avatar Portrait with Level Badge */}
          <div className="lg:col-span-3 flex flex-col items-center sm:items-start gap-3">
            <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-3xl border-2 border-blue-500/50 bg-muted overflow-hidden shadow-xl group">
              <img
                src="/images/logesh.jpg"
                alt={profile.name}
                className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-2 left-2 right-2 rounded-xl bg-background/90 backdrop-blur-md py-1 px-2 text-center text-[10px] font-mono font-bold text-emerald-500 border border-emerald-500/30">
                ACTIVE HERO
              </div>
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-xs font-mono text-muted-foreground">Main Guild:</p>
              <p className="text-xs font-bold text-foreground">
                {profile.currentEmployer}
              </p>
            </div>
          </div>

          {/* Player Stats & Health/Mana Bars */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-red-500 font-bold flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5" /> HP (Full-Stack Stamina)
                </span>
                <span className="text-foreground font-bold">100 / 100</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-border overflow-hidden p-0.5">
                <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-400 w-full" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-blue-500 font-bold flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5" /> MP (Engineering Velocity)
                </span>
                <span className="text-foreground font-bold">98 / 100</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-border overflow-hidden p-0.5">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[98%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-500 font-bold flex items-center gap-1">
                  <Trophy className="h-3.5 w-3.5" /> XP (Experience to Level 3)
                </span>
                <span className="text-foreground font-bold">2,450 / 3,000 XP (82%)</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-border overflow-hidden p-0.5">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-emerald-400 w-[82%]" />
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed pt-1">
              {profile.summary}
            </p>
          </div>

          {/* Quick Stat Attribute Badges */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 font-mono">
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-3 space-y-1 text-center">
              <span className="text-[10px] text-muted-foreground uppercase">Quests Cleared</span>
              <p className="text-2xl font-black text-blue-500">{allProjects.length}</p>
              <span className="text-[10px] text-emerald-500">100% Production</span>
            </div>

            <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-3 space-y-1 text-center">
              <span className="text-[10px] text-muted-foreground uppercase">Guild Service</span>
              <p className="text-2xl font-black text-purple-500">4+ Yrs</p>
              <span className="text-[10px] text-muted-foreground">Engineering L2</span>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3 space-y-1 text-center">
              <span className="text-[10px] text-muted-foreground uppercase">Academic Crest</span>
              <p className="text-2xl font-black text-amber-500">9.25</p>
              <span className="text-[10px] text-muted-foreground">B.E. CSE Gold</span>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-3 space-y-1 text-center">
              <span className="text-[10px] text-muted-foreground uppercase">IEEE Scrolls</span>
              <p className="text-2xl font-black text-emerald-500">2</p>
              <span className="text-[10px] text-emerald-500">Peer-Reviewed</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE QUEST REALM SELECTOR (WORLD RADAR)
         ========================================================================= */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
              <Compass className="h-6 w-6 text-blue-500" />
              <span>World Radar: Active Quest Inventory</span>
            </h2>
            <p className="text-xs text-muted-foreground font-mono">
              Filter by realm to explore production architecture missions and claim XP.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {REALMS.map((realm) => (
              <button
                key={realm.id}
                type="button"
                onClick={() => setActiveRealm(realm.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-mono font-bold transition-all ${
                  activeRealm === realm.id
                    ? "bg-blue-600 text-white shadow-md scale-105"
                    : "border border-border/80 bg-card text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <span>{realm.icon}</span>
                <span>{realm.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quest Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((proj, idx) => {
            const isBoss = ["tracassets", "ursamin", "stock-take", "neo-platform"].includes(proj.slug);
            const xpReward = isBoss ? 200 : 100;
            const isClaimed = claimedQuests[proj.slug];

            return (
              <div
                key={proj.slug}
                className={`quest-card group relative rounded-3xl border p-5 sm:p-6 space-y-4 transition-all duration-300 flex flex-col justify-between ${
                  isBoss
                    ? "border-amber-500/40 bg-gradient-to-b from-amber-500/5 via-card/85 to-card/90 hover:border-amber-500 hover:shadow-xl dark:hover:shadow-amber-500/5"
                    : "border-border/80 bg-card/85 backdrop-blur-md hover:border-blue-500/50 hover:shadow-lg"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                        isBoss
                          ? "border-amber-500/50 bg-amber-500/20 text-amber-500 animate-pulse"
                          : "border-blue-500/40 bg-blue-500/10 text-blue-500"
                      }`}
                    >
                      {isBoss ? "👑 S-Rank Boss Quest" : "⚔️ A-Rank Mission"}
                    </span>
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      +{xpReward} XP
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-blue-500 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                      {proj.employer} • {proj.period}
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {proj.summary}
                  </p>

                  {/* Loot / Tech Stack Relics */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.stack.slice(0, 4).map((tech) => (
                      <TechPill key={tech} name={tech} variant="compact" />
                    ))}
                    {proj.stack.length > 4 && (
                      <span className="font-mono text-[10px] text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">
                        +{proj.stack.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Quest Action Footers */}
                <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenProject(proj)}
                    className="inline-flex items-center gap-1 rounded-xl bg-blue-600/10 border border-blue-500/30 px-3 py-1.5 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-all"
                  >
                    <span>Intel Popup</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleClaimXp(proj.slug, xpReward)}
                      disabled={isClaimed}
                      className={`rounded-xl px-2.5 py-1.5 text-xs font-mono transition-all ${
                        isClaimed
                          ? "bg-emerald-500/20 text-emerald-500 font-bold border border-emerald-500/40 cursor-default"
                          : "border border-border/80 bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      {isClaimed ? "✓ Cleared" : "Claim XP"}
                    </button>

                    <Link
                      href={`/projects/${proj.slug}`}
                      className="rounded-xl border border-border/80 bg-background p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="Inspect full case study page"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          GUILD PROGRESSION TIMELINE (CAREER ADVENTURE)
         ========================================================================= */}
      <section className="space-y-6">
        <div className="border-b border-border/80 pb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
              <Shield className="h-6 w-6 text-purple-500" />
              <span>Guild Progression & Career Journey</span>
            </h2>
            <p className="text-xs text-muted-foreground font-mono">
              Chronological guild history, unlocked ranks, and verified organizational profiles.
            </p>
          </div>

          <Link
            href="/experience"
            className="text-xs font-mono text-blue-500 hover:underline flex items-center gap-1"
          >
            <span>Full Guild Record</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              onClick={() => handleOpenExp(exp)}
              className="group rounded-3xl border border-border/80 bg-card p-6 space-y-4 hover:border-purple-500/50 hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase font-bold text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/30">
                    {idx === 0 ? "Current Main Guild" : `Guild Station #${experiences.length - idx}`}
                  </span>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-purple-400 transition-colors">
                    {exp.company}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-blue-500">
                    {exp.role} • {exp.period}
                  </p>
                </div>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {exp.location}
                </Badge>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {exp.summary}
              </p>

              {/* Company Profile Box */}
              {exp.companyDescription && (
                <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1">
                      <Building2 className="h-3 w-3" />
                      <span>About Guild: {exp.company}</span>
                    </span>
                    {exp.companyUrl && (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-0.5"
                      >
                        <span>Official Portal</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {exp.companyDescription}
                  </p>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-1.5">
                {exp.projects.map((p) => (
                  <span
                    key={p.projectSlug}
                    className="font-mono text-[10px] bg-muted/50 border border-border/70 rounded-lg px-2 py-1 text-foreground flex items-center gap-1"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    <span>{p.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          WEAPON ARSENAL & SKILL TREE (TECHNOLOGY INVENTORY)
         ========================================================================= */}
      <section className="space-y-6">
        <div className="border-b border-border/80 pb-4">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
            <Swords className="h-6 w-6 text-emerald-500" />
            <span>Mastered Tech Arsenal & Skill Tree</span>
          </h2>
          <p className="text-xs text-muted-foreground font-mono">
            Weaponized programming languages, full-stack frameworks, IoT protocols, and AI tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((grp) => (
            <div
              key={grp.id}
              className="rounded-2xl border border-border/80 bg-card p-4 space-y-3 hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-2">
                <span className="font-mono text-xs font-bold text-foreground">
                  {grp.category}
                </span>
                <span className="font-mono text-[10px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                  {grp.skills.length} Relics
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {grp.skills.map((s) => (
                  <TechPill key={s} name={s} variant="compact" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          LEGENDARY SCROLLS & ACADEMIC ARTIFACTS
         ========================================================================= */}
      <section className="space-y-6">
        <div className="border-b border-border/80 pb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
              <Award className="h-6 w-6 text-amber-500" />
              <span>Legendary Scrolls & Academic Relics</span>
            </h2>
            <p className="text-xs text-muted-foreground font-mono">
              Peer-reviewed IEEE publications and university academic honors.
            </p>
          </div>

          <Link
            href="/about"
            className="text-xs font-mono text-blue-500 hover:underline flex items-center gap-1"
          >
            <span>View Full Dossier</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {publications.map((pub, idx) => (
            <div
              key={pub.id}
              className="rounded-3xl border-2 border-amber-500/30 bg-white/95 dark:bg-card p-5 space-y-3 flex flex-col justify-between shadow-md shadow-amber-500/10"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-amber-700 dark:text-amber-400 font-bold bg-amber-500/10 dark:bg-amber-500/20 px-2.5 py-1 rounded-lg">
                  <span>📜 IEEE Scroll #{idx + 1}</span>
                  <span>Doc #{pub.documentId}</span>
                </div>
                <h4 className="text-sm font-black text-slate-900 dark:text-foreground leading-snug">
                  &ldquo;{pub.title}&rdquo;
                </h4>
                <p className="text-xs text-slate-600 dark:text-muted-foreground font-mono font-medium">
                  {pub.conference}
                </p>
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                  {pub.teamSummary}
                </p>
              </div>

              {pub.url && (
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono font-bold text-amber-700 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-300 hover:underline pt-2 border-t border-amber-500/20"
                >
                  <span>IEEE Xplore Intel</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}

          {/* Academic Gold Crest */}
          <div className="rounded-3xl border-2 border-blue-500/30 bg-white/95 dark:bg-card p-5 space-y-3 flex flex-col justify-between shadow-md shadow-blue-500/10">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-blue-700 dark:text-blue-400 font-bold bg-blue-500/10 px-2.5 py-1 rounded-lg">
                <span>🎓 Academic Crest</span>
                <span>CGPA 9.25 / 10</span>
              </div>
              <h4 className="text-sm font-black text-slate-900 dark:text-foreground">
                Bachelor of Engineering (B.E.) — Computer Science
              </h4>
              <p className="text-xs text-slate-600 dark:text-muted-foreground font-mono font-medium">
                Kongu Engineering College • 2018 – 2022
              </p>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                Graduated with First Class with Distinction, specializing in convolutional neural networks, data structures, and distributed systems.
              </p>
            </div>
            <span className="font-mono text-xs text-blue-700 dark:text-blue-400 font-bold pt-2 border-t border-blue-500/20">
              Gold Standard Honors
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
