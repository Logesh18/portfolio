"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LayoutBackground } from "./layout-background";

export type PortfolioTemplate = "nature" | "showcase" | "bento" | "minimal" | "cyber" | "gamified";

interface TemplateOption {
  id: PortfolioTemplate;
  name: string;
  tagline: string;
  badge: string;
}

export const TEMPLATE_OPTIONS: TemplateOption[] = [
  {
    id: "nature",
    name: "Nature Professional",
    tagline: "Clean, colourful landscape theme: career at a glance, light & dark",
    badge: "🌿 Recommended",
  },
  {
    id: "showcase",
    name: "Showcase Timeline",
    tagline: "Colorful single-page journey, instant popups & complete timeline",
    badge: "✨ Interactive Showcase",
  },
  {
    id: "bento",
    name: "Modern Bento",
    tagline: "Vibrant visual cards, glassmorphic accents & interactive spotlight",
    badge: "✦ Bento Grid",
  },
  {
    id: "minimal",
    name: "Executive Clean",
    tagline: "Editorial typography, streamlined architecture & clean timelines",
    badge: "❖ Minimalist",
  },
  {
    id: "cyber",
    name: "Cyber Terminal",
    tagline: "High-tech telemetry, neon accents & engineering matrix layout",
    badge: "⚡ Cyber Tech",
  },
  {
    id: "gamified",
    name: "Arcade Quest",
    tagline: "RPG character HUD, quest realms, boss achievements & XP progression",
    badge: "🎮 Gamified Quest",
  },
];

interface TemplateContextType {
  template: PortfolioTemplate;
  setTemplate: (template: PortfolioTemplate) => void;
  options: TemplateOption[];
}

const TemplateContext = createContext<TemplateContextType | undefined>(undefined);

export function TemplateProvider({ children }: { children: React.ReactNode }) {
  const [template, setTemplateState] = useState<PortfolioTemplate>("nature");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("logesh-portfolio-template") as PortfolioTemplate;
    if (saved && (saved === "nature" || saved === "showcase" || saved === "bento" || saved === "minimal" || saved === "cyber" || saved === "gamified")) {
      setTemplateState(saved);
    }
  }, []);

  const router = useRouter();
  const pathname = usePathname();

  const setTemplate = (newTemplate: PortfolioTemplate) => {
    setTemplateState(newTemplate);
    if (typeof window !== "undefined") {
      localStorage.setItem("logesh-portfolio-template", newTemplate);
      // Every layout switch starts from the home / overview page, at the top.
      if (pathname !== "/") {
        router.push("/");
      } else {
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
  };

  return (
    <TemplateContext.Provider value={{ template, setTemplate, options: TEMPLATE_OPTIONS }}>
      <div data-portfolio-template={mounted ? template : "nature"} className="relative w-full min-h-screen">
        {/* Render the scenery only once the saved layout is known, so returning
            visitors never see a flash of the default layout's background. */}
        {mounted && <LayoutBackground />}
        <div className="relative z-10 w-full flex flex-col min-h-screen">
          {children}
        </div>
      </div>
    </TemplateContext.Provider>
  );
}

export function useTemplate() {
  const context = useContext(TemplateContext);
  if (!context) {
    throw new Error("useTemplate must be used within a TemplateProvider");
  }
  return context;
}
