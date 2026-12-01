"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Building2,
  Calendar,
  Layers,
  Wrench,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Check,
  Copy,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechPill } from "@/components/ui/tech-icon";
import { copyToClipboard } from "@/lib/utils/clipboard";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectDetailModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [showCopyToast, setShowCopyToast] = useState(false);

  const handleCopyLink = async () => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/projects/${project.slug}`;
      const success = await copyToClipboard(url);
      if (success) {
        setCopied(true);
        setShowCopyToast(true);
        setTimeout(() => setCopied(false), 2500);
        setTimeout(() => setShowCopyToast(false), 3000);
      }
    }
  };

  const handleGoFullPage = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio-quest-progress", {
          detail: { questId: "quest-project", projectSlug: project.slug },
        })
      );
    }
    router.push(`/projects/${project.slug}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-5xl xl:max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card text-foreground shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200 focus:outline-none">
        {/* Floating Copied Toast Banner */}
        {showCopyToast && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-950/95 text-emerald-200 px-4 py-2 text-xs font-mono shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="font-bold">Link copied to clipboard!</span>
          </div>
        )}

        {/* Sticky Header with Action Buttons */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border/80 bg-card/95 backdrop-blur-md px-6 py-4">
          <div className="flex items-center gap-2">
            <Badge variant="accent" className="font-mono text-xs">
              {project.domain}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {project.originType === "freelance" ? "Freelance Engagement" : "Enterprise Employment"}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              title="Copy link to this case study"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                copied
                  ? "border-emerald-500 bg-emerald-500/20 text-emerald-500 dark:text-emerald-300 font-bold scale-105"
                  : "border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied!" : "Copy Link"}</span>
            </button>

            <Link
              href={`/projects/${project.slug}`}
              onClick={handleGoFullPage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-muted/60 transition-colors"
              title="Open full page view"
            >
              <span className="hidden sm:inline">Full Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Subtitle */}
          <div className="space-y-2">
            <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {project.title}
            </h2>
            <p className="text-base text-muted-foreground font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl border border-border/80 bg-muted/30 text-xs">
            <div>
              <span className="font-mono text-[10px] uppercase text-muted-foreground block">Organization</span>
              <span className="font-semibold text-foreground flex items-center gap-1 mt-0.5">
                <Building2 className="h-3.5 w-3.5 text-blue-500" />
                <span className="truncate">{project.employer}</span>
              </span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-muted-foreground block">Period</span>
              <span className="font-semibold text-foreground flex items-center gap-1 mt-0.5">
                <Calendar className="h-3.5 w-3.5 text-blue-500" />
                <span>{project.period}</span>
              </span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-muted-foreground block">Role</span>
              <span className="font-semibold text-foreground truncate block mt-0.5">{project.role}</span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-muted-foreground block">Origin</span>
              <span className="font-semibold text-foreground capitalize block mt-0.5">{project.originType}</span>
            </div>
          </div>

          {/* Scope Note Banner */}
          <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Verified Scope Boundary
              </span>
              <p className="text-xs text-foreground/90 leading-relaxed">
                {project.scopeNote}
              </p>
            </div>
          </div>

          {/* Technology Stack with Branded Icons */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-blue-500" />
              <span>Technology Stack</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <TechPill key={tech} name={tech} variant="default" />
              ))}
            </div>
          </div>

          {/* Summary / Business Problem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-card/60 p-5 space-y-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
                Overview & Summary
              </span>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card/60 p-5 space-y-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
                Business & Operational Problem
              </span>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {project.businessProblem}
              </p>
            </div>
          </div>

          {/* Key Contributions */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-blue-500" />
              <span>Key Contributions & Engineering Deliverables</span>
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {project.contributions.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-lg border border-border/70 bg-background/60 p-3.5 text-xs text-foreground/90 leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Impact & Metrics */}
          {project.verifiedImpact && project.verifiedImpact.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Verified Impact & Results</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.verifiedImpact.map((impact, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3.5 text-xs text-foreground/90 flex items-start gap-2.5"
                  >
                    <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{impact}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture Notes */}
          {project.architectureNotes && project.architectureNotes.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Architecture & Engineering Notes
              </h4>
              <div className="space-y-3">
                {project.architectureNotes.map((note, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/80 bg-background/80 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">{note.label}</span>
                      <Badge
                        variant={note.classification === "verified" ? "accent" : "subtle"}
                        className="font-mono text-[10px]"
                      >
                        {note.classification === "verified" ? "Verified Implementation" : "Proposed Design"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {note.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="border-t border-border/80 bg-card/90 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span className="font-mono text-muted-foreground">
            Project Slug: <code className="text-blue-600 dark:text-blue-400">{project.slug}</code>
          </span>
          <div className="flex items-center gap-2">
            <Link
              href={`/projects/${project.slug}`}
              onClick={handleGoFullPage}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              <span>Explore Dedicated Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border bg-background px-3.5 py-1.5 font-medium text-foreground hover:bg-muted/70 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
