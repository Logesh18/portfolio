import { getAppConfig } from "@/lib/config/env";
import type { ModelProvider } from "../domain/contracts";
import { ollamaProvider } from "./ollama-provider";
import { openAICompatibleProvider } from "./openai-compatible-provider";

/** Picks the LLM backend from server-side env (AI_PROVIDER). */
export function getActiveModelProvider(): ModelProvider {
  return getAppConfig().aiProvider === "openai-compatible" ? openAICompatibleProvider : ollamaProvider;
}

/** Delegating provider so callers keep a stable reference while env decides the backend. */
export const activeModelProvider: ModelProvider = {
  generate: (q, s, c) => getActiveModelProvider().generate(q, s, c),
  checkHealth: () => getActiveModelProvider().checkHealth(),
};
