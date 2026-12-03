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
  const aiProvider: AiProviderName =
    process.env.AI_PROVIDER === "openai-compatible" ? "openai-compatible" : "ollama";
  return {
    aiProvider,
    aiApiKey: process.env.AI_API_KEY || "",
    aiBaseUrl: process.env.AI_BASE_URL || "",
    aiModel: process.env.AI_MODEL || "gemini-2.5-flash",
    aiTimeoutMs: Number(process.env.AI_TIMEOUT_MS || 15000),
    ollamaBaseUrl: process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434",
    ollamaModel: process.env.OLLAMA_MODEL || "qwen3:1.7b",
    ollamaTimeoutMs: Number(process.env.OLLAMA_TIMEOUT_MS || 12000),
    rateLimitMaxRequests: Number(process.env.RATE_LIMIT_MAX || 20),
    rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60000),
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };
}
