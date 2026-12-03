"use client";

import React from "react";
import { useTemplate } from "./template-provider";
import { NatureBackground } from "./nature-background";
import { SpaceFx } from "@/components/ui/space-fx";

export function LayoutBackground() {
  const { template } = useTemplate();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none transition-all duration-700"
    >
      {/* =====================================================================
          0. SHOWCASE TIMELINE BACKGROUND (Professional Colorful Chromatic Aurora)
         ===================================================================== */}
      {template === "nature" && <NatureBackground />}

      {template === "showcase" && (
        <div className="absolute inset-0 animate-in fade-in duration-500 overflow-hidden">
          <div className="hidden dark:block"><SpaceFx showPlanet={false} /></div>
          {/* Top-Left: Radiant Emerald & Electric Cyan Aurora */}
          <div className="absolute -top-36 -left-36 h-[500px] w-[500px] sm:h-[700px] sm:w-[700px] rounded-full bg-gradient-to-br from-emerald-400/30 via-teal-400/25 to-cyan-400/20 dark:from-emerald-500/22 dark:via-teal-500/18 dark:to-cyan-500/15 blur-[130px] animate-pulse-slow" />

          {/* Top-Right: Deep Royal Blue & Indigo Nebula */}
          <div className="absolute -top-28 -right-28 h-[550px] w-[550px] sm:h-[750px] sm:w-[750px] rounded-full bg-gradient-to-bl from-blue-500/32 via-indigo-500/26 to-purple-500/22 dark:from-blue-600/25 dark:via-indigo-600/20 dark:to-purple-600/18 blur-[140px] animate-float-drift" />

          {/* Center: Vibrant Amethyst, Fuchsia & Violet Bloom */}
          <div className="absolute top-1/3 left-1/4 h-[450px] w-[450px] sm:h-[600px] sm:w-[600px] rounded-full bg-gradient-to-tr from-purple-500/24 via-fuchsia-500/20 to-pink-400/18 dark:from-purple-600/16 dark:via-fuchsia-600/14 dark:to-pink-500/12 blur-[130px] animate-pulse-slow" />

          {/* Bottom-Right: Warm Amber & Golden Sunrise Glow */}
          <div className="absolute -bottom-36 right-10 h-[500px] w-[500px] sm:h-[650px] sm:w-[650px] rounded-full bg-gradient-to-tl from-amber-400/26 via-orange-400/20 to-rose-400/18 dark:from-amber-500/18 dark:via-orange-500/14 dark:to-rose-500/12 blur-[140px] animate-float-drift" />

          {/* Bottom-Left: Cyan & Seafoam Horizon */}
          <div className="absolute bottom-1/4 -left-28 h-[400px] w-[400px] sm:h-[550px] sm:w-[550px] rounded-full bg-gradient-to-tr from-cyan-400/22 to-blue-400/18 dark:from-cyan-500/14 dark:to-blue-500/12 blur-[120px]" />

          {/* Top Overhead Chromatic Horizon Beam */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1300px] h-[380px] opacity-60 dark:opacity-40"
            style={{
              background: "radial-gradient(ellipse at 50% -10%, rgba(59, 130, 246, 0.45) 0%, rgba(147, 51, 234, 0.3) 35%, rgba(16, 185, 129, 0.22) 65%, transparent 80%)",
            }}
          />

          {/* Precision Starlight Dot Matrix (24px x 24px) */}
          <div
            className="absolute inset-0 opacity-50 dark:opacity-35"
            style={{
              backgroundImage: `radial-gradient(circle, currentColor 1.2px, transparent 1.2px)`,
              backgroundSize: "24px 24px",
              color: "rgb(148 163 184 / 0.55)",
            }}
          />

          {/* Floating Colorful Stardust Embers */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[12%] w-2 h-2 rounded-full bg-emerald-500/80 shadow-lg shadow-emerald-500/60 animate-ember-1" />
            <div className="absolute left-[32%] w-1.5 h-1.5 rounded-full bg-indigo-500/80 shadow-lg shadow-indigo-500/60 animate-ember-2" />
            <div className="absolute left-[54%] w-2.5 h-2.5 rounded-full bg-fuchsia-500/80 shadow-lg shadow-fuchsia-500/60 animate-ember-3" />
            <div className="absolute left-[76%] w-2 h-2 rounded-full bg-amber-500/80 shadow-lg shadow-amber-500/60 animate-ember-4" />
            <div className="absolute left-[90%] w-1.5 h-1.5 rounded-full bg-cyan-500/80 shadow-lg shadow-cyan-500/60 animate-ember-5" />
          </div>

          {/* Subtle Radial Contrast Vignette */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-background/50 dark:to-background/85" />
        </div>
      )}

      {/* =====================================================================
          1. MODERN BENTO BACKGROUND (Luminous Mesh Aurora & Precision Matrix)
         ===================================================================== */}
      {template === "bento" && (
        <div className="absolute inset-0 animate-in fade-in duration-500">
          <div className="hidden dark:block"><SpaceFx showRocket={false} /></div>
          {/* Luminous Ambient Mesh Gradient Aurora Blobs */}
          <div className="absolute -top-32 -left-32 h-[450px] w-[450px] sm:h-[650px] sm:w-[650px] rounded-full bg-blue-500/22 dark:bg-blue-600/20 blur-[130px] animate-pulse-slow" />
          <div className="absolute top-1/4 -right-32 h-[450px] w-[450px] sm:h-[700px] sm:w-[700px] rounded-full bg-indigo-500/18 dark:bg-indigo-500/18 blur-[140px] animate-float-drift" />
          <div className="absolute -bottom-32 left-1/4 h-[400px] w-[400px] sm:h-[550px] sm:w-[550px] rounded-full bg-cyan-500/16 dark:bg-cyan-500/15 blur-[120px]" />
          <div className="absolute top-2/3 right-1/4 h-[350px] w-[350px] sm:h-[450px] sm:w-[450px] rounded-full bg-purple-500/15 dark:bg-purple-600/14 blur-[110px] animate-pulse-slow" />

          {/* Top Center Spotlight Glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[1000px] h-[350px] opacity-45 dark:opacity-30"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(59, 130, 246, 0.4), transparent 70%)",
            }}
          />

          {/* Precision Starlight Dot Grid Matrix (28px x 28px) */}
          <div
            className="absolute inset-0 opacity-50 dark:opacity-35"
            style={{
              backgroundImage: `radial-gradient(circle, currentColor 1.2px, transparent 1.2px)`,
              backgroundSize: "28px 28px",
              color: "rgb(148 163 184 / 0.5)",
            }}
          />

          {/* Geometric Crosshair Accents at 112px intervals */}
          <div
            className="absolute inset-0 opacity-30 dark:opacity-20 hidden md:block"
            style={{
              backgroundImage: `radial-gradient(circle, currentColor 1.5px, transparent 1.5px)`,
              backgroundSize: "112px 112px",
              color: "rgb(59 130 246 / 0.8)",
            }}
          />

          {/* Vignette Edge Shading for Visual Contrast & Focus */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-background/50 dark:to-background/85" />
        </div>
      )}

      {/* =====================================================================
          2. EXECUTIVE MINIMAL BACKGROUND (Architectural Grid & Blueprint Crosshairs)
         ===================================================================== */}
      {template === "minimal" && (
        <div className="absolute inset-0 animate-in fade-in duration-500">
          {/* Subtle Top-Down Architectural Illumination */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[400px] w-[900px] rounded-full bg-blue-500/12 dark:bg-blue-500/12 blur-[110px]" />

          {/* Precision Dual-Frequency Engineering Grid (24px minor, 96px major) */}
          <div
            className="absolute inset-0 opacity-45 dark:opacity-25"
            style={{
              backgroundImage: `
                linear-gradient(to right, currentColor 1px, transparent 1px),
                linear-gradient(to bottom, currentColor 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px",
              color: "rgb(148 163 184 / 0.3)",
            }}
          />

          {/* Major Grid Lines (96px) */}
          <div
            className="absolute inset-0 opacity-55 dark:opacity-35"
            style={{
              backgroundImage: `
                linear-gradient(to right, currentColor 1px, transparent 1px),
                linear-gradient(to bottom, currentColor 1px, transparent 1px)
              `,
              backgroundSize: "96px 96px",
              color: "rgb(59 130 246 / 0.28)",
            }}
          />

          {/* Precision Crosshairs at Major Intersections (96px x 96px) */}
          <div
            className="absolute inset-0 opacity-45 dark:opacity-30 hidden md:block"
            style={{
              backgroundImage: `radial-gradient(circle, currentColor 2px, transparent 2px)`,
              backgroundSize: "96px 96px",
              color: "rgb(59 130 246 / 0.9)",
            }}
          />

          {/* Clean Gradient Falloff to Baseline (No raw text in background to avoid collisions) */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/25 to-background/90" />
        </div>
      )}

      {/* =====================================================================
          3. CYBER TERMINAL BACKGROUND (Perspective Horizon Grid & CRT Scanlines)
         ===================================================================== */}
      {template === "cyber" && (
        <div className="absolute inset-0 animate-in fade-in duration-500">
          <SpaceFx showRocket={false} planetClassName="left-auto right-[6%] top-[60%]" />
          {/* Cyber Neon Bloom Nodes */}
          <div className="absolute -top-28 -left-28 h-[450px] w-[450px] sm:h-[600px] sm:w-[600px] rounded-full bg-cyan-500/20 dark:bg-cyan-500/22 blur-[130px]" />
          <div className="absolute bottom-10 -right-28 h-[500px] w-[500px] sm:h-[650px] sm:w-[650px] rounded-full bg-emerald-500/18 dark:bg-emerald-500/18 blur-[140px]" />
          <div className="absolute top-1/2 left-1/3 h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] rounded-full bg-purple-500/15 dark:bg-purple-600/15 blur-[120px]" />

          {/* 3D Perspective Ground Grid (Tron / Cyberpunk Horizon) */}
          <div
            className="absolute inset-x-0 bottom-0 h-[65vh] opacity-40 dark:opacity-30 origin-bottom pointer-events-none"
            style={{
              transform: "perspective(400px) rotateX(60deg)",
              backgroundImage: `
                linear-gradient(to right, currentColor 1px, transparent 1px),
                linear-gradient(to bottom, currentColor 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
              color: "rgb(6 182 212 / 0.5)",
              maskImage: "linear-gradient(to top, rgba(0,0,0,1) 0%, transparent 80%)",
              WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1) 0%, transparent 80%)",
            }}
          />

          {/* High-Tech Telemetry 32px Matrix Grid */}
          <div
            className="absolute inset-0 opacity-30 dark:opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, currentColor 1px, transparent 1px),
                linear-gradient(to bottom, currentColor 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
              color: "rgb(6 182 212 / 0.4)",
            }}
          />

          {/* CRT Phosphor Scanline Overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(0, 0, 0, 0.9) 2px,
                rgba(0, 0, 0, 0.9) 4px
              )`,
            }}
          />

          {/* Matrix Edge Vignette (No overlapping text) */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-background/60 dark:to-background/90" />
        </div>
      )}

      {/* =====================================================================
          4. GAMIFIED ARCADE BACKGROUND (Fantasy Nebula & Floating Quest Particles)
         ===================================================================== */}
      {template === "gamified" && (
        <div className="absolute inset-0 animate-in fade-in duration-500 overflow-hidden">
          <SpaceFx />
          {/* Legendary S-Rank Gold Aura (Top) + Mythic Purple Quest Nebula (Bottom) */}
          <div className="absolute -top-32 left-1/4 h-[450px] w-[450px] sm:h-[650px] sm:w-[650px] rounded-full bg-amber-400/25 dark:bg-amber-500/24 blur-[130px] animate-pulse-slow" />
          <div className="absolute top-1/3 -right-32 h-[500px] w-[500px] sm:h-[700px] sm:w-[700px] rounded-full bg-purple-500/22 dark:bg-purple-600/22 blur-[140px] animate-float-drift" />
          <div className="absolute -bottom-36 left-10 h-[450px] w-[450px] sm:h-[600px] sm:w-[600px] rounded-full bg-indigo-500/20 dark:bg-indigo-600/20 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] sm:h-[450px] sm:w-[450px] rounded-full bg-rose-400/18 dark:bg-rose-500/15 blur-[110px]" />

          {/* Hexagonal Gaming Dungeon / World Map Grid */}
          <div
            className="absolute inset-0 opacity-40 dark:opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, currentColor 1.5px, transparent 1.5px)`,
              backgroundSize: "36px 36px",
              color: "rgb(217 119 6 / 0.6)",
            }}
          />

          {/* Floating Stardust / Embers Layer Drifting Upward */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[10%] w-2 h-2 rounded-full bg-amber-500/80 shadow-lg shadow-amber-500/60 animate-ember-1" />
            <div className="absolute left-[28%] w-1.5 h-1.5 rounded-full bg-purple-500/80 shadow-lg shadow-purple-500/60 animate-ember-2" />
            <div className="absolute left-[52%] w-2.5 h-2.5 rounded-full bg-cyan-500/80 shadow-lg shadow-cyan-500/60 animate-ember-3" />
            <div className="absolute left-[74%] w-2 h-2 rounded-full bg-amber-400/80 shadow-lg shadow-amber-400/60 animate-ember-4" />
            <div className="absolute left-[88%] w-1.5 h-1.5 rounded-full bg-emerald-500/80 shadow-lg shadow-emerald-500/60 animate-ember-5" />
          </div>

          {/* Fantasy Arcade Vignette (No overlapping text) */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-background/60 dark:to-background/90" />
        </div>
      )}
    </div>
  );
}
