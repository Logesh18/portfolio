"use client";

import React, { useState, useEffect } from "react";
import type { PortfolioTemplate } from "@/components/layout/template-provider";

export interface SkeletonProps {
  template: PortfolioTemplate;
}

/**
 * Reusable client mount & layout transition hook for silky smooth shimmer states.
 */
export function useViewMountTransition(template: PortfolioTemplate) {
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevTemplateRef = React.useRef(template);

  useEffect(() => {
    const mountTimer = setTimeout(() => {
      setMounted(true);
    }, 320);
    return () => clearTimeout(mountTimer);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (prevTemplateRef.current !== template) {
      prevTemplateRef.current = template;
      setIsTransitioning(true);
      const transitionTimer = setTimeout(() => {
        setIsTransitioning(false);
      }, 220);
      return () => clearTimeout(transitionTimer);
    }
  }, [template, mounted]);

  return { isLoading: !mounted || isTransitioning };
}

/* =========================================================================
   1. HOME SCREEN SKELETONS (/ route)
   ========================================================================= */
export function PortfolioSkeleton({ template }: SkeletonProps) {
  if (template === "showcase" || template === "nature") return <HomeShowcaseSkeleton />;
  if (template === "minimal") return <HomeExecutiveSkeleton />;
  if (template === "cyber") return <HomeCyberSkeleton />;
  if (template === "gamified") return <HomeGamifiedSkeleton />;
  return <HomeBentoSkeleton />;
}

function HomeShowcaseSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-12 animate-in fade-in duration-200">
      {/* Hero Banner Skeleton */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="skeleton-shimmer h-32 w-32 rounded-3xl shrink-0" />
          <div className="space-y-3 w-full">
            <div className="flex gap-2">
              <div className="skeleton-shimmer h-6 w-36 rounded-md" />
              <div className="skeleton-shimmer h-6 w-28 rounded-md" />
            </div>
            <div className="skeleton-shimmer h-10 w-2/3 rounded-xl" />
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton-shimmer h-14 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section Skeleton */}
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-border/70 pb-3">
          <div className="skeleton-shimmer h-7 w-64 rounded-lg" />
          <div className="skeleton-shimmer h-8 w-44 rounded-xl" />
        </div>
        <div className="pl-6 space-y-6 border-l-2 border-border/70 ml-3">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
              <div className="skeleton-shimmer h-6 w-48 rounded-md" />
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="skeleton-shimmer h-24 rounded-2xl" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Inventory Skeleton */}
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-border/70 pb-3">
          <div className="skeleton-shimmer h-7 w-56 rounded-lg" />
          <div className="skeleton-shimmer h-8 w-32 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-3xl border border-border/80 bg-card p-6 space-y-3">
              <div className="skeleton-shimmer h-5 w-24 rounded-md" />
              <div className="skeleton-shimmer h-6 w-3/4 rounded-lg" />
              <div className="skeleton-shimmer h-12 w-full rounded-md" />
              <div className="skeleton-shimmer h-8 w-28 rounded-xl pt-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeBentoSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-8 animate-in fade-in duration-200">
      {/* Top Status Bar Skeleton */}
      <div className="flex items-center justify-between border-b border-border/70 pb-3">
        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer h-6 w-48 rounded-full" />
          <div className="hidden sm:block skeleton-shimmer h-6 w-32 rounded-md" />
        </div>
        <div className="skeleton-shimmer h-5 w-40 rounded-full" />
      </div>

      {/* Row 1: Hero Identity + Production Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="skeleton-shimmer h-28 w-28 sm:h-36 sm:w-36 rounded-2xl shrink-0" />
            <div className="space-y-3 w-full">
              <div className="skeleton-shimmer h-5 w-40 rounded-full" />
              <div className="skeleton-shimmer h-9 w-3/4 rounded-xl" />
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
              <div className="skeleton-shimmer h-4 w-5/6 rounded-md" />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="skeleton-shimmer h-8 w-28 rounded-full" />
            <div className="skeleton-shimmer h-8 w-32 rounded-full" />
            <div className="skeleton-shimmer h-8 w-24 rounded-full" />
          </div>
        </div>

        <div className="lg:col-span-4 rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="skeleton-shimmer h-5 w-36 rounded-md" />
          <div className="grid grid-cols-2 gap-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-2xl border border-border/70 bg-muted/40 p-3.5 space-y-2">
                <div className="skeleton-shimmer h-8 w-14 rounded-lg" />
                <div className="skeleton-shimmer h-3 w-20 rounded-md" />
              </div>
            ))}
          </div>
          <div className="skeleton-shimmer h-10 w-full rounded-xl" />
        </div>
      </div>

      {/* Row 2: Spotlight Showcase & Verification */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 rounded-3xl border border-border/80 bg-card p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-2">
            <div className="skeleton-shimmer h-5 w-24 rounded-md" />
            <div className="skeleton-shimmer h-5 w-32 rounded-md" />
          </div>
          <div className="skeleton-shimmer h-8 w-1/2 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-full rounded-md" />
          <div className="skeleton-shimmer h-4 w-4/5 rounded-md" />
          <div className="flex items-center gap-2 pt-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="skeleton-shimmer h-6 w-16 rounded-md" />
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="skeleton-shimmer h-5 w-40 rounded-md" />
          <div className="space-y-2.5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="skeleton-shimmer h-12 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Tech Deck & Projects Grid */}
      <div className="space-y-4">
        <div className="border-b border-border/70 pb-3 flex items-center justify-between">
          <div className="skeleton-shimmer h-6 w-44 rounded-lg" />
          <div className="skeleton-shimmer h-5 w-24 rounded-md" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl border border-border/70 bg-card p-5 space-y-3">
              <div className="skeleton-shimmer h-4 w-20 rounded-md" />
              <div className="skeleton-shimmer h-6 w-32 rounded-lg" />
              <div className="skeleton-shimmer h-3 w-full rounded-md" />
              <div className="skeleton-shimmer h-3 w-4/5 rounded-md" />
              <div className="flex gap-1.5 pt-2">
                <div className="skeleton-shimmer h-5 w-14 rounded-md" />
                <div className="skeleton-shimmer h-5 w-14 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeExecutiveSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 animate-in fade-in duration-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 rounded-3xl border border-border/80 bg-card p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="skeleton-shimmer h-20 w-20 rounded-2xl shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="skeleton-shimmer h-6 w-36 rounded-lg" />
              <div className="skeleton-shimmer h-4 w-28 rounded-md" />
            </div>
          </div>
          <div className="space-y-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton-shimmer h-10 w-full rounded-xl" />
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="border-b border-border/70 pb-3 flex items-center justify-between">
            <div className="skeleton-shimmer h-7 w-56 rounded-lg" />
            <div className="skeleton-shimmer h-6 w-28 rounded-md" />
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-2xl border border-border/70 bg-card p-5 space-y-3">
                <div className="skeleton-shimmer h-6 w-44 rounded-lg" />
                <div className="skeleton-shimmer h-4 w-full rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeCyberSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 animate-in fade-in duration-200">
      <div className="rounded-3xl border-2 border-cyan-500/20 bg-[#0d1117] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-3 border-b border-[#30363d] bg-[#161b22]">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-rose-500/50" />
            <div className="h-3 w-3 rounded-full bg-amber-500/50" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/50" />
            <div className="skeleton-shimmer h-4 w-48 rounded-md ml-3" />
          </div>
          <div className="skeleton-shimmer h-4 w-32 rounded-md" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
          <div className="lg:col-span-3 border-r border-[#30363d] p-4 space-y-3 bg-[#111620]">
            <div className="skeleton-shimmer h-4 w-28 rounded-md" />
            <div className="space-y-2 pt-2">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="skeleton-shimmer h-6 w-full rounded-md" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-9 p-6 space-y-3 bg-[#0d1117]">
            <div className="flex gap-2 border-b border-[#30363d] pb-2">
              <div className="skeleton-shimmer h-6 w-32 rounded-md" />
            </div>
            <div className="space-y-2.5 pt-4">
              <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
              <div className="skeleton-shimmer h-4 w-1/2 rounded-md" />
              <div className="skeleton-shimmer h-4 w-5/6 rounded-md" />
              <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeGamifiedSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-8 animate-in fade-in duration-200">
      <div className="rounded-3xl border border-amber-500/30 bg-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-border/70 pb-4">
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer h-10 w-10 rounded-xl" />
            <div className="skeleton-shimmer h-7 w-48 rounded-lg" />
          </div>
          <div className="skeleton-shimmer h-7 w-32 rounded-full" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3">
            <div className="skeleton-shimmer h-32 w-32 sm:h-36 sm:w-36 rounded-3xl" />
          </div>
          <div className="lg:col-span-9 space-y-3">
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
            <div className="skeleton-shimmer h-3 w-full rounded-full" />
            <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-3xl border border-border/80 bg-card p-5 space-y-4">
            <div className="skeleton-shimmer h-5 w-24 rounded-full" />
            <div className="skeleton-shimmer h-6 w-3/4 rounded-md" />
            <div className="skeleton-shimmer h-12 w-full rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   2. PROJECTS SCREEN SKELETONS (/projects route)
   ========================================================================= */
export function ProjectsSkeleton({ template }: SkeletonProps) {
  if (template === "minimal") return <ProjectsExecutiveSkeleton />;
  if (template === "cyber") return <ProjectsCyberSkeleton />;
  if (template === "gamified") return <ProjectsGamifiedSkeleton />;
  return <ProjectsBentoSkeleton />;
}

function ProjectsBentoSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Section Header Shimmer */}
      <div className="space-y-2 max-w-3xl">
        <div className="skeleton-shimmer h-4 w-44 rounded-md" />
        <div className="skeleton-shimmer h-8 sm:h-10 w-3/4 rounded-xl" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
      </div>

      {/* Filter / Search Bar Shimmer */}
      <div className="space-y-4 border-b border-border/70 pb-6">
        <div className="skeleton-shimmer h-11 w-full max-w-md rounded-xl" />
        <div className="flex flex-wrap gap-2 pt-1">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-shimmer h-8 w-24 rounded-full" />
          ))}
        </div>
      </div>

      {/* 3-Column Project Cards Grid Shimmer */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="skeleton-shimmer h-5 w-24 rounded-md" />
              <div className="skeleton-shimmer h-4 w-32 rounded-md" />
            </div>
            <div className="skeleton-shimmer h-6 w-3/4 rounded-lg" />
            <div className="skeleton-shimmer h-4 w-1/2 rounded-md" />
            <div className="skeleton-shimmer h-14 w-full rounded-md" />
            <div className="rounded-xl border border-border/70 bg-muted/30 p-3 space-y-2">
              <div className="skeleton-shimmer h-3 w-28 rounded-md" />
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {[...Array(4)].map((_, j) => (
                <div key={j} className="skeleton-shimmer h-6 w-16 rounded-md" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsExecutiveSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-border/80 pb-4 space-y-2">
        <div className="skeleton-shimmer h-4 w-48 rounded-md" />
        <div className="skeleton-shimmer h-8 w-72 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-full max-w-2xl rounded-md" />
      </div>
      <div className="skeleton-shimmer h-10 w-full max-w-sm rounded-xl" />
      <div className="rounded-2xl border border-border/80 bg-card divide-y divide-border/60 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <div className="skeleton-shimmer h-5 w-20 rounded-md" />
                <div className="skeleton-shimmer h-5 w-40 rounded-lg" />
              </div>
              <div className="skeleton-shimmer h-4 w-full max-w-lg rounded-md" />
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="skeleton-shimmer h-6 w-24 rounded-md" />
              <div className="skeleton-shimmer h-8 w-20 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsCyberSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="skeleton-shimmer h-5 w-56 rounded-md" />
        <div className="skeleton-shimmer h-5 w-32 rounded-md" />
      </div>
      <div className="rounded-2xl border border-slate-800 bg-[#0d1117] p-6 space-y-4 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div className="skeleton-shimmer h-5 w-36 rounded-md" />
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
              <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
              <div className="flex gap-1.5 pt-2">
                <div className="skeleton-shimmer h-5 w-16 rounded-md" />
                <div className="skeleton-shimmer h-5 w-16 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsGamifiedSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="rounded-3xl border border-amber-500/40 bg-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-border/80 pb-3">
          <div className="skeleton-shimmer h-7 w-64 rounded-lg" />
          <div className="skeleton-shimmer h-6 w-32 rounded-full" />
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton-shimmer h-8 w-28 rounded-xl" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
            <div className="skeleton-shimmer h-5 w-28 rounded-full" />
            <div className="skeleton-shimmer h-6 w-3/4 rounded-lg" />
            <div className="skeleton-shimmer h-12 w-full rounded-md" />
            <div className="flex justify-between items-center pt-3 border-t border-border/60">
              <div className="skeleton-shimmer h-7 w-20 rounded-md" />
              <div className="skeleton-shimmer h-8 w-24 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   3. EXPERIENCE SCREEN SKELETONS (/experience route)
   ========================================================================= */
export function ExperienceSkeleton({ template }: SkeletonProps) {
  if (template === "minimal") return <ExperienceExecutiveSkeleton />;
  if (template === "cyber") return <ExperienceCyberSkeleton />;
  if (template === "gamified") return <ExperienceGamifiedSkeleton />;
  return <ExperienceBentoSkeleton />;
}

function ExperienceBentoSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-10 animate-in fade-in duration-200">
      <div className="space-y-2 max-w-3xl">
        <div className="skeleton-shimmer h-4 w-40 rounded-md" />
        <div className="skeleton-shimmer h-9 w-3/4 rounded-xl" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
      </div>

      {/* Timeline Nodes Shimmer */}
      <div className="relative pl-6 sm:pl-8 space-y-8 border-l-2 border-border/70 ml-3 sm:ml-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="relative rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
            <div className="absolute -left-[35px] sm:-left-[43px] top-6 h-5 w-5 rounded-full border-4 border-background bg-blue-500/80" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/70 pb-4">
              <div className="space-y-1.5">
                <div className="skeleton-shimmer h-6 w-48 rounded-lg" />
                <div className="skeleton-shimmer h-4 w-36 rounded-md" />
              </div>
              <div className="skeleton-shimmer h-6 w-28 rounded-full" />
            </div>
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 space-y-2">
              <div className="skeleton-shimmer h-3 w-32 rounded-md" />
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
            </div>
            <div className="space-y-2 pt-2">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="flex items-center gap-2">
                  <div className="skeleton-shimmer h-3.5 w-3.5 rounded-full shrink-0" />
                  <div className="skeleton-shimmer h-3.5 w-full rounded-md" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceExecutiveSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-border/80 pb-4 space-y-2">
        <div className="skeleton-shimmer h-4 w-44 rounded-md" />
        <div className="skeleton-shimmer h-8 w-64 rounded-lg" />
      </div>
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-border/70 pb-3">
              <div className="skeleton-shimmer h-6 w-40 rounded-lg" />
              <div className="skeleton-shimmer h-5 w-24 rounded-md" />
            </div>
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
            <div className="skeleton-shimmer h-4 w-4/5 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceCyberSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="skeleton-shimmer h-5 w-60 rounded-md" />
        <div className="skeleton-shimmer h-5 w-28 rounded-md" />
      </div>
      <div className="rounded-2xl border border-slate-800 bg-[#0d1117] p-6 space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2 border-l-2 border-emerald-500/40 pl-4">
            <div className="skeleton-shimmer h-4 w-48 rounded-md" />
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
            <div className="skeleton-shimmer h-3.5 w-3/4 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceGamifiedSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="rounded-3xl border border-amber-500/40 bg-card p-6 sm:p-8 space-y-4">
        <div className="skeleton-shimmer h-7 w-64 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-full max-w-xl rounded-md" />
      </div>
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
            <div className="flex justify-between items-center">
              <div className="skeleton-shimmer h-6 w-44 rounded-lg" />
              <div className="skeleton-shimmer h-6 w-28 rounded-full" />
            </div>
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   4. ABOUT SCREEN SKELETONS (/about route)
   ========================================================================= */
export function AboutSkeleton({ template }: SkeletonProps) {
  if (template === "minimal") return <AboutExecutiveSkeleton />;
  if (template === "cyber") return <AboutCyberSkeleton />;
  if (template === "gamified") return <AboutGamifiedSkeleton />;
  return <AboutBentoSkeleton />;
}

function AboutBentoSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-12 animate-in fade-in duration-200">
      <div className="space-y-2 max-w-3xl">
        <div className="skeleton-shimmer h-4 w-40 rounded-md" />
        <div className="skeleton-shimmer h-9 w-3/4 rounded-xl" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-border/70 pb-6">
            <div className="skeleton-shimmer h-28 w-28 sm:h-32 sm:w-32 rounded-2xl shrink-0" />
            <div className="space-y-2.5 w-full">
              <div className="skeleton-shimmer h-5 w-32 rounded-md" />
              <div className="skeleton-shimmer h-7 w-48 rounded-lg" />
              <div className="skeleton-shimmer h-4 w-36 rounded-md" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
            <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
          </div>
        </div>

        <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="skeleton-shimmer h-5 w-36 rounded-md" />
          <div className="space-y-3 pt-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton-shimmer h-10 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>

      {/* Education & Publications Shimmer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
          <div className="skeleton-shimmer h-6 w-44 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-full rounded-md" />
        </div>
        <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
          <div className="skeleton-shimmer h-6 w-44 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-full rounded-md" />
        </div>
      </div>
    </div>
  );
}

function AboutExecutiveSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-border/80 pb-4 space-y-2">
        <div className="skeleton-shimmer h-4 w-48 rounded-md" />
        <div className="skeleton-shimmer h-8 w-64 rounded-lg" />
      </div>
      <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
        <div className="skeleton-shimmer h-5 w-44 rounded-md" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
        <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
      </div>
    </div>
  );
}

function AboutCyberSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="skeleton-shimmer h-5 w-56 rounded-md" />
        <div className="skeleton-shimmer h-5 w-32 rounded-md" />
      </div>
      <div className="rounded-2xl border border-slate-800 bg-[#0d1117] p-6 space-y-3">
        <div className="skeleton-shimmer h-4 w-1/3 rounded-md" />
        <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
        <div className="skeleton-shimmer h-4 w-1/2 rounded-md" />
        <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
      </div>
    </div>
  );
}

function AboutGamifiedSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="rounded-3xl border border-amber-500/40 bg-card p-6 sm:p-8 space-y-6">
        <div className="skeleton-shimmer h-7 w-64 rounded-lg" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton-shimmer h-20 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5. CONTACT SCREEN SKELETONS (/contact route)
   ========================================================================= */
export function ContactSkeleton({ template }: SkeletonProps) {
  if (template === "minimal") return <ContactExecutiveSkeleton />;
  if (template === "cyber") return <ContactCyberSkeleton />;
  if (template === "gamified") return <ContactGamifiedSkeleton />;
  return <ContactBentoSkeleton />;
}

function ContactBentoSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-12 animate-in fade-in duration-200">
      <div className="space-y-2 max-w-3xl">
        <div className="skeleton-shimmer h-4 w-40 rounded-md" />
        <div className="skeleton-shimmer h-9 w-3/4 rounded-xl" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6">
          <div className="skeleton-shimmer h-6 w-48 rounded-lg" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-border/70 bg-background/50">
                <div className="flex items-center gap-3">
                  <div className="skeleton-shimmer h-10 w-10 rounded-xl" />
                  <div className="space-y-1">
                    <div className="skeleton-shimmer h-3 w-20 rounded-md" />
                    <div className="skeleton-shimmer h-5 w-40 rounded-md" />
                  </div>
                </div>
                <div className="skeleton-shimmer h-7 w-16 rounded-lg" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
          <div className="skeleton-shimmer h-5 w-36 rounded-md" />
          <div className="space-y-3 pt-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="skeleton-shimmer h-12 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactExecutiveSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-border/80 pb-4 space-y-2">
        <div className="skeleton-shimmer h-4 w-44 rounded-md" />
        <div className="skeleton-shimmer h-8 w-64 rounded-lg" />
      </div>
      <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4 max-w-2xl">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="skeleton-shimmer h-10 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

function ContactCyberSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="skeleton-shimmer h-5 w-56 rounded-md" />
      </div>
      <div className="rounded-2xl border border-slate-800 bg-[#0d1117] p-6 space-y-3 max-w-2xl">
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
        <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
      </div>
    </div>
  );
}

function ContactGamifiedSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="rounded-3xl border border-amber-500/40 bg-card p-6 sm:p-8 space-y-4">
        <div className="skeleton-shimmer h-7 w-64 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-full max-w-lg rounded-md" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="rounded-3xl border border-border/80 bg-card p-6 space-y-3">
            <div className="skeleton-shimmer h-6 w-36 rounded-md" />
            <div className="skeleton-shimmer h-4 w-full rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   6. PROJECT DETAIL SCREEN SKELETONS (/projects/[slug] route)
   ========================================================================= */
export function ProjectDetailSkeleton({ template }: SkeletonProps) {
  if (template === "minimal") return <ProjectDetailExecutiveSkeleton />;
  if (template === "cyber") return <ProjectDetailCyberSkeleton />;
  if (template === "gamified") return <ProjectDetailGamifiedSkeleton />;
  return <ProjectDetailBentoSkeleton />;
}

function ProjectDetailBentoSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Top Carousel Navigation Bar */}
      <div className="flex items-center justify-between border-b border-border/70 pb-4">
        <div className="skeleton-shimmer h-4 w-44 rounded-md" />
        <div className="flex gap-2">
          <div className="skeleton-shimmer h-4 w-20 rounded-md" />
          <div className="skeleton-shimmer h-4 w-20 rounded-md" />
        </div>
      </div>

      {/* Header Banner */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-10 space-y-6">
        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer h-5 w-24 rounded-md" />
          <div className="skeleton-shimmer h-5 w-32 rounded-md" />
        </div>
        <div className="space-y-2">
          <div className="skeleton-shimmer h-9 sm:h-12 w-2/3 rounded-xl" />
          <div className="skeleton-shimmer h-5 w-full max-w-2xl rounded-md" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border/70 pt-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-1">
              <div className="skeleton-shimmer h-3 w-20 rounded-md" />
              <div className="skeleton-shimmer h-5 w-32 rounded-md" />
            </div>
          ))}
        </div>
      </div>

      {/* 12-Column Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5 space-y-2">
            <div className="skeleton-shimmer h-4 w-36 rounded-md" />
            <div className="skeleton-shimmer h-12 w-full rounded-md" />
          </div>
          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
            <div className="skeleton-shimmer h-4 w-36 rounded-md" />
            <div className="flex flex-wrap gap-1.5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton-shimmer h-6 w-16 rounded-md" />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-3">
            <div className="skeleton-shimmer h-6 w-48 rounded-lg" />
            <div className="skeleton-shimmer h-16 w-full rounded-md" />
          </div>
          <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-3">
            <div className="skeleton-shimmer h-6 w-48 rounded-lg" />
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="skeleton-shimmer h-12 w-full rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailExecutiveSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="skeleton-shimmer h-4 w-44 rounded-md" />
      <div className="border-b border-border/80 pb-4 space-y-2">
        <div className="skeleton-shimmer h-4 w-48 rounded-md" />
        <div className="skeleton-shimmer h-8 w-64 rounded-lg" />
      </div>
      <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
        <div className="skeleton-shimmer h-12 w-full rounded-md" />
      </div>
    </div>
  );
}

function ProjectDetailCyberSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6 animate-in fade-in duration-200">
      <div className="skeleton-shimmer h-4 w-44 rounded-md" />
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="skeleton-shimmer h-4 w-48 rounded-md" />
      </div>
      <div className="rounded-2xl border border-slate-800 bg-[#0d1117] p-6 space-y-4">
        <div className="skeleton-shimmer h-4 w-1/3 rounded-md" />
        <div className="skeleton-shimmer h-24 w-full rounded-md" />
      </div>
    </div>
  );
}

function ProjectDetailGamifiedSkeleton() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8 animate-in fade-in duration-200">
      <div className="skeleton-shimmer h-4 w-44 rounded-md" />
      <div className="rounded-3xl border border-amber-500/40 bg-card p-6 sm:p-8 space-y-4">
        <div className="skeleton-shimmer h-7 w-64 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
      </div>
      <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-4">
        <div className="skeleton-shimmer h-5 w-44 rounded-md" />
        <div className="skeleton-shimmer h-14 w-full rounded-md" />
      </div>
    </div>
  );
}
