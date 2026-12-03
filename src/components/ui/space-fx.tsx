"use client";

import React from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Decorative "space" ambience: shooting stars, a glowing planet and a small rocket.
 * Original artwork (pure SVG/CSS), pointer-events disabled, hidden from screen readers,
 * and frozen when the visitor prefers reduced motion (see globals.css).
 */
const SHOOTING_STARS = [
  { top: "6%", left: "18%", delay: "0s", dur: "7s" },
  { top: "14%", left: "62%", delay: "2.4s", dur: "8s" },
  { top: "28%", left: "35%", delay: "4.8s", dur: "9s" },
  { top: "4%", left: "84%", delay: "6.1s", dur: "7.5s" },
  { top: "40%", left: "8%", delay: "3.3s", dur: "10s" },
];

interface SpaceFxProps {
  /** Show the planet + rocket (heavier visuals); stars are always shown. */
  showPlanet?: boolean;
  showRocket?: boolean;
  className?: string;
  /** Tint of the planet glow. */
  planetClassName?: string;
}

export function SpaceFx({ showPlanet = true, showRocket = true, className, planetClassName }: SpaceFxProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {/* Shooting stars */}
      {SHOOTING_STARS.map((s, i) => (
        <span
          key={i}
          className="absolute h-[2px] w-[140px] rounded-full bg-gradient-to-r from-transparent via-sky-200 to-white animate-shooting-star"
          style={{ top: s.top, left: s.left, animationDelay: s.delay, animationDuration: s.dur }}
        />
      ))}

      {/* Glowing planet with ring */}
      {showPlanet && (
        <div className={cn("absolute left-[8%] top-[16%] hidden sm:block animate-float-drift", planetClassName)}>
          <div className="relative h-16 w-16 rounded-full bg-gradient-to-br from-sky-300 via-blue-500 to-indigo-700 shadow-[0_0_60px_18px_rgba(56,189,248,0.35)]">
            <span className="absolute left-3 top-4 h-3 w-5 rounded-full bg-white/25" />
            <span className="absolute right-3 bottom-4 h-2 w-3 rounded-full bg-indigo-900/40" />
            <span className="absolute -inset-x-5 top-1/2 h-3 -translate-y-1/2 -rotate-12 rounded-[50%] border-2 border-sky-200/60" />
          </div>
        </div>
      )}

      {/* Little rocket drifting across */}
      {showRocket && (
        <svg
          viewBox="0 0 64 64"
          className="absolute right-[10%] top-[22%] hidden h-12 w-12 sm:block animate-rocket-float"
        >
          <g transform="rotate(45 32 32)">
            <path d="M32 4c9 8 13 20 13 32H19c0-12 4-24 13-32z" fill="#c4b5fd" />
            <circle cx="32" cy="24" r="6" fill="#fbbf24" stroke="#7c3aed" strokeWidth="3" />
            <path d="M19 36l-8 10h10zM45 36l8 10H43z" fill="#ef4444" />
            <path d="M26 46h12l-6 14z" fill="#f97316" className="animate-rocket-flame" />
          </g>
        </svg>
      )}
    </div>
  );
}
