"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Menu,
  Moon,
  Sun,
  X,
  Sparkles,
} from "lucide-react";
import { useTheme } from "./theme-provider";
import { useTemplate } from "./template-provider";
import { TemplateSwitcher } from "./template-switcher";
import { cn } from "@/lib/utils/cn";

const NAV_ITEMS = [
  { label: "Overview", href: "/" },
  { label: "Projects (13)", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About & Credentials", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SHOWCASE_NAV_ITEMS = [
  { label: "Overview", targetId: "showcase-overview", fallbackHref: "/" },
  { label: "Experience", targetId: "showcase-experience", fallbackHref: "/#showcase-experience" },
  { label: "Projects (13)", targetId: "showcase-projects", fallbackHref: "/#showcase-projects" },
  { label: "Skills", targetId: "showcase-skills", fallbackHref: "/#showcase-skills" },
  { label: "Credentials", targetId: "showcase-credentials", fallbackHref: "/#showcase-credentials" },
  { label: "Contact", targetId: "showcase-contact", fallbackHref: "/#showcase-contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { template } = useTemplate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("showcase-overview");

  // Track active section when showcase template is in single-page mode on "/"
  React.useEffect(() => {
    if (pathname !== "/" || template !== "showcase" || typeof window === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 }
    );

    SHOWCASE_NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.targetId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname, template]);

  const handleShowcaseNavClick = (e: React.MouseEvent, targetId: string) => {
    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", `#${targetId}`);
        }
      }
      setMobileMenuOpen(false);
    }
  };

  const openAssistant = () => {
    window.dispatchEvent(new CustomEvent("open-portfolio-assistant"));
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md transition-colors">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md group"
        >
          {/* Avatar Portrait Thumbnail */}
          <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-border/80 bg-muted shadow-xs group-hover:border-blue-500/50 group-hover:scale-105 transition-all">
            <img
              src="/images/logesh.jpg"
              alt="Logesh T"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight leading-none group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Logesh T
            </span>
            <span className="font-mono text-[11px] text-muted-foreground mt-0.5">
              Software Engineer L2
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {template === "showcase"
            ? SHOWCASE_NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === "/"
                    ? activeSection === item.targetId
                    : false;
                return (
                  <Link
                    key={item.targetId}
                    href={item.fallbackHref}
                    onClick={(e) => handleShowcaseNavClick(e, item.targetId)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      isActive
                        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold border border-blue-500/30"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })
            : NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href) && !item.href.includes("#");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
        </nav>

        {/* Right Actions: Template Switcher, Ask AI, Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Template Switcher in Navbar */}
          <div className="hidden sm:block">
            <TemplateSwitcher variant="navbar" />
          </div>

          {/* Ask AI Assistant */}
          <button
            type="button"
            onClick={openAssistant}
            aria-label="Ask AI Assistant"
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Bot className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
            <span className="hidden md:inline">Ask AI</span>
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground lg:hidden hover:text-foreground"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-card px-4 py-4 lg:hidden animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-1">
            {template === "showcase"
              ? SHOWCASE_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.targetId}
                    href={item.fallbackHref}
                    onClick={(e) => handleShowcaseNavClick(e, item.targetId)}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      activeSection === item.targetId
                        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                ))
              : NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-border flex flex-col gap-2">
            <span className="text-[11px] font-mono text-muted-foreground">Select Template Layout:</span>
            <TemplateSwitcher variant="pill" className="w-full justify-between" />
          </div>
        </div>
      )}
    </header>
  );
}
