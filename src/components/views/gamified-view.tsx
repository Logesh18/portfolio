"use client";

import { TypewriterText } from "@/components/ui/typewriter-text";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Backpack,
  Bot,
  Crown,
  FastForward,
  Gamepad2,
  Gift,
  Linkedin,
  Lock,
  Mail,
  Play,
  RotateCcw,
  ScrollText,
  Sparkles,
  Star,
  Swords,
  Trophy,
  X,
} from "lucide-react";
import { usePortfolioModal } from "@/components/modals/modal-context";
import { cn } from "@/lib/utils/cn";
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

/* ---------------------------------------------------------------------------
   Game model
   ------------------------------------------------------------------------- */

type Loot =
  | { kind: "project"; id: string; title: string; subtitle: string; tags: string[]; project: ProjectItem }
  | { kind: "education"; id: string; title: string; subtitle: string; tags: string[]; data: EducationItem }
  | { kind: "certification"; id: string; title: string; subtitle: string; tags: string[]; data: CertificationItem }
  | { kind: "publication"; id: string; title: string; subtitle: string; tags: string[]; data: PublicationItem };

interface Level {
  id: string;
  world: string;
  emoji: string;
  title: string;
  subtitle: string;
  period: string;
  intro: string;
  theme: string; // gradient classes
  boss?: boolean;
  experience?: ExperienceItem;
  loot: Loot[];
}

const XP_CHEST = 100;
const XP_LEVEL = 250;
const XP_SKILL = 25;
const XP_PER_PLAYER_LEVEL = 500;
const STORAGE_KEY = "logesh-arcade-progress-v1";

type Stage = "title" | "map" | "level" | "finale";

interface Progress {
  opened: string[];
  cleared: string[];
  skills: string[];
  unlockedAll: boolean;
}

const EMPTY_PROGRESS: Progress = { opened: [], cleared: [], skills: [], unlockedAll: false };

function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const p = JSON.parse(raw) as Partial<Progress>;
    return {
      opened: Array.isArray(p.opened) ? p.opened : [],
      cleared: Array.isArray(p.cleared) ? p.cleared : [],
      skills: Array.isArray(p.skills) ? p.skills : [],
      unlockedAll: Boolean(p.unlockedAll),
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function saveProgress(p: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable: progress stays in memory */
  }
}

const LEVEL_THEMES = [
  "from-sky-500 to-indigo-600",
  "from-cyan-500 to-teal-600",
  "from-violet-500 to-fuchsia-600",
  "from-amber-500 to-rose-600",
  "from-lime-500 to-emerald-600",
];

/* ---------------------------------------------------------------------------
   Small visual pieces
   ------------------------------------------------------------------------- */

function Burst({ show }: { show: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        angle: (i / 22) * Math.PI * 2,
        dist: 70 + (i % 4) * 22,
        color: ["bg-amber-400", "bg-fuchsia-400", "bg-cyan-400", "bg-emerald-400", "bg-rose-400"][i % 5],
      })),
    []
  );
  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {pieces.map((p, i) => (
            <motion.span
              key={i}
              className={cn("absolute h-2 w-2 rounded-sm", p.color)}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
              animate={{ x: Math.cos(p.angle) * p.dist, y: Math.sin(p.angle) * p.dist, opacity: 0, scale: 0.4, rotate: 180 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

function Chest({ opening }: { opening: boolean }) {
  return (
    <div className="relative mx-auto h-24 w-28 [perspective:600px]">
      {/* lid */}
      <motion.div
        className="absolute left-0 right-0 top-0 h-9 origin-bottom rounded-t-2xl border-4 border-amber-900/70 bg-gradient-to-b from-amber-400 to-amber-600"
        animate={opening ? { rotateX: -115, y: -6 } : { rotateX: 0, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-amber-900/40" />
      </motion.div>
      {/* glow when opening */}
      <AnimatePresence>
        {opening && (
          <motion.div
            className="absolute left-1/2 top-6 h-16 w-24 -translate-x-1/2 rounded-full bg-amber-300/80 blur-xl"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.3 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
      {/* body */}
      <div className="absolute bottom-0 left-0 right-0 h-[62px] rounded-b-xl border-4 border-amber-900/70 bg-gradient-to-b from-amber-600 to-amber-800 shadow-lg">
        <span className="absolute inset-y-0 left-4 w-2 bg-amber-950/30" />
        <span className="absolute inset-y-0 right-4 w-2 bg-amber-950/30" />
        <span className="absolute left-1/2 top-1 h-6 w-5 -translate-x-1/2 rounded-md border-2 border-amber-950/60 bg-yellow-300" />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Main view
   ------------------------------------------------------------------------- */

export function GamifiedView({
  profile,
  experiences,
  allProjects,
  skills,
  education,
  certifications,
  publications,
}: GamifiedViewProps) {
  const modal = usePortfolioModal();
  const reduceMotion = useReducedMotion();

  const [stage, setStage] = useState<Stage>("title");
  const [activeLevelId, setActiveLevelId] = useState<string | null>(null);
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ title: string; xp?: number } | null>(null);
  const [levelClearFor, setLevelClearFor] = useState<string | null>(null);
  const [backpackOpen, setBackpackOpen] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  // Always-current progress for delayed callbacks (chest animation timers).
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    if (hydrated) saveProgress(progress);
  }, [progress, hydrated]);

  const showToast = useCallback((title: string, xp?: number) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ title, xp });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  /* ---------- build levels from content (chronological journey) ---------- */
  const levels: Level[] = useMemo(() => {
    const bySlug = Object.fromEntries(allProjects.map((p) => [p.slug, p]));
    const edu = education[0];

    const academy: Level = {
      id: "academy",
      world: "World 1",
      emoji: "🎓",
      title: "The Academy",
      subtitle: edu?.institution ?? "Education",
      period: edu?.period ?? "",
      intro: "Where the hero trained: a CSE degree, two IEEE papers and two certifications.",
      theme: LEVEL_THEMES[0],
      loot: [
        ...(edu
          ? [{ kind: "education" as const, id: `edu-${edu.id}`, title: "B.E. Computer Science", subtitle: `${edu.institution} · ${edu.score}`, tags: [edu.period], data: edu }]
          : []),
        ...publications.map((p) => ({
          kind: "publication" as const,
          id: `pub-${p.id}`,
          title: p.title,
          subtitle: `IEEE · ${p.conference.replace(/^2022\s*/, "").split("(")[1]?.replace(")", "") ?? "IEEE Xplore"}`,
          tags: ["IEEE", "CNN", "Research"],
          data: p,
        })),
        ...certifications.map((c) => ({
          kind: "certification" as const,
          id: `cert-${c.id}`,
          title: c.title,
          subtitle: c.issuer,
          tags: ["Certified"],
          data: c,
        })),
      ],
    };

    const jobs = experiences
      .filter((e) => e.type === "full-time")
      .slice()
      .reverse(); // oldest first

    const jobLevels: Level[] = jobs.map((exp, i) => ({
      id: exp.id,
      world: `World ${i + 2}`,
      emoji: i === jobs.length - 1 ? "🏰" : i === 0 ? "⚔️" : "🧭",
      title: exp.company.replace(/ Pvt\. Ltd\.?/, ""),
      subtitle: exp.role,
      period: exp.period,
      intro: exp.summary,
      theme: LEVEL_THEMES[(i + 1) % LEVEL_THEMES.length],
      boss: i === jobs.length - 1,
      experience: exp,
      loot: exp.projects
        .map((ep) => bySlug[ep.projectSlug])
        .filter(Boolean)
        .map((p) => ({ kind: "project" as const, id: p.slug, title: p.title, subtitle: p.subtitle, tags: p.stack.slice(0, 4), project: p })),
    }));

    const freelance = experiences.find((e) => e.type === "freelance");
    const bonus: Level[] = freelance
      ? [
          {
            id: freelance.id,
            world: "Bonus",
            emoji: "🌿",
            title: "Side Quests",
            subtitle: "Freelance · WordPress",
            period: freelance.period,
            intro: freelance.summary,
            theme: LEVEL_THEMES[4],
            experience: freelance,
            loot: freelance.projects
              .map((ep) => bySlug[ep.projectSlug])
              .filter(Boolean)
              .map((p) => ({ kind: "project" as const, id: p.slug, title: p.title, subtitle: p.subtitle, tags: p.stack.slice(0, 3), project: p })),
          },
        ]
      : [];

    return [academy, ...jobLevels, ...bonus];
  }, [allProjects, education, experiences, publications, certifications]);

  const totalChests = levels.reduce((n, l) => n + l.loot.length, 0);
  const openedSet = useMemo(() => new Set(progress.opened), [progress.opened]);
  const clearedSet = useMemo(() => new Set(progress.cleared), [progress.cleared]);

  const xp = progress.opened.length * XP_CHEST + progress.cleared.length * XP_LEVEL + progress.skills.length * XP_SKILL;
  const playerLevel = 1 + Math.floor(xp / XP_PER_PLAYER_LEVEL);
  // Overall progress: every chest, world and skill slot counts once (0–100%, never wraps).
  const questTotal = totalChests + levels.length + skills.length;
  const questDone = progress.opened.length + progress.cleared.length + progress.skills.length;
  const questPercent = questTotal ? Math.min(100, Math.round((questDone / questTotal) * 100)) : 0;

  const isUnlocked = (index: number) =>
    progress.unlockedAll || index === 0 || clearedSet.has(levels[index - 1]?.id ?? "");

  const activeLevel = levels.find((l) => l.id === activeLevelId) ?? null;
  const currentIndex = Math.max(0, levels.findIndex((l, i) => isUnlocked(i) && !clearedSet.has(l.id)));
  const allCleared = levels.every((l) => clearedSet.has(l.id));

  /* ---------- actions ---------- */
  const enterLevel = (lvl: Level, index: number) => {
    if (!isUnlocked(index)) {
      showToast("🔒 Clear the previous world first");
      return;
    }
    setActiveLevelId(lvl.id);
    setStage("level");
  };

  const markOpened = useCallback(
    (ids: string[], lvl: Level) => {
      const prev = progressRef.current;
      const opened = Array.from(new Set([...prev.opened, ...ids]));
      const newlyCleared = lvl.loot.every((l) => opened.includes(l.id)) && !prev.cleared.includes(lvl.id);
      const cleared = newlyCleared ? [...prev.cleared, lvl.id] : prev.cleared;
      const next = { ...prev, opened, cleared };
      progressRef.current = next;
      setProgress(next);
      if (newlyCleared) {
        setTimeout(() => setLevelClearFor(lvl.id), reduceMotion ? 0 : 450);
      }
      if (prev.opened.length === 0 && ids.length > 0) {
        showToast("🏅 Achievement: First loot!", XP_CHEST);
      } else if (ids.length === 1) {
        showToast("Treasure found", XP_CHEST);
      }
    },
    [reduceMotion, showToast]
  );

  const openChest = (loot: Loot, lvl: Level) => {
    if (openedSet.has(loot.id) || openingId) return;
    setOpeningId(loot.id);
    setTimeout(
      () => {
        markOpened([loot.id], lvl);
        setOpeningId(null);
      },
      reduceMotion ? 0 : 650
    );
  };

  const lootAll = (lvl: Level) => {
    const ids = lvl.loot.map((l) => l.id).filter((id) => !openedSet.has(id));
    if (ids.length) {
      markOpened(ids, lvl);
      showToast(`Looted ${ids.length} chests`, ids.length * XP_CHEST);
    }
  };

  const inspect = (loot: Loot) => {
    if (loot.kind === "project") modal.openProjectModal(loot.project);
    else modal.openCredentialModal({ type: loot.kind, data: loot.data } as Parameters<typeof modal.openCredentialModal>[0]);
  };

  const revealSkill = (id: string) => {
    if (progress.skills.includes(id)) return;
    const next = { ...progressRef.current, skills: [...progressRef.current.skills, id] };
    progressRef.current = next;
    setProgress(next);
    showToast("Skill equipped", XP_SKILL);
  };

  const quickPlay = () => {
    setProgress((p) => ({ ...p, unlockedAll: true }));
    setStage("map");
    showToast("⚡ Speed-run mode: every world unlocked");
  };

  const resetGame = () => {
    setProgress(EMPTY_PROGRESS);
    setActiveLevelId(null);
    setLevelClearFor(null);
    setStage("title");
  };

  const fade = reduceMotion
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: 24, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -16, scale: 0.98 }, transition: { duration: 0.35 } };

  const linkedIn = profile.socialLinks.find((s) => s.id === "linkedin");

  /* ---------------------------------------------------------------------- */
  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 select-none">
      {/* ===== HUD ===== */}
      {stage !== "title" && (
        <motion.div
          initial={reduceMotion ? false : { y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative sm:sticky sm:top-[72px] z-30 mb-6 sm:mb-8 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-y-3 rounded-2xl border border-amber-300/70 bg-white/90 px-3 py-2.5 sm:px-4 sm:py-3 font-mono text-xs text-slate-700 shadow-lg shadow-amber-500/10 backdrop-blur dark:border-amber-500/30 dark:bg-slate-950/90 dark:text-amber-100 dark:shadow-black/40"
        >
          {/* Player */}
          <div className="flex items-center gap-2.5">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border-2 border-amber-400 shadow">
              <Image src="/images/logesh-profile.jpg" alt="" fill sizes="40px" className="object-cover" />
            </div>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-slate-900 dark:text-white">{profile.name}</p>
              <p className="text-[11px] text-slate-500 dark:text-amber-200/70">
                <span className="rounded bg-amber-400 px-1.5 py-px font-extrabold text-amber-950">LV {playerLevel}</span>{" "}
                {xp.toLocaleString()} XP
              </p>
            </div>
          </div>

          {/* Overall quest progress */}
          <div className="min-w-[180px] flex-1">
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <span className="font-bold text-slate-800 dark:text-amber-200">Quest progress</span>
              <span className="font-bold text-amber-600 dark:text-amber-300">{questPercent}%</span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-amber-100 ring-1 ring-amber-200 dark:bg-amber-950/70 dark:ring-amber-900"
              role="progressbar"
              aria-label="Quest progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={questPercent}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 dark:from-amber-400 dark:via-yellow-300 dark:to-lime-300"
                initial={false}
                animate={{ width: `${questPercent}%` }}
                transition={{ type: "spring", stiffness: 140, damping: 20 }}
              />
            </div>
          </div>

          {/* Stats & actions */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200" title="Treasure chests opened">
              <Gift className="h-3.5 w-3.5" /> {progress.opened.length}/{totalChests}
            </span>
            <span className="flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200" title="Worlds cleared">
              <Crown className="h-3.5 w-3.5" /> {progress.cleared.length}/{levels.length}
            </span>
            <button type="button" onClick={() => setBackpackOpen(true)} className="flex items-center gap-1 rounded-lg bg-fuchsia-100 px-2 py-1 font-bold text-fuchsia-700 hover:bg-fuchsia-200 dark:bg-fuchsia-500/20 dark:text-fuchsia-200 dark:hover:bg-fuchsia-500/30">
              <Backpack className="h-3.5 w-3.5" /> Skills {progress.skills.length}/{skills.length}
            </button>
            {stage !== "map" && (
              <button type="button" onClick={() => setStage("map")} className="flex items-center gap-1 rounded-lg bg-sky-100 px-2 py-1 font-bold text-sky-700 hover:bg-sky-200 dark:bg-sky-500/20 dark:text-sky-200 dark:hover:bg-sky-500/30">
                <ArrowLeft className="h-3.5 w-3.5" /> Map
              </button>
            )}
            <button type="button" onClick={resetGame} aria-label="Restart game" title="Restart" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-amber-200/60 dark:hover:bg-white/10 dark:hover:text-amber-100">
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Stage screens swap instantly (enter animation only): a "wait" exit
          could stall on looping child animations and leave a blank screen. */}
      <>
        {/* ===== TITLE SCREEN ===== */}
        {stage === "title" && (
          <motion.section key="title" {...fade} className="relative mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center text-center">
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative mb-6 h-32 w-32 overflow-hidden rounded-3xl border-4 border-amber-400 shadow-[0_0_60px_rgba(251,191,36,0.45)]"
            >
              <Image src="/images/logesh-profile.jpg" alt={profile.name} fill sizes="128px" className="object-cover" priority />
            </motion.div>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-amber-600 dark:text-amber-300">Arcade Quest</p>
            <h1 className="mt-2 bg-gradient-to-r from-amber-500 via-rose-500 to-violet-500 bg-clip-text font-mono text-4xl font-black tracking-tight text-transparent sm:text-6xl">
              THE DEV&apos;S JOURNEY
            </h1>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
              Play through {profile.name}&apos;s career. Travel {levels.length} worlds, open {totalChests} treasure chests and
              discover every project, skill and credential along the way.
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 font-mono text-[11px]">
              <span className="rounded-md border border-border bg-card/80 px-2 py-1">CLASS: <TypewriterText className="font-bold text-amber-600 dark:text-amber-300" cursorClassName="w-[2px] bg-amber-500" /></span>
              <span className="rounded-md border border-border bg-card/80 px-2 py-1">EXP: {profile.experienceYears}</span>
              <span className="rounded-md border border-border bg-card/80 px-2 py-1">GUILD: {profile.currentEmployer.replace(/ Pvt\. Ltd\.?/, "")}</span>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <motion.button
                type="button"
                onClick={() => setStage("map")}
                whileHover={reduceMotion ? undefined : { scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-2xl border-b-4 border-amber-700 bg-gradient-to-b from-amber-400 to-amber-500 px-8 py-3 font-mono text-base font-black text-amber-950 shadow-xl"
              >
                <Play className="h-5 w-5 fill-current" />
                {progress.opened.length ? "CONTINUE" : "PRESS START"}
              </motion.button>
              <button
                type="button"
                onClick={quickPlay}
                className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card/80 px-5 py-3 font-mono text-sm font-bold text-foreground hover:bg-card"
              >
                <FastForward className="h-4 w-4" /> Speed-run (unlock all)
              </button>
            </div>
            <motion.p
              className="mt-6 font-mono text-[11px] text-muted-foreground"
              animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              ▶ about 2 minutes to complete · progress is saved
            </motion.p>
            <div className="mt-4 flex flex-wrap justify-center gap-3 font-mono text-xs">
              <a href="/documents/Logesh_T_Resume.pdf" download="Logesh_T_Resume.pdf" className="rounded-lg border border-border bg-card/80 px-3 py-1.5 font-bold text-foreground hover:border-amber-400">
                📜 Resume (PDF)
              </a>
              <a href="/documents/Logesh_T_CV.pdf" download="Logesh_T_CV.pdf" className="rounded-lg border border-border bg-card/80 px-3 py-1.5 font-bold text-foreground hover:border-amber-400">
                📜 CV (PDF)
              </a>
            </div>
          </motion.section>
        )}

        {/* ===== WORLD MAP ===== */}
        {stage === "map" && (
          <motion.section key="map" {...fade} className="space-y-6">
            <div className="text-center">
              <h2 className="font-mono text-2xl font-black text-foreground sm:text-3xl">🗺️ World Map</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {allCleared ? "Every world cleared. Claim your reward!" : "Pick an unlocked world. Clear it to unlock the next."}
              </p>
            </div>

            <div className="relative">
              {/* dashed trail */}
              <div className="pointer-events-none absolute left-8 top-0 bottom-0 z-0 w-1 border-l-4 border-dashed border-amber-400/60 lg:left-4 lg:right-4 lg:top-1/2 lg:bottom-auto lg:h-1 lg:w-auto lg:border-l-0 lg:border-t-4" />
              <ol className="relative z-10 grid gap-5 lg:grid-cols-5">
                {levels.map((lvl, i) => {
                  const unlocked = isUnlocked(i);
                  const cleared = clearedSet.has(lvl.id);
                  const openedHere = lvl.loot.filter((l) => openedSet.has(l.id)).length;
                  const isCurrent = i === currentIndex && !allCleared;
                  return (
                    <motion.li
                      key={lvl.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="relative h-full pl-16 lg:pl-0"
                    >
                      <motion.button
                        type="button"
                        onClick={() => enterLevel(lvl, i)}
                        whileHover={unlocked && !reduceMotion ? { y: -6 } : undefined}
                        whileTap={unlocked ? { scale: 0.97 } : undefined}
                        className={cn(
                          "relative flex h-full w-full flex-col overflow-hidden rounded-3xl border-2 p-4 text-left shadow-xl transition",
                          unlocked
                            ? cn("border-white/30 bg-gradient-to-br text-white", lvl.theme)
                            : "cursor-not-allowed border-border bg-card text-muted-foreground grayscale"
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <span className="text-3xl">{unlocked ? lvl.emoji : "🔒"}</span>
                          <span className="rounded-md bg-black/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                            {lvl.boss ? "Boss world" : lvl.world}
                          </span>
                        </div>
                        <h3 className="mt-3 font-mono text-lg font-black leading-tight">{lvl.title}</h3>
                        <p className="text-xs opacity-90">{lvl.subtitle}</p>
                        <p className="mt-1 font-mono text-[10px] opacity-75">{lvl.period}</p>
                        <div className="mt-auto flex items-center justify-between pt-3 font-mono text-[11px]">
                          <span className="flex items-center gap-1">
                            {unlocked ? <Gift className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                            {openedHere}/{lvl.loot.length}
                          </span>
                          {cleared && (
                            <span className="flex items-center gap-0.5 text-yellow-200">
                              {[0, 1, 2].map((s) => <Star key={s} className="h-3.5 w-3.5 fill-current" />)}
                            </span>
                          )}
                        </div>
                      </motion.button>

                      {/* player token */}
                      {isCurrent && (
                        <motion.div
                          className="absolute -top-3 left-3 z-10 h-11 w-11 overflow-hidden rounded-full border-4 border-amber-300 shadow-lg lg:left-1/2 lg:-top-6 lg:-translate-x-1/2"
                          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        >
                          <Image src="/images/logesh-profile.jpg" alt="You are here" fill sizes="44px" className="object-cover" />
                        </motion.div>
                      )}
                    </motion.li>
                  );
                })}
              </ol>
            </div>

            {allCleared && (
              <div className="text-center">
                <motion.button
                  type="button"
                  onClick={() => setStage("finale")}
                  animate={reduceMotion ? undefined : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="inline-flex items-center gap-2 rounded-2xl border-b-4 border-amber-700 bg-gradient-to-b from-amber-400 to-amber-500 px-8 py-3 font-mono font-black text-amber-950 shadow-xl"
                >
                  <Trophy className="h-5 w-5" /> CLAIM FINAL REWARD
                </motion.button>
              </div>
            )}
          </motion.section>
        )}

        {/* ===== LEVEL ===== */}
        {stage === "level" && activeLevel && (
          <motion.section key={`level-${activeLevel.id}`} {...fade} className="space-y-6">
            <div className={cn("relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-2xl sm:p-8", activeLevel.theme)}>
              <div className="absolute -right-6 -top-6 text-[120px] opacity-20">{activeLevel.emoji}</div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-80">
                {activeLevel.boss ? "⚔️ Boss world" : activeLevel.world} · {activeLevel.period}
              </p>
              <h2 className="mt-1 font-mono text-3xl font-black sm:text-4xl">{activeLevel.title}</h2>
              <p className="text-sm font-semibold opacity-90">{activeLevel.subtitle}</p>
              <p className="mt-3 max-w-2xl text-sm opacity-90">{activeLevel.intro}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg bg-black/25 px-3 py-1 font-mono text-xs">
                  🎁 {activeLevel.loot.filter((l) => openedSet.has(l.id)).length}/{activeLevel.loot.length} opened
                </span>
                {activeLevel.loot.some((l) => !openedSet.has(l.id)) && (
                  <button type="button" onClick={() => lootAll(activeLevel)} className="rounded-lg bg-white/20 px-3 py-1 font-mono text-xs font-bold hover:bg-white/30">
                    <Sparkles className="mr-1 inline h-3.5 w-3.5" /> Open all
                  </button>
                )}
                {activeLevel.experience && activeLevel.experience.type === "full-time" && (
                  <button type="button" onClick={() => modal.openExperienceModal(activeLevel.experience!)} className="rounded-lg bg-white/20 px-3 py-1 font-mono text-xs font-bold hover:bg-white/30">
                    <ScrollText className="mr-1 inline h-3.5 w-3.5" /> Role details
                  </button>
                )}
              </div>
            </div>

            <p className="text-center font-mono text-xs text-muted-foreground">Tap a chest to open it ✨</p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {activeLevel.loot.map((loot, i) => {
                const opened = openedSet.has(loot.id);
                const opening = openingId === loot.id;
                return (
                  <motion.div
                    key={loot.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: -2 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="relative min-h-[230px]"
                  >
                    <AnimatePresence mode="wait">
                      {!opened ? (
                        <motion.button
                          key="closed"
                          type="button"
                          onClick={() => openChest(loot, activeLevel)}
                          aria-label={`Open treasure chest ${i + 1}`}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={reduceMotion ? undefined : { rotate: [0, -3, 3, -2, 0], transition: { duration: 0.5 } }}
                          className="relative flex h-full min-h-[230px] w-full flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-amber-500/50 bg-card/80 p-5 shadow-lg backdrop-blur hover:border-amber-500"
                        >
                          <Chest opening={opening} />
                          <Burst show={opening} />
                          <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                            {opening ? "Opening…" : `Chest #${i + 1} · +${XP_CHEST} XP`}
                          </span>
                        </motion.button>
                      ) : (
                        <motion.div
                          key="open"
                          initial={reduceMotion ? false : { opacity: 0, rotateY: 90, scale: 0.9 }}
                          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                          transition={{ duration: 0.45, ease: "easeOut" }}
                          className="flex h-full min-h-[230px] flex-col rounded-3xl border-2 border-amber-400/60 bg-card p-5 shadow-xl"
                        >
                          <div className="flex items-center justify-between">
                            <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                              {loot.kind === "project" ? "Project unlocked" : loot.kind}
                            </span>
                            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">+{XP_CHEST} XP</span>
                          </div>
                          <h3 className="mt-3 text-lg font-bold leading-snug text-foreground">{loot.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{loot.subtitle}</p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {loot.tags.map((t) => (
                              <span key={t} className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground">{t}</span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => inspect(loot)}
                            className="mt-auto inline-flex items-center gap-1 self-start pt-4 font-mono text-xs font-bold text-violet-700 hover:underline dark:text-violet-300"
                          >
                            <ScrollText className="h-3.5 w-3.5" /> Read the full scroll <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* ===== FINALE ===== */}
        {stage === "finale" && (
          <motion.section key="finale" {...fade} className="relative mx-auto max-w-3xl text-center">
            <Burst show />
            <motion.div
              initial={reduceMotion ? false : { scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 12 }}
              className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 shadow-[0_0_80px_rgba(251,191,36,0.6)]"
            >
              <Trophy className="h-12 w-12 text-amber-950" />
            </motion.div>
            <h2 className="font-mono text-4xl font-black text-foreground">QUEST COMPLETE!</h2>
            <p className="mt-2 text-muted-foreground">
              You explored {levels.length} worlds and {totalChests} treasures and reached level {playerLevel} with {xp} XP.
            </p>
            <div className="mt-6 rounded-3xl border-2 border-amber-400/60 bg-card p-6 text-left shadow-xl">
              <p className="font-mono text-xs font-bold uppercase text-amber-600 dark:text-amber-300">Final reward: recruit this player</p>
              <h3 className="mt-2 text-2xl font-bold text-foreground">{profile.name}</h3>
              <p className="text-sm text-muted-foreground">{profile.role}</p>
              <p className="mt-3 text-sm text-foreground">{profile.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="/documents/Logesh_T_Resume.pdf" download="Logesh_T_Resume.pdf" className="inline-flex items-center gap-2 rounded-xl border border-amber-400 px-4 py-2 text-sm font-bold text-foreground hover:bg-amber-50 dark:hover:bg-amber-500/10">
                  <ScrollText className="h-4 w-4" /> Resume (PDF)
                </a>
                <a href="/documents/Logesh_T_CV.pdf" download="Logesh_T_CV.pdf" className="inline-flex items-center gap-2 rounded-xl border border-amber-400 px-4 py-2 text-sm font-bold text-foreground hover:bg-amber-50 dark:hover:bg-amber-500/10">
                  <ScrollText className="h-4 w-4" /> CV (PDF)
                </a>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-amber-950 hover:bg-amber-400">
                  <Mail className="h-4 w-4" /> Contact
                </Link>
                {linkedIn && (
                  <a href={linkedIn.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-bold text-foreground hover:bg-muted">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                )}
                <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-assistant"))} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-bold text-foreground hover:bg-muted">
                  <Bot className="h-4 w-4" /> Ask the AI guide
                </button>
                <button type="button" onClick={() => setStage("map")} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-muted-foreground hover:text-foreground">
                  <Gamepad2 className="h-4 w-4" /> Back to map
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </>

      {/* ===== LEVEL CLEAR OVERLAY ===== */}
      <AnimatePresence>
        {levelClearFor && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 0.6, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="relative w-full max-w-sm rounded-3xl border-4 border-amber-400 bg-slate-950 p-8 text-center text-amber-100 shadow-2xl"
            >
              <Burst show />
              <div className="flex justify-center gap-2">
                {[0, 1, 2].map((s) => (
                  <motion.span
                    key={s}
                    initial={reduceMotion ? false : { scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2 + s * 0.18, type: "spring" }}
                  >
                    <Star className="h-10 w-10 fill-yellow-300 text-yellow-300" />
                  </motion.span>
                ))}
              </div>
              <h3 className="mt-4 font-mono text-3xl font-black text-amber-300">LEVEL CLEAR!</h3>
              <p className="mt-1 font-mono text-sm">{levels.find((l) => l.id === levelClearFor)?.title}</p>
              <p className="mt-2 font-mono text-xs text-emerald-300">+{XP_LEVEL} XP bonus</p>
              <button
                type="button"
                onClick={() => {
                  const wasLast = levels.every((l) => clearedSet.has(l.id));
                  setLevelClearFor(null);
                  setStage(wasLast ? "finale" : "map");
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 font-mono text-sm font-black text-amber-950 hover:bg-amber-300"
              >
                <Swords className="h-4 w-4" /> {levels.every((l) => clearedSet.has(l.id)) ? "FINAL REWARD" : "NEXT WORLD"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== BACKPACK (skills) ===== */}
      <AnimatePresence>
        {backpackOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBackpackOpen(false)}
          >
            <motion.div
              initial={reduceMotion ? false : { y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-fuchsia-500/50 bg-card p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-mono text-xl font-black text-foreground">
                  <Backpack className="h-5 w-5 text-fuchsia-500" /> Skill backpack
                </h3>
                <button type="button" onClick={() => setBackpackOpen(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-muted">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mb-4 font-mono text-xs text-muted-foreground">Tap a slot to equip it (+{XP_SKILL} XP each).</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {skills.map((g) => {
                  const shown = progress.skills.includes(g.id);
                  return (
                    <motion.button
                      key={g.id}
                      type="button"
                      onClick={() => revealSkill(g.id)}
                      layout
                      className={cn(
                        "rounded-2xl border-2 p-4 text-left transition",
                        shown ? "border-fuchsia-400/60 bg-fuchsia-500/5" : "border-dashed border-border bg-muted/50 hover:border-fuchsia-400"
                      )}
                    >
                      <p className="font-mono text-sm font-bold text-foreground">
                        {shown ? "🗡️" : "❓"} {g.category}
                      </p>
                      <AnimatePresence>
                        {shown ? (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-2 flex flex-wrap gap-1.5">
                            {g.skills.map((s) => (
                              <span key={s} className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground">{s}</span>
                            ))}
                          </motion.div>
                        ) : (
                          <p className="mt-1 font-mono text-[11px] text-muted-foreground">{g.skills.length} items hidden</p>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== TOAST ===== */}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-[148px]">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex items-center gap-2 rounded-2xl border border-amber-500/50 bg-amber-950/95 px-4 py-2.5 font-mono text-xs text-amber-100 shadow-2xl"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
            <span className="font-bold">{toast.title}</span>
            {toast.xp ? <span className="rounded bg-amber-500/25 px-2 py-0.5 font-extrabold text-amber-300">+{toast.xp} XP</span> : null}
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
