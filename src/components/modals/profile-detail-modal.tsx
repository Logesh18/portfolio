"use client";

import React from "react";
import Link from "next/link";
import {
  X,
  User,
  ShieldCheck,
  Building2,
  Calendar,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  Bot,
  Download,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProfileData } from "@/types/portfolio";

interface ProfileDetailModalProps {
  profile: ProfileData;
  onClose: () => void;
  onAskAI?: () => void;
}

export function ProfileDetailModal({
  profile,
  onClose,
  onAskAI,
}: ProfileDetailModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card text-foreground shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200 focus:outline-none">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border/80 bg-card/95 backdrop-blur-md px-6 py-4">
          <div className="flex items-center gap-2">
            <Badge variant="accent" className="font-mono text-xs">
              Complete Professional Dossier
            </Badge>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header with Photo & Title */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 border-b border-border/70 pb-6">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-2xl border-2 border-border/90 bg-muted shadow-md shrink-0">
              <img
                src="/images/logesh.jpg"
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="space-y-1.5 text-center sm:text-left flex-1">
              <h2 id="modal-profile-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {profile.name}
              </h2>
              <p className="text-base text-blue-600 dark:text-blue-400 font-semibold">
                {profile.role} • {profile.currentEmployer}
              </p>
              <p className="text-xs text-muted-foreground pt-1">
                {profile.headline}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl border border-border bg-muted/20 text-xs font-mono">
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Experience</span>
              <span className="font-semibold text-foreground">{profile.experienceYears}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Joined Date</span>
              <span className="font-semibold text-foreground">{profile.joinedDate}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Location</span>
              <span className="font-semibold text-foreground truncate block">{profile.location}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[10px] uppercase">Status</span>
              <span className="font-semibold text-emerald-500 block">Full-time Employed</span>
            </div>
          </div>

          {/* Full Bio Paragraphs */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Professional Summary & Biography
            </h4>
            <div className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              {profile.aboutParagraphs.map((para, i) => (
                <p key={i} className="rounded-xl border border-border/70 bg-card p-4">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* AI Positioning Note */}
          <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 space-y-1.5">
            <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>AI-Assisted Workflow Positioning</span>
            </span>
            <p className="text-xs text-foreground/90 leading-relaxed">
              {profile.aiPositioningNote}
            </p>
          </div>

          {/* Direct Verified Channels */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Verified Social Profiles & Contact
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {profile.socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border bg-background p-3 hover:border-blue-500/40 transition-colors"
                >
                  <span className="font-medium text-foreground">{s.label}</span>
                  <span className="font-mono text-muted-foreground flex items-center gap-1">
                    <span>{s.handle}</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border/80 bg-card/90 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            {onAskAI && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskAI();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-colors"
              >
                <Bot className="h-3.5 w-3.5" />
                <span>Ask AI Assistant About Logesh</span>
              </button>
            )}
            <a
              href="/documents/Logesh_T_Resume.pdf"
              download="Logesh_T_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume (PDF)</span>
            </a>
            <a
              href="/documents/Logesh_T_CV.pdf"
              download="Logesh_T_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>CV (PDF)</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border bg-background px-4 py-2 font-medium text-foreground hover:bg-muted/70 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
