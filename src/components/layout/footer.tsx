import React from "react";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { portfolioRepository } from "@/features/portfolio/infrastructure/json-portfolio-repository";

export function Footer() {
  const profile = portfolioRepository.getProfile();

  return (
    <footer className="border-t border-border bg-card/60 backdrop-blur-md mt-8 w-full pb-10 sm:pb-12">
      <div className="w-full px-4 py-6 sm:py-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-base font-semibold tracking-tight text-foreground">
              {profile.name}
            </p>
            <p className="text-xs font-mono text-muted-foreground">
              {profile.role} • {profile.currentEmployer}
            </p>
            <div className="space-y-1.5 pt-1 text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <a
                  href={`mailto:${profile.contactInfo.email}`}
                  className="hover:text-foreground transition-colors"
                >
                  {profile.contactInfo.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <a
                  href={`tel:${profile.contactInfo.phone.replace(/\s+/g, "")}`}
                  className="hover:text-foreground transition-colors"
                >
                  {profile.contactInfo.phone}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-0.5" />
                <span>{profile.contactInfo.address}</span>
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-1.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  All Projects (13)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/documents/Logesh_T_Resume.pdf"
                  download
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Resume (PDF)
                </a>
                <a
                  href="/documents/Logesh_T_CV.pdf"
                  download
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  CV (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Approved Public Profiles
            </p>
            <div className="flex flex-wrap gap-3">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-blue-500/40 transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3 text-muted-foreground" />
                </a>
              ))}
            </div>
            <div className="flex items-start gap-2 pt-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
              <span>
                AI Assistant Privacy Gate: personal contact details are restricted inside AI chat responses.
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-border/60 pt-4 flex flex-col items-center justify-center text-center gap-1 text-xs text-muted-foreground max-w-2xl mx-auto">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js App Router, TypeScript & Local RAG AI.
          </p>
          <p className="font-mono text-[11px] opacity-80">
            Model: Ollama Qwen3-class + Deterministic BM25 Grounding
          </p>
        </div>
      </div>
    </footer>
  );
}
