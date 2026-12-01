"use client";

import React from "react";
import {
  X,
  Award,
  BookOpen,
  GraduationCap,
  ExternalLink,
  Users,
  CheckCircle2,
  FileText,
  Calendar,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { CredentialModalData } from "./modal-context";

interface CredentialDetailModalProps {
  credential: CredentialModalData;
  onClose: () => void;
}

export function CredentialDetailModal({
  credential,
  onClose,
}: CredentialDetailModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cred-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card text-foreground shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200 focus:outline-none">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border/80 bg-card/95 backdrop-blur-md px-6 py-4">
          <div className="flex items-center gap-2">
            {credential.type === "education" && (
              <span className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                <GraduationCap className="h-4 w-4" />
                <span>Academic Record</span>
              </span>
            )}
            {credential.type === "certification" && (
              <span className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                <Award className="h-4 w-4" />
                <span>Verified Certification</span>
              </span>
            )}
            {credential.type === "publication" && (
              <span className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                <BookOpen className="h-4 w-4" />
                <span>IEEE Conference Publication</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close credentials modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {credential.type === "education" && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h3 id="modal-cred-title" className="text-2xl font-bold tracking-tight text-foreground">
                  {credential.data.degree}
                </h3>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium">
                  {credential.data.institution}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-4 text-xs font-mono">
                <span className="text-muted-foreground">Period: {credential.data.period}</span>
                <span className="text-muted-foreground">Location: {credential.data.location}</span>
                <Badge variant="accent" className="font-mono text-xs">
                  Score: {credential.data.score}
                </Badge>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Academic Highlights & Coursework
                </h4>
                <div className="space-y-2">
                  {credential.data.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-background/60 p-3 text-xs text-foreground/90"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {credential.type === "certification" && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h3 id="modal-cred-title" className="text-2xl font-bold tracking-tight text-foreground">
                  {credential.data.title}
                </h3>
                <p className="text-base text-muted-foreground font-medium">
                  Issuer: <span className="text-foreground">{credential.data.issuer}</span>
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Verified Credential Badge</span>
                </div>
                <Badge variant="accent" className="font-mono text-xs">
                  {credential.data.credentialLabel}
                </Badge>
              </div>

              <div className="pt-2">
                <a
                  href={credential.data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors shadow-sm"
                >
                  <span>Verify on Official Provider Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {credential.type === "publication" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge variant="accent" className="font-mono text-xs">
                  {credential.data.label} • {credential.data.publisher} #{credential.data.documentId}
                </Badge>
                <h3 id="modal-cred-title" className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
                  "{credential.data.title}"
                </h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {credential.data.conference}
                </p>
              </div>

              <div className="rounded-xl border border-border/80 bg-muted/20 p-4 space-y-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
                  Publication Note & Team Structure
                </span>
                <p className="text-xs text-foreground/90 leading-relaxed">
                  {credential.data.note}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-blue-500" />
                  <span>Research Team & Co-Authors ({credential.data.coAuthors.length})</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {credential.data.coAuthors.map((author, i) => (
                    <span
                      key={i}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        author.includes("Logesh")
                          ? "border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-300 font-semibold"
                          : "border-border/80 bg-card text-foreground"
                      }`}
                    >
                      <span>{author}</span>
                      {author.includes("Logesh") && (
                        <Badge variant="accent" className="text-[10px] py-0 px-1">
                          Author
                        </Badge>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-border/70">
                <a
                  href={credential.data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors shadow-sm"
                >
                  <span>View Paper on IEEE Xplore</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border/80 bg-card/90 px-6 py-4 flex items-center justify-end text-xs">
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
