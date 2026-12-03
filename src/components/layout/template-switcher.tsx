"use client";

import React, { useState } from "react";
import { Leaf, LayoutGrid, SlidersHorizontal, Sparkles, Terminal, Check, Gamepad2 } from "lucide-react";
import { useTemplate, TEMPLATE_OPTIONS, type PortfolioTemplate } from "./template-provider";
import { cn } from "@/lib/utils/cn";

interface TemplateSwitcherProps {
  variant?: "pill" | "navbar" | "dropdown" | "grid";
  className?: string;
  /** Called after a layout is picked (e.g. to close the mobile drawer). */
  onSelected?: () => void;
}

export function TemplateSwitcher({ variant = "pill", className = "", onSelected }: TemplateSwitcherProps) {
  const { template, setTemplate } = useTemplate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const getIcon = (id: PortfolioTemplate) => {
    switch (id) {
      case "nature":
        return <Leaf className="h-3.5 w-3.5 text-emerald-500" />;
      case "showcase":
        return <Sparkles className="h-3.5 w-3.5 text-amber-500" />;
      case "bento":
        return <LayoutGrid className="h-3.5 w-3.5" />;
      case "minimal":
        return <SlidersHorizontal className="h-3.5 w-3.5" />;
      case "cyber":
        return <Terminal className="h-3.5 w-3.5" />;
      case "gamified":
        return <Gamepad2 className="h-3.5 w-3.5" />;
    }
  };

  if (variant === "navbar") {
    return (
      <div className={cn("relative inline-block", className)}>
        <button
          type="button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card/80 px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-blue-500/50 hover:bg-muted/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Switch portfolio template layout"
          aria-expanded={dropdownOpen}
        >
          <span className="text-blue-600 dark:text-blue-400">{getIcon(template)}</span>
          <span className="hidden sm:inline whitespace-nowrap font-mono text-[11px]">
            <span className="hidden 2xl:inline text-muted-foreground">Layout: </span>
            {TEMPLATE_OPTIONS.find((o) => o.id === template)?.name ?? template}
          </span>
          <span className="text-[10px] text-muted-foreground">▼</span>
        </button>

        {dropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setDropdownOpen(false)}
            />
            <div className="absolute right-0 mt-2 z-50 w-56 rounded-xl border border-border bg-card p-1.5 shadow-xl backdrop-blur-lg animate-in fade-in zoom-in-95 duration-150">
              <div className="px-2.5 py-1.5 text-[11px] font-mono text-muted-foreground uppercase tracking-wider border-b border-border/60 mb-1">
                Select Layout Template
              </div>
              {TEMPLATE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setTemplate(opt.id);
                    setDropdownOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                    template === opt.id
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium"
                      : "text-foreground hover:bg-muted/70"
                  )}
                >
                  <span className="mt-0.5">{getIcon(opt.id)}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{opt.name}</span>
                      {template === opt.id && <Check className="h-3 w-3 text-blue-500" />}
                    </div>
                    <p className="text-[10px] text-muted-foreground line-clamp-1 mt-0.5">
                      {opt.tagline}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  // Grid variant (mobile / tablet drawer): every layout visible at once, no sideways scrolling
  if (variant === "grid") {
    return (
      <div className={cn("grid grid-cols-2 sm:grid-cols-3 gap-2", className)}>
        {TEMPLATE_OPTIONS.map((opt) => {
          const isActive = template === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setTemplate(opt.id);
                onSelected?.();
              }}
              aria-pressed={isActive}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all",
                isActive
                  ? "border-blue-500 bg-blue-600 text-white shadow-sm dark:bg-blue-500"
                  : "border-border bg-background/60 text-foreground hover:border-blue-500/50 hover:bg-muted/60"
              )}
            >
              <span className={isActive ? "text-white" : ""}>{getIcon(opt.id)}</span>
              <span className="leading-tight">{opt.name}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // Pill variant
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border/90 bg-card/90 p-1 shadow-sm backdrop-blur-md",
        className
      )}
    >
      <div className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground hidden sm:flex items-center gap-1 border-r border-border/60 mr-1">
        <Sparkles className="h-3 w-3 text-amber-500" />
        <span>Layout</span>
      </div>
      {TEMPLATE_OPTIONS.map((opt) => {
        const isActive = template === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => setTemplate(opt.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-200",
              isActive
                ? "bg-blue-600 text-white shadow-sm dark:bg-blue-500"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
            title={opt.tagline}
          >
            {getIcon(opt.id)}
            <span className="font-mono text-[11px]">{opt.name}</span>
          </button>
        );
      })}
    </div>
  );
}
