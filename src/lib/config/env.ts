export type AiProviderName = "ollama" | "openai-compatible";

export interface AppConfig {
  /** Which LLM backend to use. Server-only settings: never prefix with NEXT_PUBLIC_. */
  aiProvider: AiProviderName;
  aiApiKey: string;
  aiBaseUrl: string;
  aiModel: string;
  aiTimeoutMs: number;
  ollamaBaseUrl: string;
  ollamaModel: string;
  ollamaTimeoutMs: number;
  rateLimitMaxRequests: number;
  rateLimitWindowMs: number;
  siteUrl: string;
}

export function getAppConfig(): AppConfig {
  // Explicit AI_PROVIDER wins; otherwise a configured API key means "use the cloud provider".
  const aiProvider: AiProviderName =
    process.env.AI_PROVIDER === "ollama"
      ? "ollama"
      : process.env.AI_PROVIDER === "openai-compatible" || process.env.AI_API_KEY
        ? "openai-compatible"
        : "ollama";
  return {
    aiProvider,
    aiApiKey: process.env.AI_API_KEY || "",
    aiBaseUrl: process.env.AI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai",
    aiModel: process.env.AI_MODEL || "gemini-3.5-flash-lite",
    aiTimeoutMs: Number(process.env.AI_TIMEOUT_MS || 15000),
    ollamaBaseUrl: process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434",
    ollamaModel: process.env.OLLAMA_MODEL || "qwen3:1.7b",
    ollamaTimeoutMs: Number(process.env.OLLAMA_TIMEOUT_MS || 12000),
    rateLimitMaxRequests: Number(process.env.RATE_LIMIT_MAX || 20),
    rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60000),
    // On Vercel, fall back to the project's production domain (set automatically by Vercel).
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
      "http://localhost:3000",
  };
}
