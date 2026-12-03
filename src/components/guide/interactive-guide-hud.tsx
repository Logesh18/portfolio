"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  Trophy,
  Compass,
  ChevronUp,
  ChevronDown,
  Volume2,
  VolumeX,
  Keyboard,
  CheckCircle2,
  Play,
  ArrowRight,
  X,
  Bot,
  Zap,
} from "lucide-react";
import { useTemplate } from "@/components/layout/template-provider";
import { usePortfolioModal } from "@/components/modals/modal-context";

interface Quest {
  id: string;
  title: string;
  desc: string;
  xp: number;
  completed: boolean;
}

const DEFAULT_QUESTS: Quest[] = [
  {
    id: "quest-bio",
    title: "Inspect Engineer Dossier",
    desc: "View Logesh's full identity & 4+ years background",
    xp: 50,
    completed: false,
  },
  {
    id: "quest-project",
    title: "Explore 13 Project Inventory",
    desc: "Inspect any production case study or full route",
    xp: 100,
    completed: false,
  },
  {
    id: "quest-healthcare",
    title: "Healthcare & Warehouse IoT",
    desc: "Examine Ursamin, TracAssets, or ISkreen architecture",
    xp: 100,
    completed: false,
  },
  {
    id: "quest-template",
    title: "Test Drive Layout Switcher",
    desc: "Try Bento, Executive, or Cyber IDE templates",
    xp: 75,
    completed: false,
  },
  {
    id: "quest-ai",
    title: "Consult AI Assistant",
    desc: "Ask the grounded assistant about tech or projects",
    xp: 100,
    completed: false,
  },
];

const SECTIONS = [
  { id: "overview", label: "01. Overview & Hero", anchor: "sec-overview" },
  { id: "skills", label: "02. Tech Matrix", anchor: "sec-skills" },
  { id: "projects", label: "03. Projects (13)", anchor: "sec-projects" },
  { id: "experience", label: "04. Career History", anchor: "sec-experience" },
  { id: "credentials", label: "05. Credentials & IEEE", anchor: "sec-credentials" },
];

export function InteractiveGuideHud() {
  const { template, setTemplate } = useTemplate();
  const modalContext = usePortfolioModal();

  const [isOpen, setIsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundToast, setSoundToast] = useState<string | null>(null);
  const [quests, setQuests] = useState<Quest[]>(DEFAULT_QUESTS);
  const [achievementToast, setAchievementToast] = useState<{
    title: string;
    xp: number;
  } | null>(null);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const audioCtxRef = React.useRef<AudioContext | null>(null);

  // Initialize or resume shared AudioContext on user gesture
  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current.state === "suspended") {
        void audioCtxRef.current.resume();
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  // Play gentle Web Audio synth sound effect
  const playSynthSound = useCallback(
    (type: "click" | "unlock" | "switch", force = false) => {
      if ((!soundEnabled && !force) || typeof window === "undefined") return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;

        if (type === "click") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(520, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
          gain.gain.setValueAtTime(0.12, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.06);
        } else if (type === "unlock") {
          // Cheerful ascending chime (C5 -> E5 -> G5 -> C6)
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            const startT = ctx.currentTime + idx * 0.07;
            osc.frequency.setValueAtTime(freq, startT);
            gain.gain.setValueAtTime(0.14, startT);
            gain.gain.exponentialRampToValueAtTime(0.001, startT + 0.12);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(startT);
            osc.stop(startT + 0.14);
          });
        } else if (type === "switch") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(360, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(720, ctx.currentTime + 0.06);
          gain.gain.setValueAtTime(0.10, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.07);
        }
      } catch {
        // AudioContext silent fail safe
      }
    },
    [soundEnabled, getAudioContext]
  );

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") {
      void ctx.resume();
    }
    if (next) {
      playSynthSound("unlock", true);
      setSoundToast("Sound FX Enabled");
      setTimeout(() => setSoundToast(null), 2000);
    } else {
      setSoundToast("Sound FX Muted");
      setTimeout(() => setSoundToast(null), 2000);
    }
  };

  // Complete a quest and trigger achievement toast
  const completeQuest = useCallback(
    (questId: string) => {
      setQuests((prev) => {
        const target = prev.find((q) => q.id === questId);
        if (!target || target.completed) return prev;

        const updated = prev.map((q) =>
          q.id === questId ? { ...q, completed: true } : q
        );

        setAchievementToast({ title: target.title, xp: target.xp });
        playSynthSound("unlock");
        setTimeout(() => setAchievementToast(null), 3800);

        try {
          sessionStorage.setItem("portfolio_quests", JSON.stringify(updated));
        } catch {
          // ignore
        }

        return updated;
      });
    },
    [playSynthSound]
  );

  // Restore quests from sessionStorage
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("portfolio_quests");
      if (saved) {
        setQuests(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Listen for quest events across the app
  useEffect(() => {
    const handleQuestEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{
        questId: string;
        projectSlug?: string;
      }>;
      const qid = customEvent.detail?.questId;
      if (qid) {
        completeQuest(qid);
      }
      if (
        customEvent.detail?.projectSlug === "ursamin" ||
        customEvent.detail?.projectSlug === "tracassets" ||
        customEvent.detail?.projectSlug === "iskreento"
      ) {
        completeQuest("quest-healthcare");
      }
    };

    window.addEventListener("portfolio-quest-progress", handleQuestEvent);
    return () => {
      window.removeEventListener("portfolio-quest-progress", handleQuestEvent);
    };
  }, [completeQuest]);

  // Track template changes
  useEffect(() => {
    completeQuest("quest-template");
  }, [template, completeQuest]);

  // Game-friendly keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === "1") {
        setTemplate("bento");
        playSynthSound("switch");
      } else if (e.key === "2") {
        setTemplate("minimal");
        playSynthSound("switch");
      } else if (e.key === "3") {
        setTemplate("cyber");
        playSynthSound("switch");
      } else if (e.key.toLowerCase() === "p") {
        scrollToSection("projects");
        playSynthSound("click");
      } else if (e.key.toLowerCase() === "e") {
        scrollToSection("experience");
        playSynthSound("click");
      } else if (e.key.toLowerCase() === "s") {
        scrollToSection("skills");
        playSynthSound("click");
      } else if (e.key.toLowerCase() === "a") {
        window.dispatchEvent(new CustomEvent("open-portfolio-assistant"));
        completeQuest("quest-ai");
        playSynthSound("click");
      } else if (e.key.toLowerCase() === "g") {
        setIsOpen((prev) => !prev);
        playSynthSound("click");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setTemplate, playSynthSound, completeQuest]);

  const scrollToSection = (secId: string) => {
    // If in cyber IDE mode, dispatch tab switch
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("cyber-ide-switch-tab", { detail: { tab: secId } })
      );
    }

    const sec = SECTIONS.find((s) => s.id === secId);
    const targetAnchor = sec?.anchor || `sec-${secId}`;

    const el =
      document.getElementById(targetAnchor) ||
      document.getElementById(`showcase-${secId}`) ||
      document.getElementById(`nature-${secId}`) ||
      document.getElementById(`sec-${secId}`) ||
      document.getElementById(`bento-${secId}`) ||
      document.getElementById(`exec-${secId}`) ||
      document.getElementById(secId);

    if (el) {
      const navOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });

      // Clear any prior active spotlights
      document.querySelectorAll(".section-highlight-active").forEach((node) => {
        node.classList.remove("section-highlight-active");
      });

      // Trigger spotlight animation
      void el.offsetWidth;
      el.classList.add("section-highlight-active");
      setTimeout(() => {
        el.classList.remove("section-highlight-active");
      }, 2400);
    }
  };

  // Synchronize the Section Radar HUD with actual user scroll position
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elId = entry.target.id;
            const idx = SECTIONS.findIndex(
              (s) =>
                s.anchor === elId ||
                `showcase-${s.id}` === elId ||
                `sec-${s.id}` === elId ||
                `bento-${s.id}` === elId ||
                `exec-${s.id}` === elId ||
                s.id === elId
            );
            if (idx !== -1) {
              setCurrentSectionIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0.1 }
    );

    SECTIONS.forEach((s) => {
      const candidates = [
        document.getElementById(s.anchor),
        document.getElementById(`showcase-${s.id}`),
        document.getElementById(`nature-${s.id}`),
        document.getElementById(`sec-${s.id}`),
        document.getElementById(`bento-${s.id}`),
        document.getElementById(`exec-${s.id}`),
      ];
      candidates.forEach((node) => {
        if (node) observer.observe(node);
      });
    });

    return () => observer.disconnect();
  }, [template]);

  const handleNextSection = () => {
    const nextIdx = (currentSectionIndex + 1) % SECTIONS.length;
    setCurrentSectionIndex(nextIdx);
    scrollToSection(SECTIONS[nextIdx].id);
    playSynthSound("click");
  };

  const handlePrevSection = () => {
    const prevIdx =
      (currentSectionIndex - 1 + SECTIONS.length) % SECTIONS.length;
    setCurrentSectionIndex(prevIdx);
    scrollToSection(SECTIONS[prevIdx].id);
    playSynthSound("click");
  };

  const completedCount = quests.filter((q) => q.completed).length;
  const progressPercent = Math.round((completedCount / quests.length) * 100);
  const totalXp = quests
    .filter((q) => q.completed)
    .reduce((sum, q) => sum + q.xp, 0);

  return (
    <>
      {/* =====================================================================
          FLOATING ACHIEVEMENT UNLOCK TOAST (Gamified Event Feedback)
         ===================================================================== */}
      {achievementToast && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 flex items-center gap-3 rounded-2xl border-2 border-emerald-500/50 bg-card/95 backdrop-blur-xl px-4 py-3 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Trophy className="h-5 w-5 text-emerald-500 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase font-bold text-emerald-500">
                ✦ Milestone Unlocked
              </span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.2 font-mono text-[10px] font-bold text-emerald-400">
                +{achievementToast.xp} XP
              </span>
            </div>
            <p className="text-xs font-bold text-foreground">
              {achievementToast.title}
            </p>
          </div>
        </div>
      )}

      {/* =====================================================================
          FLOATING INTERACTIVE GUIDE RADAR & CONTROLS (Bottom Left - Zero Collision with AI Assistant)
         ===================================================================== */}
      <aside aria-label="Interactive Navigation and Quest HUD" className="fixed bottom-4 left-3 sm:bottom-5 sm:left-6 z-40 flex flex-col items-start gap-2 font-mono text-xs select-none">
        {/* Expanded Quest & Guidance HUD Dialog */}
        {isOpen && (
          <div className="relative w-[calc(100vw-1.5rem)] max-w-sm sm:max-w-md max-h-[82vh] overflow-y-auto rounded-3xl border border-border/80 bg-card/95 backdrop-blur-2xl p-4 sm:p-5 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 scrollbar-none">
            {/* Sound FX Mini Toast */}
            {soundToast && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-card px-3 py-1 text-[11px] font-mono text-foreground shadow-lg animate-in fade-in slide-in-from-top-1 duration-150">
                <Volume2 className="h-3 w-3 text-blue-500" />
                <span>{soundToast}</span>
              </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between border-b border-border/70 pb-3">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-blue-500 animate-spin-slow" />
                <span className="font-bold text-foreground">
                  Interactive Quest HUD
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleSound}
                  title={soundEnabled ? "Mute SFX" : "Enable SFX"}
                  aria-label={soundEnabled ? "Mute audio sound effects" : "Enable audio sound effects"}
                  className={`inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-xl transition-all cursor-pointer ${
                    soundEnabled
                      ? "bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/50 shadow-xs"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted border border-border/70"
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 animate-pulse" />
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Quest HUD"
                  className="inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-xl border border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Level & XP Progress Meter */}
            <div className="rounded-2xl border border-border/70 bg-muted/30 p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-foreground flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  <span>Level 2: Software Engineer</span>
                </span>
                <span className="text-blue-500 font-bold">{totalXp} XP</span>
              </div>
              <div className="w-full h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Exploration Quests</span>
                <span>
                  {completedCount}/{quests.length} Completed ({progressPercent}%)
                </span>
              </div>
            </div>

            {/* Quests Checklist */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {quests.map((q) => (
                <div
                  key={q.id}
                  className={`flex items-start gap-2.5 p-2 rounded-xl border transition-colors ${
                    q.completed
                      ? "border-emerald-500/30 bg-emerald-500/5 text-foreground"
                      : "border-border/60 bg-background/50 text-muted-foreground"
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 mt-0.5 ${
                      q.completed ? "text-emerald-500" : "text-border"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs truncate">
                        {q.title}
                      </span>
                      <span className="text-[10px] opacity-75">+{q.xp} XP</span>
                    </div>
                    <p className="text-[10px] opacity-70 leading-tight">
                      {q.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Section Radar Guide Buttons */}
            <div className="space-y-2 border-t border-border/70 pt-3">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Guided Section Radar:</span>
                <span id="radar-section-label" className="text-foreground font-semibold">
                  {SECTIONS[currentSectionIndex].label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevSection}
                  className="flex-1 rounded-xl border border-border bg-background py-1.5 text-center font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  &larr; Prev Section
                </button>
                <button
                  type="button"
                  onClick={handleNextSection}
                  className="flex-1 rounded-xl bg-blue-600 py-1.5 text-center font-semibold text-white hover:bg-blue-500 transition-colors shadow-xs"
                >
                  Next Section &rarr;
                </button>
              </div>
            </div>

            {/* Interactive Keyboard Shortcuts Cheatsheet */}
            <div className="rounded-xl border border-border/60 bg-muted/20 p-2.5 text-[10px] text-muted-foreground space-y-1">
              <div className="font-bold text-foreground flex items-center gap-1">
                <Keyboard className="h-3 w-3 text-purple-500" />
                <span>Keyboard Controls</span>
              </div>
              <p>
                <code className="text-foreground bg-muted px-1 rounded">[1]</code> Bento •{" "}
                <code className="text-foreground bg-muted px-1 rounded">[2]</code> Executive •{" "}
                <code className="text-foreground bg-muted px-1 rounded">[3]</code> IDE
              </p>
              <p>
                <code className="text-foreground bg-muted px-1 rounded">[P]</code> Projects •{" "}
                <code className="text-foreground bg-muted px-1 rounded">[E]</code> Career •{" "}
                <code className="text-foreground bg-muted px-1 rounded">[A]</code> AI Assistant
              </p>
            </div>
          </div>
        )}

        {/* Simplified Compact Guide Floating Pill */}
        <div className="inline-flex items-center rounded-full border border-border/90 bg-card/95 backdrop-blur-md shadow-xl p-0.5 text-xs font-semibold text-foreground hover:border-blue-500/40 transition-all group">
          <button
            type="button"
            onClick={() => {
              setIsOpen((prev) => !prev);
              playSynthSound("click");
            }}
            aria-label="Toggle Quest Guide HUD"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-muted/70 transition-colors"
          >
            <Compass className="h-3.5 w-3.5 text-blue-500 group-hover:rotate-45 transition-transform" />
            <span className="hidden sm:inline">Guide</span>
            <span className="rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 text-[10px] font-bold">
              {progressPercent}%
            </span>
          </button>

          <span className="h-3.5 w-px bg-border/80" />

          <button
            type="button"
            onClick={handleNextSection}
            title="Step to next section"
            aria-label="Step to next section"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors"
          >
            <span className="text-[11px] font-medium hidden sm:inline">Next</span>
            <ArrowRight className="h-3 w-3 text-blue-500" />
          </button>
        </div>
      </aside>
    </>
  );
}
