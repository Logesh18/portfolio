import { getPortfolioSnapshot } from "@/features/portfolio/application/queries";
import type { CitationLink } from "../domain/contracts";

/**
 * Deterministic, data-driven answers for the most common recruiter questions.
 * Everything is composed from src/content/public/*.json, so nothing is invented.
 * Returns null when the question is open-ended (retrieval / LLM handles it).
 */
export interface IntentAnswer {
  answer: string;
  citations: CitationLink[];
}

const norm = (s: string) => s.toLowerCase().replace(/\.js\b/g, "").replace(/[^a-z0-9+#\s]/g, " ").replace(/\s+/g, " ").trim();

/** Technologies we can match in a question, mapped to how they appear in project stacks. */
const TECH_ALIASES: { label: string; pattern: RegExp; stackMatch: (s: string) => boolean }[] = [
  { label: "React Native", pattern: /\breact[\s-]?native\b|\brn\b/, stackMatch: (s) => s === "react native" },
  { label: "React", pattern: /\breact(?:js| js)?\b(?![\s-]?native)/, stackMatch: (s) => s === "react" },
  { label: "Next.js", pattern: /\bnext(?:js| js)?\b/, stackMatch: (s) => s === "next" },
  { label: "Angular", pattern: /\bangular(?:js)?\b/, stackMatch: (s) => s.startsWith("angular") },
  { label: "Node.js", pattern: /\bnode(?:js| js)?\b/, stackMatch: (s) => s === "node" },
  { label: "Express", pattern: /\bexpress(?:js)?\b/, stackMatch: (s) => s.startsWith("express") },
  { label: "TypeScript", pattern: /\btypescript\b|\bts\b/, stackMatch: (s) => s === "typescript" },
  { label: "PostgreSQL", pattern: /\bpostgre(?:s|sql)?\b/, stackMatch: (s) => s.startsWith("postgre") },
  { label: "MySQL", pattern: /\bmysql\b/, stackMatch: (s) => s === "mysql" },
  { label: "MongoDB", pattern: /\bmongo(?:db)?\b/, stackMatch: (s) => s.startsWith("mongo") },
  { label: "SQLite", pattern: /\bsqlite\b/, stackMatch: (s) => s === "sqlite" },
  { label: "Prisma", pattern: /\bprisma\b/, stackMatch: (s) => s.startsWith("prisma") },
  { label: "Redux Toolkit / RTK Query", pattern: /\bredux\b|\brtk\b/, stackMatch: (s) => s.includes("redux") || s.includes("rtk") },
  { label: "Tailwind CSS", pattern: /\btailwind\b/, stackMatch: (s) => s.startsWith("tailwind") },
  { label: "Material UI", pattern: /\bmaterial ui\b|\bmui\b/, stackMatch: (s) => s === "material ui" },
  { label: "MQTT / WebSockets", pattern: /\bmqtt\b|\bwebsockets?\b|\breal[\s-]?time\b/, stackMatch: (s) => s === "mqtt" || s.startsWith("websocket") },
  { label: "AWS", pattern: /\baws\b|\blambda\b/, stackMatch: (s) => s.startsWith("aws") },
  { label: "GCP", pattern: /\bgcp\b|\bgoogle cloud\b/, stackMatch: (s) => s.startsWith("gcp") || s.includes("cloud run") },
  { label: "WordPress", pattern: /\bwordpress\b|\bwp\b/, stackMatch: (s) => s === "wordpress" },
  { label: "Docker", pattern: /\bdocker\b/, stackMatch: (s) => s === "docker" },
];

const shortEmployer = (e: string) => e.replace(/ Pvt\. Ltd\.?| Solutions/g, "").trim();

const GENERIC_TITLE_WORDS = new Set(["platform", "website", "mobile", "app", "calculator", "pricing", "college", "engineering", "alumni", "school", "exam", "code", "stock", "take", "london", "tamil", "kongu"]);

/** True when the question names something that exists in this portfolio (project, company, skill, domain). */
export function mentionsPortfolioEntity(rawQuestion: string): boolean {
  const q = ` ${norm(rawQuestion)} `;
  const { allProjects, experiences, skills } = getPortfolioSnapshot();
  const names = [
    ...allProjects.flatMap((p) => [
      p.title,
      p.slug.replace(/-/g, " "),
      // distinctive single words from titles, e.g. "NeoExamShield", "TracAssets"
      ...p.title.split(/[\s()/—-]+/).filter((w) => w.length >= 4 && !GENERIC_TITLE_WORDS.has(w.toLowerCase())),
    ]),
    ...experiences.map((e) => e.company.split(" ")[0]),
    ...skills.flatMap((g) => g.skills),
  ]
    .map((n) => norm(n))
    .filter((n) => n.length >= 3);
  return names.some((n) => q.includes(` ${n} `));
}

/** Evaluative / open-ended questions benefit from the LLM (with intent facts as extra context). */
export function isOpenEndedQuestion(rawQuestion: string): boolean {
  return /\b(why|fit|suitable|good for|strength|strengths|weakness|compare|comparison|explain|describe|summar|how did|how does|what makes|tell me more|stand out|impress|recommend)/i.test(rawQuestion);
}

export function answerByIntent(rawQuestion: string): IntentAnswer | null {
  const q = norm(rawQuestion);
  const snap = getPortfolioSnapshot();
  const { profile, allProjects, experiences, education, certifications, publications, skills } = snap;

  const mentionsProject = allProjects.find(
    (p) => q.includes(norm(p.title)) || q.includes(p.slug.replace(/-/g, " "))
  );

  // 1. Contact / hiring
  if (/\b(contact|reach|hire|hiring|email|connect|get in touch|available|availability|open to work|recruit)\b/.test(q)) {
    const links = profile.socialLinks.map((s) => `[${s.label}](${s.url})`).join(" · ");
    return {
      answer: `The best way to reach **${profile.name}** is through the [Contact page](/contact), which has his direct contact details and resume download. You can also connect on ${links}.`,
      citations: [{ label: "Contact", href: "/contact" }],
    };
  }

  // 2. Spoken languages
  if (/\b(languages?)\b/.test(q) && /\b(speak|spoken|communicat|fluent|talk)/.test(q)) {
    return {
      answer: `${profile.name} speaks **${profile.languages.join("** and **")}**.`,
      citations: [{ label: "About", href: "/about" }],
    };
  }

  // 3. Education (credentials/publications questions go to the richer FAQ answer)
  if (/\b(study|studied|college|university|degree|education|graduat|cgpa|school)\b/.test(q) && !/\b(certif|publication|paper|ieee)\b/.test(q)) {
    const edu = education
      .map((e) => `- **${e.degree}**, ${e.institution} (${e.period}) · ${e.score}`)
      .join("\n");
    return {
      answer: `${profile.name}'s education:\n${edu}\n\nDuring his degree he co-authored ${publications.length} IEEE conference papers.`,
      citations: [{ label: "Education & Credentials", href: "/about" }],
    };
  }

  // 4. Years of experience / career summary
  if (/\b(how many years|years of experience|how long|experience level|total experience)\b/.test(q)) {
    const roles = experiences
      .filter((e) => e.type === "full-time")
      .map((e) => `- **${e.role}**, ${e.company} (${e.period})`)
      .join("\n");
    return {
      answer: `${profile.name} has **${profile.experienceYears}** of professional experience:\n${roles}\n\nHe has also delivered freelance WordPress projects.`,
      citations: [{ label: "Experience", href: "/experience" }],
    };
  }

  // 5. Technology questions (only when no specific project is named)
  if (!mentionsProject) {
    const techs = TECH_ALIASES.filter((t) => t.pattern.test(q));
    if (techs.length > 0) {
      const sections = techs.map((t) => {
        const used = allProjects.filter((p) => p.stack.some((s) => t.stackMatch(norm(s))));
        if (used.length === 0) {
          const inSkills = skills.some((g) => g.skills.some((s) => t.stackMatch(norm(s))));
          return inSkills
            ? `**${t.label}**: listed in his skills, though no specific public project names it.`
            : `**${t.label}**: not mentioned in his public portfolio.`;
        }
        const list = used.map((p) => `${p.title} (${p.originType === "freelance" ? "Freelance" : shortEmployer(p.employer)})`).join(", ");
        return `**${t.label}**: used in ${used.length} project${used.length > 1 ? "s" : ""}: ${list}.`;
      });
      const cites = techs
        .flatMap((t) => allProjects.filter((p) => p.stack.some((s) => t.stackMatch(norm(s)))))
        .slice(0, 4)
        .map((p) => ({ label: p.title, href: `/projects/${p.slug}` }));
      return {
        answer: `Here is what ${profile.name.split(" ")[0]}'s portfolio shows:\n- ${sections.join("\n- ")}`,
        citations: cites.length ? cites : [{ label: "Skills", href: "/about" }],
      };
    }
  }

  // 5a. Industry / domain questions ("healthcare experience", "IoT work", ...)
  if (!mentionsProject) {
    const DOMAINS: { pattern: RegExp; label: string; match: (d: string) => boolean }[] = [
      { pattern: /\bhealth ?care\b|\bmedical\b|\bhospital\b|\bclinic/, label: "healthcare", match: (d) => d === "Healthcare" },
      { pattern: /\biot\b|\basset\b|\bble\b|\brfid\b|\bgps\b|\btelemetry\b/, label: "IoT & asset management", match: (d) => d === "Enterprise & Asset Management" || d === "Mobile & Warehouse IoT" },
      { pattern: /\bed ?tech\b|\beducation(al)? (platform|tech)|\bexam|\blearning\b|\bschool\b/, label: "EdTech", match: (d) => d === "EdTech & Cloud" },
      { pattern: /\bwarehouse\b|\binventory\b|\bstock\b|\boffline\b|\bmobile apps?\b/, label: "mobile & warehouse", match: (d) => d === "Mobile & Warehouse IoT" },
      { pattern: /\blow ?code\b|\bpricing\b/, label: "low-code & pricing", match: (d) => d === "Low-Code & Enterprise Pricing" },
      { pattern: /\bidentity\b|\bbadge\b|\baccess control\b/, label: "digital identity", match: (d) => d === "Digital Identity & Security" },
    ];
    const dom = DOMAINS.find((d) => d.pattern.test(q));
    if (dom) {
      const ps = allProjects.filter((p) => dom.match(p.domain));
      if (ps.length) {
        return {
          answer: `Yes. ${profile.name.split(" ")[0]}'s ${dom.label} work:\n${ps
            .map((p) => `- **${p.title}** (${p.originType === "freelance" ? "Freelance" : shortEmployer(p.employer)}): ${p.subtitle}. Stack: ${p.stack.slice(0, 5).join(", ")}.`)
            .join("\n")}`,
          citations: ps.slice(0, 4).map((p) => ({ label: p.title, href: `/projects/${p.slug}` })),
        };
      }
    }
  }

  // 5b. "Does he know X?" where X appears nowhere in the public portfolio
  const ask = q.match(/\b(?:know|knows|experience (?:with|in)|worked with|work with|familiar with|skilled in|good at|expert in)\s+([a-z0-9+#][a-z0-9+#.\s]{0,24})/);
  if (ask && !mentionsProject) {
    const STOP = /\b(and|or|for|at|in|on|with|the|a|an|his|he|is|does|do|any|some)\b.*$/;
    const term = ask[1].replace(/^(about|how to|how)\s+/, "").replace(STOP, "").trim();
    if (term.length >= 2) {
      const corpus = norm(
        [
          ...skills.flatMap((g) => [g.category, g.description, ...g.skills]),
          ...allProjects.flatMap((p) => [p.title, p.subtitle, p.domain, p.summary, ...p.stack, ...p.keyFeatures, ...p.contributions]),
        ].join(" ")
      );
      if (!new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(corpus)) {
        return {
          answer: `**${term}** isn't mentioned in ${profile.name}'s public portfolio. His verified core stack is **React, Next.js, Angular, TypeScript, Node.js, React Native, PostgreSQL, MySQL and MongoDB**, plus AWS/GCP serverless and IoT protocols (MQTT, BLE, RFID).`,
          citations: [{ label: "Skills", href: "/about" }],
        };
      }
    }
  }

  // 6. Freelance projects
  if (/\bfreelance\b|\bside projects?\b/.test(q)) {
    const free = allProjects.filter((p) => p.originType === "freelance");
    return {
      answer: `${profile.name} delivered ${free.length} freelance WordPress projects:\n${free
        .map((p) => `- **${p.title}**: ${p.summary}`)
        .join("\n")}`,
      citations: free.map((p) => ({ label: p.title, href: `/projects/${p.slug}` })),
    };
  }

  // 7. Project list
  if (!mentionsProject && /\b(projects?|built|build|worked on|portfolio|case stud)/.test(q)) {
    const byEmployer = new Map<string, typeof allProjects>();
    for (const p of allProjects) {
      const key = p.originType === "freelance" ? "Freelance" : shortEmployer(p.employer);
      byEmployer.set(key, [...(byEmployer.get(key) ?? []), p]);
    }
    const lines = [...byEmployer.entries()].map(
      ([emp, ps]) => `- **${emp}**: ${ps.map((p) => `${p.title} (${p.subtitle})`).join("; ")}`
    );
    return {
      answer: `${profile.name} has delivered **${allProjects.length} projects**:\n${lines.join("\n")}\n\nAsk about any of them by name for details.`,
      citations: [{ label: "All projects", href: "/projects" }],
    };
  }

  // 8. Certifications only (publications questions keep the FAQ answer with co-authors)
  if (/\bcertif/.test(q) && !/\b(publication|paper|ieee)\b/.test(q)) {
    return {
      answer: `Certifications:\n${certifications.map((c) => `- **${c.title}** (${c.issuer})`).join("\n")}`,
      citations: [{ label: "Credentials", href: "/about" }],
    };
  }

  return null;
}
