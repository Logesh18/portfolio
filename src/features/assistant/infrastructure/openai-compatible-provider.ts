import { getAppConfig } from "@/lib/config/env";
import type {
  ModelGenerationResult,
  ModelHealthStatus,
  ModelProvider,
} from "../domain/contracts";

/**
 * Cloud LLM provider for any OpenAI-compatible Chat Completions endpoint
 * (Google Gemini's /v1beta/openai, OpenAI, Groq, OpenRouter, Together, ...).
 *
 * SECURITY: the API key is read from server-only env (AI_API_KEY) at call time.
 * It is never logged, never returned in responses or errors, and never sent to
 * the browser. Do NOT rename it with a NEXT_PUBLIC_ prefix.
 */
export class OpenAICompatibleModelProvider implements ModelProvider {
  async generate(
    userQuestion: string,
    systemPrompt: string,
    contextText: string
  ): Promise<ModelGenerationResult> {
    const config = getAppConfig();
    if (!config.aiApiKey || !config.aiBaseUrl) {
      throw new Error("Cloud AI provider is not configured");
    }

    const response = await fetch(`${config.aiBaseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.aiApiKey}`,
      },
      body: JSON.stringify({
        model: config.aiModel,
        temperature: 0.2,
        max_tokens: 600,
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: `APPROVED PUBLIC KNOWLEDGE CONTEXT:\n${contextText}\n\nVISITOR QUESTION:\n${userQuestion}\n\nProvide a concise, factual answer grounded strictly in the approved context above. Use short Markdown bullet points where helpful.`,
          },
        ],
      }),
      signal: AbortSignal.timeout(config.aiTimeoutMs),
      cache: "no-store",
    });

    if (!response.ok) {
      // Status code only: never include the body (could echo request details).
      throw new Error(`Cloud AI provider returned HTTP ${response.status}`);
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
      model?: string;
    };

    const text = (data.choices?.[0]?.message?.content ?? "")
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .trim();

    if (!text) throw new Error("Empty response from cloud AI provider");

    return { text, model: data.model || config.aiModel, fromLiveModel: true };
  }

  async checkHealth(): Promise<ModelHealthStatus> {
    const config = getAppConfig();
    if (!config.aiApiKey || !config.aiBaseUrl) {
      return {
        healthy: false,
        model: config.aiModel,
        configured: false,
        message: "Cloud AI provider is not configured; deterministic grounded RAG engine is active.",
      };
    }
    const start = Date.now();
    try {
      // Tiny authenticated request; only the HTTP status is reported (never the key or body).
      const res = await fetch(`${config.aiBaseUrl.replace(/\/$/, "")}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.aiApiKey}` },
        body: JSON.stringify({ model: config.aiModel, max_tokens: 1, messages: [{ role: "user", content: "ping" }] }),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      return {
        healthy: res.ok,
        model: config.aiModel,
        configured: true,
        latencyMs: Date.now() - start,
        message: res.ok
          ? "Cloud AI provider is online."
          : `Cloud AI provider returned HTTP ${res.status}; deterministic fallback is active.`,
      };
    } catch {
      return {
        healthy: false,
        model: config.aiModel,
        configured: true,
        latencyMs: Date.now() - start,
        message: "Cloud AI provider is unreachable; deterministic fallback is active.",
      };
    }
  }
}

export const openAICompatibleProvider = new OpenAICompatibleModelProvider();
