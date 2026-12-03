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

const NATURE_NAV_ITEMS = [
  { label: "Home", targetId: "nature-overview", fallbackHref: "/" },
  { label: "Career", targetId: "nature-experience", fallbackHref: "/#nature-experience" },
  { label: "Projects", targetId: "nature-projects", fallbackHref: "/#nature-projects" },
  { label: "Skills", targetId: "nature-skills", fallbackHref: "/#nature-skills" },
  { label: "Credentials", targetId: "nature-credentials", fallbackHref: "/#nature-credentials" },
  { label: "Contact", targetId: "nature-contact", fallbackHref: "/#nature-contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { template } = useTemplate();
  const sectionNavItems =
    template === "showcase" ? SHOWCASE_NAV_ITEMS : template === "nature" ? NATURE_NAV_ITEMS : null;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  // While a click-triggered smooth scroll runs, keep the clicked item highlighted.
  const clickLockUntil = React.useRef(0);

  // Track the section in view from the scroll position. This works even when the
  // sections mount late (after the layout's loading skeleton), unlike a one-time observer.
  React.useEffect(() => {
    if (pathname !== "/" || !sectionNavItems || typeof window === "undefined") {
      return;
    }
    setActiveSection(sectionNavItems[0].targetId);

    let frame = 0;
    const compute = () => {
      frame = 0;
      if (Date.now() < clickLockUntil.current) return;
      const probe = 140; // just below the sticky navbar
      let current = sectionNavItems[0].targetId;
      for (const item of sectionNavItems) {
        const el = document.getElementById(item.targetId);
        if (el && el.getBoundingClientRect().top - probe <= 0) current = item.targetId;
      }
      // At the very bottom, the last (often short) section wins.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        const last = sectionNavItems[sectionNavItems.length - 1];
        if (document.getElementById(last.targetId)) current = last.targetId;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    compute();
    // Re-check shortly after mount, once the layout has replaced its skeleton.
    const settle = window.setTimeout(compute, 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(settle);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, template, sectionNavItems]);

  const handleShowcaseNavClick = (e: React.MouseEvent, targetId: string) => {
    if (pathname === "/") {
      e.preventDefault();
      setActiveSection(targetId);
      clickLockUntil.current = Date.now() + 900;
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

  // Close the mobile drawer when the route changes, on Escape, or when resized to desktop width.
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, template]);
  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileMenuOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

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
            <span className="whitespace-nowrap text-sm font-bold tracking-tight leading-none group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Logesh T
            </span>
            <span className="hidden min-[360px]:block whitespace-nowrap font-mono text-[11px] text-muted-foreground mt-0.5">
              Software Engineer L2
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-0.5 2xl:gap-1"
        >
          {sectionNavItems
            ? sectionNavItems.map((item) => {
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
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground xl:hidden hover:text-foreground"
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
        <div className="xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-border bg-card/95 backdrop-blur-md px-4 sm:px-6 py-4 shadow-xl animate-in slide-in-from-top-2 duration-150">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1">
            {sectionNavItems
              ? sectionNavItems.map((item) => (
                  <Link
                    key={item.targetId}
                    href={item.fallbackHref}
                    onClick={(e) => handleShowcaseNavClick(e, item.targetId)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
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
                    aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-border flex flex-col gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">Choose a layout</span>
            <TemplateSwitcher variant="grid" onSelected={() => setMobileMenuOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
