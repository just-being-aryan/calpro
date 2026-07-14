import { aiConfig } from '../ai.config.js';
import type { VisionProvider } from '../ai.types.js';
import { GeminiVisionProvider } from './gemini-vision.provider.js';
import { ClaudeVisionProvider } from './claude-vision.provider.js';
import { OpenAiVisionProvider } from './openai-vision.provider.js';

/**
 * The only place in the application that knows provider names/classes exist.
 * Everything else (orchestrator, pipeline stages, controllers) depends only on
 * the VisionProvider interface returned here — adding a new provider means
 * writing one new class and adding one line to this map.
 */
const providers: Record<string, () => VisionProvider> = {
  gemini: () => new GeminiVisionProvider(),
  claude: () => new ClaudeVisionProvider(),
  openai: () => new OpenAiVisionProvider(),
};

let cachedProvider: VisionProvider | null = null;

export function getActiveVisionProvider(): VisionProvider {
  if (cachedProvider) return cachedProvider;

  const factory = providers[aiConfig.activeProvider];

  if (!factory) {
    throw new Error(`Unknown vision provider configured: "${aiConfig.activeProvider}"`);
  }

  cachedProvider = factory();
  return cachedProvider;
}
