"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Bot,
  Terminal,
  Send,
  Gamepad2,
  Sparkles,
  Radio,
  Check,
  Copy,
} from "lucide-react";
import { useTemplate } from "@/components/layout/template-provider";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { ContactSkeleton, useViewMountTransition } from "@/components/ui/portfolio-skeleton";
import { copyToClipboard } from "@/lib/utils/clipboard";
import type { ProfileData } from "@/types/portfolio";

interface DynamicContactViewProps {
  profile: ProfileData;
}

export function DynamicContactView({ profile }: DynamicContactViewProps) {
  const { template } = useTemplate();
  const { isLoading } = useViewMountTransition(template);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // If not yet mounted or during layout transition, render the structural skeleton loader
  if (isLoading) {
    return <ContactSkeleton template={template} />;
  }

  const handleCopy = async (field: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2500);
    }
  };

  const openAssistantWithPrompt = (prompt?: string) => {
    window.dispatchEvent(
      new CustomEvent("open-portfolio-assistant", {
        detail: { prompt },
      })
    );
  };

  // Professional layouts (Nature, Showcase, Bento) share the polished card-based sub-pages;
  // only "gamified" should ever fall through to the arcade-styled view at the end.
  if (template === "bento" || template === "nature" || template === "showcase") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-12 animate-in fade-in duration-200">
        <SectionHeader
          eyebrow="Contact // Direct & Public Channels"
          title="Connect with Logesh T"
          description="Software Engineer L2 at Techcedence Infosystems Pvt. Ltd. Open for enterprise software engineering roles, full-stack web/mobile development, real-time IoT architecture, and high-impact technical consultations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-sm">
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              Direct Communication Channels
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-border/70 bg-background/60 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-foreground block">Email Address</span>
                    <a href={`mailto:${profile.contactInfo.email}`} className="text-sm font-bold text-foreground hover:underline">
                      {profile.contactInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", profile.contactInfo.email)}
                  className="rounded-lg border border-border px-2.5 py-1 text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  {copiedField === "email" ? "Copied!" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-border/70 bg-background/60 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-foreground block">Direct Phone</span>
                    <a href={`tel:${profile.contactInfo.phone.replace(/\s+/g, "")}`} className="text-sm font-bold text-foreground hover:underline">
                      {profile.contactInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", profile.contactInfo.phone)}
                  className="rounded-lg border border-border px-2.5 py-1 text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  {copiedField === "phone" ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-500/30 bg-blue-500/5 p-6 space-y-4">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-mono text-xs uppercase font-bold">
              <Bot className="h-4 w-4" />
              <span>Ask Logesh&apos;s AI Assistant</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Have questions about Logesh&apos;s technical scope on Ursamin, TracAssets, or IoT systems? Ask the grounded local AI assistant anytime.
            </p>
            <button
              type="button"
              onClick={() => openAssistantWithPrompt("What is Logesh's verified tech stack and experience?")}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors shadow-sm"
            >
              Start Grounded AI Session &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (template === "minimal") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans">
        <div className="border-b border-border/80 pb-4">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
            Executive Ledger // Professional Inquiries
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Direct Commercial Contact & Consultation
          </h1>
          <p className="text-xs text-muted-foreground mt-1 max-w-2xl">
            Verified channels for executive inquiries, technical hiring, and enterprise full-stack development contracts.
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4 max-w-2xl">
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between border-b border-border/60 pb-2">
              <span className="text-muted-foreground">Direct Email:</span>
              <a href={`mailto:${profile.contactInfo.email}`} className="font-bold text-foreground hover:underline">
                {profile.contactInfo.email}
              </a>
            </div>
            <div className="flex justify-between border-b border-border/60 pb-2">
              <span className="text-muted-foreground">Direct Phone:</span>
              <a href={`tel:${profile.contactInfo.phone.replace(/\s+/g, "")}`} className="font-bold text-foreground hover:underline">
                {profile.contactInfo.phone}
              </a>
            </div>
            <div className="flex justify-between border-b border-border/60 pb-2">
              <span className="text-muted-foreground">Location:</span>
              <span className="text-foreground">{profile.contactInfo.address}</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-muted-foreground">Corporate Association:</span>
              <span className="text-blue-500 font-bold">{profile.currentEmployer}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (template === "cyber") {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-foreground font-bold text-sm">
              ssh connection --target logesh@gateway.io
            </span>
          </div>
          <span className="text-emerald-400">Port 22: Connected</span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 text-slate-300 shadow-2xl max-w-2xl">
          <p className="text-slate-500">// Established secure socket handshake</p>
          <div className="space-y-1">
            <p><span className="text-cyan-400">MAIL_SOCKET</span>: <a href={`mailto:${profile.contactInfo.email}`} className="text-emerald-300 hover:underline">{profile.contactInfo.email}</a></p>
            <p><span className="text-cyan-400">PHONE_GATEWAY</span>: <span className="text-emerald-300">{profile.contactInfo.phone}</span></p>
            <p><span className="text-cyan-400">GEOLOCATION</span>: <span className="text-slate-400">{profile.contactInfo.address}</span></p>
            <p><span className="text-cyan-400">PUBLIC_KEYS</span>: [
              {profile.socialLinks.map((s) => `"${s.label}: ${s.url}"`).join(", ")}
            ]</p>
          </div>
        </div>
      </div>
    );
  }

  // Gamified layout
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200 font-sans select-none">
      <div className="rounded-3xl border border-emerald-500/40 bg-gradient-to-b from-emerald-500/10 via-card to-card p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-3 border-b border-border/80 pb-4">
          <span className="rounded-2xl bg-emerald-500/20 text-emerald-400 p-2.5 border border-emerald-500/40">
            <Radio className="h-6 w-6 animate-pulse" />
          </span>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground block">
              Summon Hero // Quest Dispatch Beacon
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
              Send Beacon & Summon Logesh T
            </h1>
          </div>
        </div>
        <p className="text-xs text-muted-foreground font-mono">
          Ready to enlist Logesh for a high-priority enterprise campaign or co-op engineering quest?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <span className="font-mono text-xs uppercase font-bold text-emerald-400 block">
            📡 Quest Transmitter Frequency
          </span>
          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-muted-foreground block text-[10px]">Email Dispatch:</span>
              <a href={`mailto:${profile.contactInfo.email}`} className="text-foreground font-bold hover:underline">
                {profile.contactInfo.email}
              </a>
            </div>
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-muted-foreground block text-[10px]">Voice Signal:</span>
              <span className="text-foreground font-bold">{profile.contactInfo.phone}</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-purple-500/30 bg-purple-500/5 p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase font-bold text-purple-400 block">
              🤖 Summon AI Familiar
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Consult the AI familiar to check quest availability, verify tech stack compatibility, or review project case studies.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAssistantWithPrompt("Can Logesh take on full-stack web and mobile IoT projects?")}
            className="w-full rounded-2xl bg-purple-600 py-2.5 text-xs font-mono font-bold text-white hover:bg-purple-500 transition-colors shadow-md"
          >
            Dispatch Query via AI Familiar &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
