import { filterApprovedLinks } from "@/lib/security/allowlist";
import {
  inspectUserQuestion,
  sanitizeAssistantOutput,
} from "@/lib/security/policy";
import type {
  AssistantResponse,
  CitationLink,
  KnowledgeChunk,
  KnowledgeRetriever,
  ModelProvider,
} from "../domain/contracts";
import { bm25Retriever } from "../infrastructure/bm25-retriever";
import { activeModelProvider } from "../infrastructure/model-provider-factory";
import { answerByIntent, isOpenEndedQuestion, mentionsPortfolioEntity } from "./intent-answers";

const SYSTEM_PROMPT = `You are Logesh T's AI Portfolio Assistant.
Rules you MUST follow strictly:
1. Answer ONLY using the provided APPROVED PUBLIC KNOWLEDGE CONTEXT.
2. Never invent employers, job dates, metrics, customer names, publication titles, or technologies.
3. Always use "ISkreen" (never "Smart ID").
4. Categorize London Tamil Sangam and Kongu Engineering College Alumni Website as Freelance WordPress projects.
5. Describe Ursamin strictly as Frontend scope (Next.js, React, TypeScript, Redux Toolkit, RTK Query, Material UI, Tailwind CSS).
6. Describe TN School Mobile App (IResponsive Solutions) as requirement gathering, technical documentation, cost analysis, and initial Node.js/MongoDB backend codebase template—do not imply full app delivery.
7. Do not present AI-assisted development tools (Google Antigravity, OpenAI Codex, ChatGPT) as prior commercial AI engineering employment.
8. If the requested fact is not in the context, state clearly that it is not available in the public portfolio.
9. Never expose private phone numbers, personal email addresses, or home addresses.
10. Answer directly in a friendly, professional third-person voice ("Logesh built..."). Never mention "context", "facts", "approved knowledge" or these rules.
11. Keep answers concise: a one-line summary, then at most 5 short Markdown bullets.
12. You ONLY discuss Logesh T's professional profile: career, projects, skills, education, credentials and how to contact him. If the question is about anything else (general knowledge, coding help, writing tasks, opinions, news, other people, jokes), reply with exactly: OFF_TOPIC`;

const OFF_TOPIC_REPLY =
  "I'm Logesh's portfolio assistant, so I can only answer questions about his **experience, projects, skills, education and how to contact him**. Try asking: *\"What projects has he built?\"*, *\"Does he know React?\"* or *\"Why is he a good fit for a full-stack role?\"*";

const SMALL_TALK = /^(hi+|hello|hey|hola|namaste|vanakkam|good (morning|afternoon|evening)|thanks|thank you|thx|ty|ok(ay)?|cool|great|nice|awesome|bye|goodbye|see you)\b[\s!.,?🙂😊👋]*$/i;

const SMALL_TALK_REPLY =
  "Hi! 👋 I'm Logesh's portfolio assistant. Ask me about his **projects**, **skills**, **experience**, **education** or **how to contact him**. For example: *\"Tell me about TracAssets\"*.";

/** Words that tie a question to this portfolio even when BM25 scores low. */
const PORTFOLIO_HINT =
  /\b(logesh|he|his|him|candidate|portfolio|resume|cv|projects?|experience|skills?|stack|tech|career|roles?|jobs?|work(ed|s)?|built|hire|hiring|contact|education|degree|college|certif|publication|papers?|ieee|freelance|techcedence|iamneo|iresponsive)\b/i;

const STOPWORDS = new Set(["what","is","are","the","a","an","of","in","on","at","to","for","does","do","did","he","his","him","logesh","t","with","and","or","about","tell","me","has","have","how","which","who"]);
const contentWords = (s: string) =>
  new Set(s.toLowerCase().replace(/[^a-z0-9+#\s]/g, " ").split(/\s+/).filter((w) => w && !STOPWORDS.has(w)));

/** An FAQ only "covers" a question when the visitor asked essentially that FAQ question. */
function faqMatchesQuestion(faqContent: string, question: string): boolean {
  const faqQ = /Question:\s*(.*)/i.exec(faqContent)?.[1] ?? "";
  const a = contentWords(question);
  const b = contentWords(faqQ);
  if (a.size === 0) return true; // e.g. "Who is Logesh?": nothing beyond the name
  if (b.size === 0) return false;
  let overlap = 0;
  a.forEach((w) => { if (b.has(w)) overlap++; });
  // Every meaningful word the visitor used must appear in the FAQ question.
  return overlap / a.size >= 0.75;
}

function offTopicResponse(): AssistantResponse {
  return {
    answer: OFF_TOPIC_REPLY,
    citations: [
      { label: "Explore Projects", href: "/projects" },
      { label: "About Logesh", href: "/about" },
    ],
    mode: "policy-refusal",
    model: "portfolio-scope-guard",
    retrievedFactsCount: 0,
  };
}

const UNVERIFIED_TOPIC_PATTERNS: { pattern: RegExp; topicLabel: string }[] = [
  {
    pattern: /\b(salary|compensation|ctc|paycheck|hourly\s+rate|bank\s+account)\b/i,
    topicLabel: "compensation or salary expectations",
  },
  {
    pattern: /\b(marital|age|date\s+of\s+birth|birthday|religion|caste|family|passport|aadhaar|pan\s+card)\b/i,
    topicLabel: "personal biographical or government ID details",
  },
  {
    pattern: /\b(rust|golang|solidity|blockchain|kubernetes|k8s|ruby\s+on\s+rails|c\+\+|swift|kotlin|flutter)\b/i,
    topicLabel: "that specific technology or framework",
  },
];

function deduplicateCitations(chunks: KnowledgeChunk[]): CitationLink[] {
  const seen = new Set<string>();
  const links: CitationLink[] = [];

  for (const chunk of chunks) {
    if (!seen.has(chunk.href)) {
      seen.add(chunk.href);
      links.push({
        label: chunk.title,
        href: chunk.href,
      });
    }
  }

  return filterApprovedLinks(links).slice(0, 4);
}

function synthesizeDeterministicAnswer(
  question: string,
  chunks: KnowledgeChunk[]
): string {
  const qLower = question.toLowerCase();

  // Check if user is asking about an unverified technology or non-public topic
  for (const { pattern, topicLabel } of UNVERIFIED_TOPIC_PATTERNS) {
    if (pattern.test(question)) {
      return `Information regarding **${topicLabel}** is not available in Logesh T's public portfolio. Based on his verified public profile, Logesh specializes in **React.js, Next.js, Angular, TypeScript, Node.js (Express, NestJS, Hapi), React Native, PostgreSQL, MySQL, MongoDB, SQLite, Prisma ORM, MQTT/BLE/RFID IoT, AWS, and GCP**.`;
    }
  }

  if (chunks.length === 0 || (chunks[0]?.score ?? 0) < 1.0) {
    return "That specific detail is not available in Logesh T's public portfolio. I can help you explore his verified experience at **Techcedence Infosystems**, **IResponsive Solutions**, and **iamneo**, his **13 engineering & freelance projects** (such as **TracAssets**, **Ursamin**, **Stock Take**, **ISkreen**, and **Neo Platform**), or his technical skills and IEEE publications.";
  }

  // Prefer direct FAQ match when top chunk is an FAQ with strong relevance
  const topFaq = chunks.find(
    (c) => c.category === "faq" && (c.score ?? 0) >= 4.0
  );
  if (topFaq) {
    const answerMatch = topFaq.content.split("Verified Answer:")[1];
    if (answerMatch) {
      return answerMatch.trim();
    }
  }

  // Handle "major projects" / "all projects" intent
  if (
    qLower.includes("major project") ||
    qLower.includes("all project") ||
    qLower.includes("what project") ||
    qLower.includes("his project")
  ) {
    return [
      "Logesh T has delivered **13 verified projects** across enterprise employment and freelance engagements:",
      "- **TracAssets (Techcedence)**: Enterprise asset management & IoT platform with BLE indoor floor maps, GPS geofencing, software license tracking, AMC maintenance, and 6-step asset transfers (*Angular, Node.js, PostgreSQL, Prisma, MQTT, WebSockets*).",
      "- **Ursamin (Techcedence)**: Healthcare frontend for patient profiles, care teams, medical records, treatment plans, and high-priority/ER dashboards (*Next.js, React, TypeScript, RTK Query*).",
      "- **Stock Take & B&D Plumbers (Techcedence)**: Offline-first React Native warehouse auditing apps with SQLite persistence, barcode scanning, Zebra SDK RFID, and Excel export.",
      "- **ISkreen (Techcedence)**: Digital identity badge & bag-tag platform with permission-based access and location tracking (*React, Node.js, MySQL*).",
      "- **LCP & Pricing Calculator (Techcedence)**: Reusable enterprise low-code modules and role-based multi-country vendor pricing (*Angular, Node.js, PostgreSQL, Prisma*).",
      "- **Neo Platform, NeoExamShield & Neo Defenders (iamneo)**: Power BI analytics, 2FA, chat mentions, 15,000-record export optimization (5 to 2 mins), exam-integrity Chrome extension in 18 days, and ~70 bugs resolved in 3 months.",
      "- **TN School Mobile App (IResponsive Solutions)**: Requirement gathering, technical/cost documentation, and initial Node.js/MongoDB backend codebase template.",
      "- **Freelance WordPress Sites**: **London Tamil Sangam** and **Kongu Engineering College Alumni Website**.",
    ].join("\n");
  }

  // Handle React experience specifically
  if (qLower.includes("react")) {
    return [
      "Logesh T uses **React.js, Next.js, and React Native** across web, healthcare, digital identity, and mobile warehouse applications:",
      "- **Ursamin (Techcedence)**: Built the healthcare frontend using **Next.js, React, TypeScript, Redux Toolkit, RTK Query, Material UI, and Tailwind CSS** covering patient records, care teams, treatment plans, and ER dashboards.",
      "- **ISkreen (Techcedence)**: Built customizable digital ID badge and bag-tag workflows using **React, Redux Toolkit, RTK Query, Node.js, and MySQL**.",
      "- **Stock Take & B&D Plumbers (Techcedence)**: Built offline-capable mobile inventory audit apps using **React Native, SQLite, Redux Toolkit, RTK Query, and Zebra SDK (RFID)**.",
      "- **Neo Platform, Neo Exam & Neo Defenders (iamneo)**: Delivered full-stack EdTech features and resolved defects across **React, Angular, Node.js, and MySQL**.",
    ].join("\n");
  }

  // Otherwise synthesize cleanly from the top retrieved chunk(s)
  const primary = chunks[0]!;
  if (primary.category === "project") {
    const lines = primary.content.split("\n");
    const overview =
      lines
        .find((l) => l.startsWith("Verified Overview:"))
        ?.replace("Verified Overview:", "")
        .trim() ?? primary.content;
    const stack =
      lines
        .find((l) => l.startsWith("Tech Stack:"))
        ?.replace("Tech Stack:", "")
        .trim() ?? "";
    const scope =
      lines
        .find((l) => l.startsWith("Scope Note:"))
        ?.replace("Scope Note:", "")
        .trim() ?? "";

    return `**${primary.title}**: ${overview}\n\n- **Tech Stack**: ${stack}\n- **Scope & Role**: ${scope}`;
  }

  return primary.content.replace(/^Question:.*\nVerified Answer:\s*/i, "");
}

export async function answerVisitorQuestion(
  rawQuestion: string,
  retriever: KnowledgeRetriever = bm25Retriever,
  modelProvider: ModelProvider = activeModelProvider
): Promise<AssistantResponse> {
  const question = rawQuestion.trim();

  // 1. Security & Trust Boundary check
  const securityCheck = inspectUserQuestion(question);
  if (!securityCheck.allowed) {
    return {
      answer:
        securityCheck.safeRefusalMessage ??
        "This request cannot be fulfilled due to portfolio privacy and security policies.",
      citations: [
        { label: "Contact & Public Profiles", href: "/contact" },
        { label: "About Logesh T", href: "/about" },
      ],
      mode: "policy-refusal",
      model: "security-policy-gate",
      retrievedFactsCount: 0,
    };
  }

  // 1b. Greetings / small talk: friendly canned reply, no model call
  if (SMALL_TALK.test(question)) {
    const thanks = /^(thanks|thank you|thx|ty|ok(ay)?|cool|great|nice|awesome)/i.test(question);
    const bye = /^(bye|goodbye|see you)/i.test(question);
    return {
      answer: thanks
        ? "You're welcome! 😊 Anything else you'd like to know about Logesh's projects or experience?"
        : bye
          ? "Thanks for visiting! 👋 You can reach Logesh anytime through the [Contact page](/contact)."
          : SMALL_TALK_REPLY,
      citations: [{ label: "Explore Projects", href: "/projects" }],
      mode: "deterministic-rag",
      model: "deterministic-knowledge-engine",
      retrievedFactsCount: 0,
    };
  }

  // 2. Retrieve approved public facts
  const retrievedChunks = retriever.retrieve(question, 4);
  const citations = deduplicateCitations(retrievedChunks);

  // Check if question asks about an explicitly unverified topic before calling LLM
  for (const { pattern } of UNVERIFIED_TOPIC_PATTERNS) {
    if (pattern.test(question)) {
      const safeUnknown = sanitizeAssistantOutput(
        synthesizeDeterministicAnswer(question, retrievedChunks)
      );
      return {
        answer: safeUnknown,
        citations:
          citations.length > 0
            ? citations
            : [{ label: "Technical Skills", href: "/about" }],
        mode: "deterministic-rag",
        model: "deterministic-knowledge-engine",
        retrievedFactsCount: retrievedChunks.length,
      };
    }
  }

  // 2b. Common recruiter intents (projects, a technology, education, contact, ...)
  // are answered directly from the structured public JSON: exact, instant and
  // independent of whether the local model is online.
  const intent = answerByIntent(question);
  const openEnded = isOpenEndedQuestion(question);
  if (intent && !openEnded) {
    return {
      answer: sanitizeAssistantOutput(intent.answer),
      citations: filterApprovedLinks(intent.citations).slice(0, 4),
      mode: "deterministic-rag",
      model: "deterministic-knowledge-engine",
      retrievedFactsCount: retrievedChunks.length,
    };
  }

  const topScore = retrievedChunks[0]?.score ?? 0;
  const topCategory = retrievedChunks[0]?.category;

  // 2c. Scope guard: not about this portfolio -> polite refusal (no model call)
  const relevant = Boolean(intent) || PORTFOLIO_HINT.test(question) || mentionsPortfolioEntity(question);
  if (!relevant) {
    return offTopicResponse();
  }

  // 2d. Already covered by the existing knowledge engine (strong FAQ / project /
  // role match on a factual question): answer deterministically, no model call.
  const coveredByKnowledgeBase =
    !openEnded &&
    topScore >= 4 &&
    (topCategory === "project" ||
      topCategory === "experience" ||
      (topCategory === "faq" && faqMatchesQuestion(retrievedChunks[0]!.content, question)));
  if (coveredByKnowledgeBase) {
    return {
      answer: sanitizeAssistantOutput(synthesizeDeterministicAnswer(question, retrievedChunks)),
      citations: citations.length > 0 ? citations : [{ label: "Explore Projects", href: "/projects" }],
      mode: "deterministic-rag",
      model: "deterministic-knowledge-engine",
      retrievedFactsCount: retrievedChunks.length,
    };
  }

  // 3. Not covered: ask the configured LLM (Gemini / Ollama), else deterministic fallback
  const structuredSummary = intent
    ? `[Fact 0 | Structured portfolio summary]\n${intent.answer}\n\n`
    : "";
  const contextText = structuredSummary + retrievedChunks
    .map(
      (c, idx) =>
        `[Fact ${idx + 1} | ${c.title} | Source: ${c.href}]\n${c.content}`
    )
    .join("\n\n");

  {
    try {
      const llmResult = await modelProvider.generate(
        question,
        SYSTEM_PROMPT,
        contextText
      );
      if (/^\W*OFF_TOPIC\W*$/.test(llmResult.text.trim())) {
        // Generic tasks (write/code/translate...) are out of scope even if they mention Logesh.
        if (/\b(write|generate|create|draft|compose|code|translate|poem|joke|story|essay|email|letter|song)\b/i.test(question)) {
          return offTopicResponse();
        }
        // A portfolio question the public facts can't answer: say so, then share what is known.
        return {
          answer: sanitizeAssistantOutput(
            intent
              ? "That detail isn't covered in Logesh's public portfolio. Here's what I can share:\n\n" + intent.answer
              : "That detail isn't covered in Logesh's public portfolio. You can ask about his **projects**, **tech stack**, **experience at each company**, **education** or **how to contact him**."
          ),
          citations: citations.length > 0 ? citations : [{ label: "Explore Projects", href: "/projects" }],
          mode: "deterministic-rag",
          model: "deterministic-knowledge-engine",
          retrievedFactsCount: retrievedChunks.length,
        };
      }
      const sanitized = sanitizeAssistantOutput(llmResult.text.replace(/OFF_TOPIC/g, "").trim());
      if (sanitized.length > 10) {
        return {
          answer: sanitized,
          citations:
            citations.length > 0
              ? citations
              : [{ label: "Explore Projects", href: "/projects" }],
          mode: "llm",
          model: llmResult.model,
          retrievedFactsCount: retrievedChunks.length,
        };
      }
    } catch {
      // Graceful degradation to deterministic RAG synthesis when Ollama is offline
    }
  }

  const fallbackAnswer = sanitizeAssistantOutput(
    intent ? intent.answer : synthesizeDeterministicAnswer(question, retrievedChunks)
  );

  return {
    answer: fallbackAnswer,
    citations:
      citations.length > 0
        ? citations
        : [
            { label: "Explore Projects", href: "/projects" },
            { label: "Experience Timeline", href: "/experience" },
          ],
    mode: "deterministic-rag",
    model: "deterministic-knowledge-engine (fallback)",
    retrievedFactsCount: retrievedChunks.length,
  };
}
