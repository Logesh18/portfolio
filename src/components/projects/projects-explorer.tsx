"use client";

import React, { useMemo, useState } from "react";
import { Filter, Search, X, Sparkles, Layers } from "lucide-react";
import { ProjectCard } from "./project-card";
import { usePortfolioModal } from "@/components/modals/modal-context";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

const DOMAIN_OPTIONS: ("All" | ProjectCategory)[] = [
  "All",
  "Enterprise & Asset Management",
  "Healthcare",
  "Low-Code & Enterprise Pricing",
  "Mobile & Warehouse IoT",
  "Digital Identity & Security",
  "EdTech & Cloud",
  "Freelance",
];

const TECH_OPTIONS = [
  "All",
  "React",
  "Next.js",
  "Angular",
  "Node.js",
  "TypeScript",
  "React Native",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "SQLite",
  "Prisma ORM",
  "MQTT",
  "WordPress",
];

interface ProjectsExplorerProps {
  projects: ProjectItem[];
}

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [selectedDomain, setSelectedDomain] = useState<"All" | ProjectCategory>("All");
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  let modalContext: ReturnType<typeof usePortfolioModal> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    modalContext = usePortfolioModal();
  } catch {
    modalContext = null;
  }

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (selectedDomain !== "All" && project.domain !== selectedDomain) {
        return false;
      }

      if (selectedTech !== "All") {
        const matchTech = project.stack.some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        );
        if (!matchTech) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = [
          project.title,
          project.subtitle,
          project.employer,
          project.domain,
          project.summary,
          ...project.stack,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [projects, selectedDomain, selectedTech, searchQuery]);

  const hasActiveFilters =
    selectedDomain !== "All" ||
    selectedTech !== "All" ||
    searchQuery.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-border/80 bg-card/90 backdrop-blur-md p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search
              className="h-4 w-4 text-muted-foreground absolute left-3.5 top-3"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 13 verified projects by title, stack, or keyword (e.g., BLE, Ursamin, ISkreen)..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-border bg-background/80 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedDomain("All");
                setSelectedTech("All");
                setSearchQuery("");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Domain Filters */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
            <Filter className="h-3.5 w-3.5 text-blue-500" />
            <span>Filter by Domain:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DOMAIN_OPTIONS.map((domain) => {
              const isSelected = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-sm"
                      : "border border-border/70 bg-background/70 text-muted-foreground hover:text-foreground hover:border-blue-500/40"
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology Stack Quick Filters */}
        <div className="space-y-2 pt-1 border-t border-border/60">
          <span className="text-xs font-mono text-muted-foreground block">
            Filter by Technology:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {TECH_OPTIONS.map((tech) => {
              const isSelected = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition-all ${
                    isSelected
                      ? "bg-foreground text-background font-semibold"
                      : "border border-border/70 bg-card text-muted-foreground hover:text-foreground hover:border-blue-500/40"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <span>
          Showing <strong className="text-foreground">{filteredProjects.length}</strong> of {projects.length} verified projects
        </span>
        <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
          ✦ Click any card or 'Read Case Study' to view full popup details
        </span>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center space-y-3">
          <p className="text-sm font-medium text-foreground">
            No projects match the selected domain or technology filters.
          </p>
          <p className="text-xs text-muted-foreground">
            Try resetting your filters or searching for terms like &quot;BLE&quot;, &quot;Angular&quot;, &quot;Next.js&quot;, or &quot;ISkreen&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDomain("All");
              setSelectedTech("All");
              setSearchQuery("");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpenModal={modalContext ? modalContext.openProjectModal : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
