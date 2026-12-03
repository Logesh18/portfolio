"use client";

import React from "react";
import { SpaceFx } from "@/components/ui/space-fx";

/**
 * Layered landscape scene for the "nature" template.
 * Light mode = bright morning valley; dark mode = calm starry night.
 * Pure SVG + CSS, no images, pointer-events disabled.
 */
const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 37.3) % 100,
  top: (i * 17.9) % 55,
  size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 1.8 : 1.2,
  delay: (i % 7) * 0.6,
}));

export function NatureBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden animate-in fade-in duration-700">
      {/* Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-50 to-emerald-50 dark:from-[#070b1f] dark:via-[#0d1633] dark:to-[#0b1f2a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(253,186,116,0.45),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_80%_0%,rgba(129,140,248,0.22),transparent_55%)]" />

      {/* Sun (light) / Moon (dark) */}
      <div className="absolute -right-6 top-[3%] h-20 w-20 opacity-70 sm:opacity-100 sm:right-[12%] sm:top-[9%] sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 shadow-[0_0_120px_40px_rgba(251,191,36,0.45)] dark:hidden animate-pulse-slow" />
      <div className="absolute -right-6 top-[3%] hidden h-16 w-16 opacity-60 sm:opacity-100 sm:right-[12%] sm:top-[9%] sm:h-24 sm:w-24 rounded-full bg-gradient-to-br from-slate-100 to-indigo-200 shadow-[0_0_90px_20px_rgba(199,210,254,0.35)] dark:block">
        <span className="absolute left-4 top-5 h-4 w-4 rounded-full bg-indigo-300/50" />
        <span className="absolute left-11 top-11 h-3 w-3 rounded-full bg-indigo-300/40" />
      </div>

      {/* Stars (dark only) */}
      <div className="absolute inset-0 hidden dark:block">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-nature-twinkle"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>

      {/* Night only: shooting stars + a small rocket (the moon already plays the planet role) */}
      <div className="hidden dark:block">
        <SpaceFx showPlanet={false} />
      </div>

      {/* Clouds (light) / mist (dark) */}
      <div className="absolute top-[14%] left-0 h-16 w-56 rounded-full bg-white/80 blur-md animate-nature-cloud dark:bg-indigo-200/5" />
      <div className="absolute top-[24%] left-0 h-12 w-40 rounded-full bg-white/70 blur-md animate-nature-cloud-slow dark:bg-indigo-200/5" />
      <div className="absolute top-[8%] left-0 h-10 w-32 rounded-full bg-white/60 blur-sm animate-nature-cloud-slower dark:bg-indigo-200/5" />

      {/* Birds (light only) */}
      <svg className="absolute left-[18%] top-[18%] h-6 w-16 text-slate-500/60 dark:hidden animate-float-subtle" viewBox="0 0 64 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M2 12 Q8 4 14 12 Q20 4 26 12" />
        <path d="M38 8 Q42 3 46 8 Q50 3 54 8" />
      </svg>

      {/* Landscape layers */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[46vh] min-h-[260px]"
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
      >
        {/* Far mountains */}
        <path
          className="fill-sky-300/60 dark:fill-indigo-950/80"
          d="M0 250 L120 170 L230 230 L360 120 L500 220 L620 150 L760 240 L900 110 L1040 210 L1160 140 L1300 220 L1440 160 L1440 480 L0 480 Z"
        />
        {/* Snow caps (light) */}
        <path className="fill-white/70 dark:fill-indigo-200/10" d="M360 120 L330 147 L352 140 L372 152 L392 140 Z M900 110 L870 138 L893 131 L913 143 L932 134 Z" />
        {/* Mid hills */}
        <path
          className="fill-emerald-300/70 dark:fill-[#0f2b35]"
          d="M0 320 C160 250 300 300 440 270 C600 235 720 310 880 280 C1040 250 1180 300 1300 270 C1380 252 1420 262 1440 268 L1440 480 L0 480 Z"
        />
        {/* Pine trees */}
        <g className="fill-emerald-600/70 dark:fill-[#0b3b3a]">
          {[90, 140, 180, 560, 610, 1010, 1060, 1110, 1330, 1380].map((x, i) => (
            <path key={x} d={`M${x} ${300 - (i % 3) * 8} l14 34 h-8 l12 26 h-36 l12 -26 h-8 z`} />
          ))}
        </g>
        {/* Near meadow */}
        <path
          className="fill-emerald-400/80 dark:fill-[#0d2f2a]"
          d="M0 390 C200 340 380 380 560 360 C760 338 940 392 1120 370 C1280 350 1380 365 1440 372 L1440 480 L0 480 Z"
        />
        {/* River */}
        <path
          className="fill-sky-300/70 dark:fill-indigo-400/20"
          d="M640 480 C680 440 760 430 820 405 C860 388 920 380 980 372 C930 392 880 404 850 420 C800 445 760 455 740 480 Z"
        />
        {/* Flowers (light) / fireflies (dark) */}
        <g className="fill-amber-300 dark:fill-yellow-200/80">
          {[120, 260, 420, 1180, 1300, 1390, 330, 1240].map((x, i) => (
            <circle key={x} cx={x} cy={420 + (i % 3) * 14} r={i % 2 ? 3 : 4} className="animate-nature-twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
        </g>
        <g className="fill-rose-400 dark:fill-transparent">
          {[180, 360, 1220, 1350].map((x, i) => (
            <circle key={x} cx={x} cy={438 + (i % 2) * 10} r="3.5" />
          ))}
        </g>
      </svg>

      {/* Readability veil so content stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/35 to-white/55 dark:from-transparent dark:via-slate-950/30 dark:to-slate-950/55" />
    </div>
  );
}
