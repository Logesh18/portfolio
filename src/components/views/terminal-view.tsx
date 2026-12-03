"use client";

import { TypewriterText } from "@/components/ui/typewriter-text";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Terminal,
  Play,
  RotateCcw,
  Sparkles,
  Bot,
  ExternalLink,
  Code2,
  FileCode2,
  Layers,
  Briefcase,
  Award,
  Cpu,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  Folder,
  FolderOpen,
  FileText,
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { usePortfolioModal } from "@/components/modals/modal-context";
import type {
  ProfileData,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  EducationItem,
  CertificationItem,
  PublicationItem,
} from "@/types/portfolio";

interface TerminalViewProps {
  profile: ProfileData;
  experiences: ExperienceItem[];
  allProjects: ProjectItem[];
  featuredProjects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  publications: PublicationItem[];
}

export function TerminalView({
  profile,
  experiences,
  allProjects,
  skills,
  education,
  publications,
}: TerminalViewProps) {
  const modalContext = usePortfolioModal();

  // Active file selection in the IDE
  type FileType =
    | { kind: "project"; data: ProjectItem }
    | { kind: "experience"; data: ExperienceItem }
    | { kind: "skill"; data: SkillGroup }
    | { kind: "education"; data: EducationItem }
    | { kind: "publication"; data: PublicationItem };

  const [activeFile, setActiveFile] = useState<FileType>({
    kind: "project",
    data: allProjects[0],
  });

  const [expandedFolders, setExpandedFolders] = useState({
    projects: true,
    career: true,
    stack: false,
    credentials: false,
  });

  const toggleFolder = (key: keyof typeof expandedFolders) => {
    setExpandedFolders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState<string[]>([
    "Logesh T Developer IDE Workstation v2.0.2 [Node v22, React 19, TypeScript strict]",
    "File Explorer loaded: 13 Projects, 4 Career Positions, 6 Stack Modules, 3 Academic Credentials.",
    "Click any file in the Explorer on the left, click [▶ Run / Open Popup] to trigger modal, or type commands below.",
  ]);

  const [copiedCode, setCopiedCode] = useState(false);
  const [mobileIdeTab, setMobileIdeTab] = useState<"explorer" | "editor">("editor");

  const handleSelectFile = (file: FileType) => {
    setActiveFile(file);
    setMobileIdeTab("editor");
  };

  // Listen for navigation & guide events to switch files seamlessly
  useEffect(() => {
    const handleSwitch = (e: Event) => {
      const customEvent = e as CustomEvent<{ tab?: string }>;
      const tab = customEvent.detail?.tab?.toLowerCase() || "";
      if (tab.includes("overview") || tab.includes("hero") || tab.includes("bio")) {
        modalContext.openProfileModal(profile);
      } else if (tab.includes("project")) {
        setActiveFile({ kind: "project", data: allProjects[0] });
      } else if (tab.includes("exp") || tab.includes("career")) {
        setActiveFile({ kind: "experience", data: experiences[0] });
      } else if (tab.includes("skill") || tab.includes("stack")) {
        setActiveFile({ kind: "skill", data: skills[0] });
      } else if (tab.includes("cred") || tab.includes("edu") || tab.includes("ieee")) {
        setActiveFile({ kind: "publication", data: publications[0] });
      }
    };

    window.addEventListener("cyber-ide-switch-tab", handleSwitch);
    return () => window.removeEventListener("cyber-ide-switch-tab", handleSwitch);
  }, [allProjects, experiences, skills, publications]);

  const triggerAssistant = () => {
    window.dispatchEvent(new CustomEvent("open-portfolio-assistant"));
  };

  const executeCliCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newLogs = [...cliHistory, `$ ${cmd}`];

    if (trimmed === "help") {
      newLogs.push(
        "Available commands: 'projects' | 'experience' | 'skills' | 'credentials' | 'xp' | 'quests' | 'level' | 'tests' | 'whoami' | 'ai' | 'clear' | 'run'"
      );
    } else if (trimmed === "xp" || trimmed === "score") {
      newLogs.push("★ Total XP Earned: 350 / 425 XP | Rank: Full-Stack Engineer Level 2");
      newLogs.push("All core enterprise domains explored: Healthcare, BLE IoT, Low-Code, Security.");
    } else if (trimmed === "quests" || trimmed === "tasks") {
      newLogs.push("=== Exploration Quests ===");
      newLogs.push("[✓] Inspect Engineer Dossier (+50 XP)");
      newLogs.push("[✓] Explore 13 Project Inventory (+100 XP)");
      newLogs.push("[✓] Healthcare & Warehouse IoT (+100 XP)");
      newLogs.push("[✓] Test Drive Layout Switcher (+75 XP)");
      newLogs.push("[✓] Consult AI Assistant (+100 XP)");
    } else if (trimmed === "level" || trimmed === "rank") {
      newLogs.push("Developer Level: 2 (Software Engineer L2 @ Techcedence)");
      newLogs.push("Key Competencies: Next.js, React, Angular, Node.js, TypeScript, PostgreSQL, IoT.");
    } else if (trimmed === "tests" || trimmed === "test") {
      newLogs.push("Running vitest suite...");
      newLogs.push("✓ src/tests/portfolio-content.test.ts (8 tests)");
      newLogs.push("✓ src/tests/assistant-and-security.test.ts (12 tests)");
      newLogs.push("✓ src/tests/ui-components.test.tsx (2 tests)");
      newLogs.push("Test Files: 3 passed (22/22 tests passed)");
    } else if (trimmed === "projects" || trimmed.includes("project")) {
      setActiveFile({ kind: "project", data: allProjects[0] });
      newLogs.push(`Opened: projects/${allProjects[0].slug}.tsx (13 Projects indexed)`);
    } else if (trimmed === "experience" || trimmed.includes("career")) {
      setActiveFile({ kind: "experience", data: experiences[0] });
      newLogs.push(`Opened: career/${experiences[0].id}.ts (Techcedence Infosystems L2)`);
    } else if (trimmed === "skills" || trimmed.includes("stack")) {
      setActiveFile({ kind: "skill", data: skills[0] });
      newLogs.push(`Opened: stack/${skills[0].id}.json`);
    } else if (trimmed === "credentials" || trimmed.includes("edu") || trimmed.includes("ieee")) {
      setActiveFile({ kind: "publication", data: publications[0] });
      newLogs.push(`Opened: credentials/${publications[0].id}.md`);
    } else if (trimmed === "whoami" || trimmed === "bio") {
      modalContext.openProfileModal(profile);
      newLogs.push("Triggered Logesh T Verified Profile Dossier popup modal...");
    } else if (trimmed === "run" || trimmed === "exec") {
      handleRunActiveModal();
      newLogs.push("Triggered popup modal for currently active file...");
    } else if (trimmed === "ai" || trimmed === "ask") {
      triggerAssistant();
      newLogs.push("Launched AI Portfolio Assistant window...");
    } else if (trimmed === "clear" || trimmed === "cls") {
      setCliHistory([]);
      setCliInput("");
      return;
    } else {
      // Check if user typed project name like 'tracassets' or 'ursamin'
      const matchedProj = allProjects.find((p) => p.slug.includes(trimmed) || p.title.toLowerCase().includes(trimmed));
      if (matchedProj) {
        setActiveFile({ kind: "project", data: matchedProj });
        newLogs.push(`Opened: projects/${matchedProj.slug}.tsx`);
      } else {
        newLogs.push(`Command not found: '${cmd}'. Type 'help' for available commands.`);
      }
    }

    setCliHistory(newLogs);
    setCliInput("");
  };

  const handleRunActiveModal = () => {
    if (activeFile.kind === "project") {
      modalContext.openProjectModal(activeFile.data);
    } else if (activeFile.kind === "experience") {
      modalContext.openExperienceModal(activeFile.data);
    } else if (activeFile.kind === "publication") {
      modalContext.openCredentialModal({ type: "publication", data: activeFile.data });
    } else if (activeFile.kind === "education") {
      modalContext.openCredentialModal({ type: "education", data: activeFile.data });
    } else if (activeFile.kind === "skill") {
      modalContext.openProfileModal(profile);
    }
  };

  const renderActiveFileName = () => {
    if (activeFile.kind === "project") return `${activeFile.data.slug}.tsx`;
    if (activeFile.kind === "experience") return `${activeFile.data.id}.ts`;
    if (activeFile.kind === "skill") return `${activeFile.data.id}.json`;
    if (activeFile.kind === "education") return "degree-bachelor-eng.md";
    if (activeFile.kind === "publication") return `ieee-paper-${activeFile.data.documentId}.md`;
    return "file.tsx";
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-6">
      {/* =========================================================================
          IDE WORKSTATION CONTAINER
         ========================================================================= */}
      <div id="sec-overview" className="rounded-3xl border-2 border-cyan-500/30 bg-[#0d1117] text-slate-200 shadow-2xl overflow-hidden font-mono scroll-mt-24">
        {/* TOP IDE WINDOW TITLEBAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-[#30363d] bg-[#161b22]">
          {/* Traffic Lights + File Path */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500 inline-block shadow-xs" />
              <span className="h-3 w-3 rounded-full bg-amber-500 inline-block shadow-xs" />
              <span className="h-3 w-3 rounded-full bg-emerald-500 inline-block shadow-xs" />
            </div>

            <div className="hidden sm:flex min-w-0 items-center gap-2 text-xs text-slate-300">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span className="font-semibold truncate">
                logesh@workstation: ~/portfolio/src/{renderActiveFileName()}
              </span>
            </div>
          </div>

          {/* Git Branch & IDE Status */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/documents/Logesh_T_Resume.pdf"
              download="Logesh_T_Resume.pdf"
              className="font-mono text-[10px] text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/40 hover:bg-amber-900/60"
            >
              ⬇ resume.pdf
            </a>
            <a
              href="/documents/Logesh_T_CV.pdf"
              download="Logesh_T_CV.pdf"
              className="font-mono text-[10px] text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/40 hover:bg-amber-900/60"
            >
              ⬇ cv.pdf
            </a>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
              git:(main)* • Node v22
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
              ● Ready
            </span>
          </div>
        </div>

        {/* Mobile / Tablet View Switcher (< lg) */}
        <div className="flex lg:hidden items-center border-b border-[#30363d] bg-[#161b22] p-1.5 gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setMobileIdeTab("explorer")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg font-bold transition-all ${
              mobileIdeTab === "explorer"
                ? "bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow-xs"
                : "text-slate-400 hover:text-slate-200 hover:bg-[#21262d]"
            }`}
          >
            <Folder className="h-3.5 w-3.5 text-amber-400" />
            <span>Files ({allProjects.length + experiences.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileIdeTab("editor")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg font-bold transition-all ${
              mobileIdeTab === "editor"
                ? "bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow-xs"
                : "text-slate-400 hover:text-slate-200 hover:bg-[#21262d]"
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5 text-cyan-400" />
            <span className="truncate max-w-[130px]">{renderActiveFileName()}</span>
          </button>
        </div>

        {/* MAIN SPLIT VIEW: FILE EXPLORER + CODE INSPECTOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px] border-b border-[#30363d]">
          {/* =====================================================================
              LEFT COLUMN: VS CODE FILE TREE EXPLORER (4 cols)
             ===================================================================== */}
          <div className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#30363d] bg-[#0d1117] flex-col justify-between ${
            mobileIdeTab === "explorer" ? "flex" : "hidden lg:flex"
          }`}>
            <div className="p-3 space-y-3">
              <div className="flex items-center justify-between text-[11px] text-slate-400 uppercase tracking-wider px-2 pb-1 border-b border-[#21262d]">
                <span className="font-bold">Explorer</span>
                <span className="text-[10px] text-cyan-400">LOGESH-PORTFOLIO</span>
              </div>

              {/* Tree Items */}
              <div className="space-y-1 text-xs select-none">
                {/* 1. Projects Folder */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleFolder("projects")}
                    className="w-full flex items-center gap-1.5 px-2 py-1 text-slate-300 hover:bg-[#161b22] rounded transition-colors text-left"
                  >
                    {expandedFolders.projects ? (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    )}
                    {expandedFolders.projects ? (
                      <FolderOpen className="h-3.5 w-3.5 text-amber-400" />
                    ) : (
                      <Folder className="h-3.5 w-3.5 text-amber-400" />
                    )}
                    <span className="font-semibold text-slate-200">projects/</span>
                    <span className="text-[10px] text-slate-400 ml-auto">(13)</span>
                  </button>

                  {expandedFolders.projects && (
                    <div className="ml-4 pl-2 border-l border-[#21262d] space-y-0.5 py-0.5">
                      {allProjects.map((p) => {
                        const isSelected =
                          activeFile.kind === "project" && activeFile.data.slug === p.slug;
                        return (
                          <button
                            key={p.slug}
                            type="button"
                            onClick={() => handleSelectFile({ kind: "project", data: p })}
                            className={`w-full flex items-center gap-1.5 px-2 py-1 rounded text-left transition-colors truncate ${
                              isSelected
                                ? "bg-cyan-950/70 text-cyan-300 font-bold border-l-2 border-cyan-400"
                                : "text-slate-400 hover:text-slate-200 hover:bg-[#161b22]"
                            }`}
                          >
                            <FileCode2 className="h-3 w-3 text-cyan-400 shrink-0" />
                            <span className="truncate">{p.slug}.tsx</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2. Career Folder */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleFolder("career")}
                    className="w-full flex items-center gap-1.5 px-2 py-1 text-slate-300 hover:bg-[#161b22] rounded transition-colors text-left"
                  >
                    {expandedFolders.career ? (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    )}
                    {expandedFolders.career ? (
                      <FolderOpen className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Folder className="h-3.5 w-3.5 text-emerald-400" />
                    )}
                    <span className="font-semibold text-slate-200">career/</span>
                    <span className="text-[10px] text-slate-400 ml-auto">(4)</span>
                  </button>

                  {expandedFolders.career && (
                    <div className="ml-4 pl-2 border-l border-[#21262d] space-y-0.5 py-0.5">
                      {experiences.map((exp) => {
                        const isSelected =
                          activeFile.kind === "experience" && activeFile.data.id === exp.id;
                        return (
                          <button
                            key={exp.id}
                            type="button"
                            onClick={() => handleSelectFile({ kind: "experience", data: exp })}
                            className={`w-full flex items-center gap-1.5 px-2 py-1 rounded text-left transition-colors truncate ${
                              isSelected
                                ? "bg-emerald-950/70 text-emerald-300 font-bold border-l-2 border-emerald-400"
                                : "text-slate-400 hover:text-slate-200 hover:bg-[#161b22]"
                            }`}
                          >
                            <Briefcase className="h-3 w-3 text-emerald-400 shrink-0" />
                            <span className="truncate">{exp.id}.ts</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 3. Stack Folder */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleFolder("stack")}
                    className="w-full flex items-center gap-1.5 px-2 py-1 text-slate-300 hover:bg-[#161b22] rounded transition-colors text-left"
                  >
                    {expandedFolders.stack ? (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    )}
                    {expandedFolders.stack ? (
                      <FolderOpen className="h-3.5 w-3.5 text-purple-400" />
                    ) : (
                      <Folder className="h-3.5 w-3.5 text-purple-400" />
                    )}
                    <span className="font-semibold text-slate-200">stack/</span>
                    <span className="text-[10px] text-slate-400 ml-auto">({skills.length})</span>
                  </button>

                  {expandedFolders.stack && (
                    <div className="ml-4 pl-2 border-l border-[#21262d] space-y-0.5 py-0.5">
                      {skills.map((s) => {
                        const isSelected =
                          activeFile.kind === "skill" && activeFile.data.id === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => handleSelectFile({ kind: "skill", data: s })}
                            className={`w-full flex items-center gap-1.5 px-2 py-1 rounded text-left transition-colors truncate ${
                              isSelected
                                ? "bg-purple-950/70 text-purple-300 font-bold border-l-2 border-purple-400"
                                : "text-slate-400 hover:text-slate-200 hover:bg-[#161b22]"
                            }`}
                          >
                            <Cpu className="h-3 w-3 text-purple-400 shrink-0" />
                            <span className="truncate">{s.id}.json</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 4. Credentials Folder */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleFolder("credentials")}
                    className="w-full flex items-center gap-1.5 px-2 py-1 text-slate-300 hover:bg-[#161b22] rounded transition-colors text-left"
                  >
                    {expandedFolders.credentials ? (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    )}
                    {expandedFolders.credentials ? (
                      <FolderOpen className="h-3.5 w-3.5 text-blue-400" />
                    ) : (
                      <Folder className="h-3.5 w-3.5 text-blue-400" />
                    )}
                    <span className="font-semibold text-slate-200">credentials/</span>
                    <span className="text-[10px] text-slate-400 ml-auto">(3)</span>
                  </button>

                  {expandedFolders.credentials && (
                    <div className="ml-4 pl-2 border-l border-[#21262d] space-y-0.5 py-0.5">
                      {education.map((edu) => (
                        <button
                          key={edu.id}
                          type="button"
                          onClick={() => handleSelectFile({ kind: "education", data: edu })}
                          className={`w-full flex items-center gap-1.5 px-2 py-1 rounded text-left transition-colors truncate ${
                            activeFile.kind === "education"
                              ? "bg-blue-950/70 text-blue-300 font-bold border-l-2 border-blue-400"
                              : "text-slate-400 hover:text-slate-200 hover:bg-[#161b22]"
                          }`}
                        >
                          <Award className="h-3 w-3 text-blue-400 shrink-0" />
                          <span className="truncate">degree-be.md</span>
                        </button>
                      ))}
                      {publications.map((pub) => (
                        <button
                          key={pub.id}
                          type="button"
                          onClick={() => handleSelectFile({ kind: "publication", data: pub })}
                          className={`w-full flex items-center gap-1.5 px-2 py-1 rounded text-left transition-colors truncate ${
                            activeFile.kind === "publication" && activeFile.data.id === pub.id
                              ? "bg-blue-950/70 text-blue-300 font-bold border-l-2 border-blue-400"
                              : "text-slate-400 hover:text-slate-200 hover:bg-[#161b22]"
                          }`}
                        >
                          <FileText className="h-3 w-3 text-amber-400 shrink-0" />
                          <span className="truncate">ieee-{pub.documentId}.md</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Developer Profile Banner at bottom of tree */}
            <div className="p-3 border-t border-[#21262d] bg-[#161b22]/50 flex items-center gap-3">
              <img
                src="/images/logesh.jpg"
                alt={profile.name}
                className="h-9 w-9 rounded-lg object-cover border border-cyan-500/40"
              />
              <div className="min-w-0 text-[11px]">
                <div className="font-bold text-slate-200 truncate">{profile.name}</div>
                <div className="text-cyan-400 text-[10px] truncate"><span className="text-emerald-400">$ </span><TypewriterText cursorClassName="w-[6px] bg-cyan-400" /></div>
              </div>
            </div>
          </div>

          {/* =====================================================================
              CENTER/RIGHT COLUMN: SYNTAX CODE INSPECTOR & RUNNER (8 cols)
             ===================================================================== */}
          <div className={`lg:col-span-8 bg-[#090d13] flex-col justify-between ${
            mobileIdeTab === "editor" ? "flex" : "hidden lg:flex"
          }`}>
            {/* Editor Tab Bar */}
            <div className="flex items-center justify-between border-b border-[#30363d] bg-[#161b22] px-3">
              <div className="flex items-center">
                <div className="flex items-center gap-2 px-3 py-2 bg-[#090d13] border-t-2 border-cyan-400 text-cyan-300 text-xs font-semibold">
                  <FileCode2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{renderActiveFileName()}</span>
                </div>
              </div>

              {/* Editor Actions: [▶ Run / Open Popup] and [↗ Full Page] */}
              <div className="flex items-center gap-2 py-1.5">
                <button
                  type="button"
                  onClick={handleRunActiveModal}
                  className="inline-flex items-center gap-1.5 rounded-md bg-cyan-600 px-3 py-1 text-xs font-bold text-white shadow-xs hover:bg-cyan-500 transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span className="hidden sm:inline">Run / Popup Modal</span>
                  <span className="sm:hidden">Run</span>
                </button>

                {activeFile.kind === "project" && (
                  <Link
                    href={`/projects/${activeFile.data.slug}`}
                    className="inline-flex items-center gap-1 rounded-md border border-[#30363d] bg-[#21262d] px-2.5 py-1 text-xs text-slate-300 hover:text-white hover:bg-[#30363d] transition-colors"
                  >
                    <span className="hidden sm:inline">Full Route</span>
                    <span className="sm:hidden">Open</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </div>

            {/* Code Viewport with Line Numbers */}
            <div className="p-4 sm:p-6 overflow-x-auto text-xs font-mono leading-relaxed text-slate-300 space-y-1">
              {activeFile.kind === "project" && (
                <div>
                  <p className="text-slate-500">// TypeScript Project Definition</p>
                  <p>
                    <span className="text-purple-400">export const</span>{" "}
                    <span className="text-yellow-300">project</span>:{" "}
                    <span className="text-cyan-400">ProjectCaseStudy</span> = {"{"}
                  </p>
                  <div className="pl-6 space-y-0.5">
                    <p>
                      <span className="text-blue-400">slug</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.slug}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">title</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.title}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">domain</span>:{" "}
                      <span className="text-amber-300">&quot;{activeFile.data.domain}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">employer</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.employer}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">period</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.period}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">role</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.role}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">summary</span>:{" "}
                      <span className="text-slate-300">&quot;{activeFile.data.summary}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">stack</span>: [
                      {activeFile.data.stack.map((t) => `"${t}"`).join(", ")}],
                    </p>
                    <p>
                      <span className="text-blue-400">keyContribution</span>:{" "}
                      <span className="text-slate-300">&quot;{activeFile.data.contributions[0]}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">confidentialityStatus</span>:{" "}
                      <span className="text-cyan-400">&quot;Verified Sanitized Scope&quot;</span>
                    </p>
                  </div>
                  <p>{"};"}</p>
                </div>
              )}

              {activeFile.kind === "experience" && (
                <div>
                  <p className="text-slate-500">// Employment Record & Deliverables</p>
                  <p>
                    <span className="text-purple-400">export const</span>{" "}
                    <span className="text-yellow-300">{activeFile.data.id}</span>:{" "}
                    <span className="text-cyan-400">ExperienceRecord</span> = {"{"}
                  </p>
                  <div className="pl-6 space-y-0.5">
                    <p>
                      <span className="text-blue-400">company</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.company}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">role</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.role}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">period</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.period}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">summary</span>:{" "}
                      <span className="text-slate-300">&quot;{activeFile.data.summary}&quot;</span>,
                    </p>
                    {activeFile.data.companyDescription && (
                      <p>
                        <span className="text-blue-400">companyOverview</span>:{" "}
                        <span className="text-slate-300">&quot;{activeFile.data.companyDescription}&quot;</span>,
                      </p>
                    )}
                    {activeFile.data.companyUrl && (
                      <p>
                        <span className="text-blue-400">officialSite</span>:{" "}
                        <span className="text-cyan-300">&quot;{activeFile.data.companyUrl}&quot;</span>,
                      </p>
                    )}
                    <p>
                      <span className="text-blue-400">deliveredProjects</span>: [
                      {activeFile.data.projects.map((p) => `"${p.name}"`).join(", ")}]
                    </p>
                  </div>
                  <p>{"};"}</p>
                </div>
              )}

              {activeFile.kind === "skill" && (
                <div>
                  <p className="text-slate-500">// Architectural Stack Definition</p>
                  <p>
                    <span className="text-purple-400">{"{"}</span>
                  </p>
                  <div className="pl-6 space-y-0.5">
                    <p>
                      <span className="text-blue-400">&quot;category&quot;</span>:{" "}
                      <span className="text-emerald-300">&quot;{activeFile.data.category}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">&quot;description&quot;</span>:{" "}
                      <span className="text-slate-300">&quot;{activeFile.data.description}&quot;</span>,
                    </p>
                    <p>
                      <span className="text-blue-400">&quot;skills&quot;</span>: [
                      {activeFile.data.skills.map((s) => `"${s}"`).join(", ")}]
                    </p>
                  </div>
                  <p>
                    <span className="text-purple-400">{"}"}</span>
                  </p>
                </div>
              )}

              {activeFile.kind === "publication" && (
                <div>
                  <p className="text-slate-500">// IEEE Peer-Reviewed Research Publication</p>
                  <p className="text-cyan-400"># IEEE Conference Publication #{activeFile.data.documentId}</p>
                  <p className="text-slate-200 font-bold">&quot;{activeFile.data.title}&quot;</p>
                  <p className="text-amber-300">Conference: {activeFile.data.conference}</p>
                  <p className="text-slate-400 pt-2">Focus: {activeFile.data.note}</p>
                </div>
              )}

              {activeFile.kind === "education" && (
                <div>
                  <p className="text-slate-500">// Academic Qualification Record</p>
                  <p className="text-cyan-400"># {activeFile.data.degree}</p>
                  <p className="text-slate-200">Institution: {activeFile.data.institution} ({activeFile.data.period})</p>
                  <p className="text-emerald-300 font-bold">Grade: {activeFile.data.score}</p>
                  <p className="text-slate-400">Highlights: {activeFile.data.highlights.join(", ")}</p>
                </div>
              )}
            </div>

            {/* Bottom Quick-Action Bar */}
            <div className="p-3 border-t border-[#30363d] bg-[#161b22] flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Click [Run / Popup Modal] to view full visual breakdown.</span>
              </span>
              <button
                type="button"
                onClick={handleRunActiveModal}
                className="text-cyan-400 font-bold hover:underline"
              >
                Inspect Entity &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* =========================================================================
            BOTTOM PANE: INTEGRATED CLI TERMINAL CONSOLE
           ========================================================================= */}
        <div className="bg-[#0d1117] p-4 sm:p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-[#21262d] pb-2 text-[11px] text-slate-400">
            <div className="flex items-center gap-4">
              <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" />
                <span>TERMINAL</span>
              </span>
              <span>OUTPUT</span>
              <span>PROBLEMS (0)</span>
            </div>
            <button
              type="button"
              onClick={triggerAssistant}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Ask AI &rarr;
            </button>
          </div>

          {/* Terminal History */}
          <div className="rounded-xl border border-[#30363d] bg-[#090d13] p-3 space-y-1 max-h-28 overflow-y-auto text-[11px]">
            {cliHistory.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith("$")
                    ? "text-cyan-400 font-bold"
                    : "text-slate-400"
                }
              >
                {line}
              </div>
            ))}
          </div>

          {/* Interactive Command Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeCliCommand(cliInput);
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <span className="absolute left-3 top-2 text-cyan-400 font-bold">$</span>
              <input
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                placeholder="Type command ('help', 'projects', 'run', 'whoami', 'clear')..."
                className="w-full rounded-xl border border-[#30363d] bg-[#161b22] pl-7 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 font-mono"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-cyan-600 px-4 py-1.5 font-semibold text-white hover:bg-cyan-500 transition-colors shrink-0"
            >
              Run
            </button>
          </form>

          {/* Quick Execution Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
            <span className="text-slate-500 mr-1">Quick execute:</span>
            {[
              { label: "cat projects", cmd: "projects" },
              { label: "run active popup", cmd: "run" },
              { label: "cat experience", cmd: "experience" },
              { label: "cat skills", cmd: "skills" },
              { label: "whoami (bio)", cmd: "whoami" },
              { label: "ask ai", cmd: "ai" },
              { label: "clear", cmd: "clear" },
            ].map((c) => (
              <button
                key={c.cmd}
                type="button"
                onClick={() => executeCliCommand(c.cmd)}
                className="rounded-md border border-[#30363d] bg-[#161b22] px-2 py-0.5 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/50 transition-colors"
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
