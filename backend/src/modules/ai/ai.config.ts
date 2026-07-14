import { env } from '../../config/env.js';

/**
 * Every tunable AI setting lives here, sourced from environment variables.
 * Nothing in the pipeline or providers should read process.env or hardcode a
 * model name/threshold/retry count directly — this is the single place that changes.
 */
export const aiConfig = {
  activeProvider: env.AI_VISION_PROVIDER,

  gemini: {
    apiKey: env.GEMINI_API_KEY,
    model: env.AI_GEMINI_MODEL,
  },
  claude: {
    apiKey: env.ANTHROPIC_API_KEY,
    model: env.AI_CLAUDE_MODEL,
  },
  openai: {
    apiKey: env.OPENAI_API_KEY,
    model: env.AI_OPENAI_MODEL,
  },

  temperature: env.AI_TEMPERATURE,
  timeoutMs: env.AI_TIMEOUT_MS,
  retryCount: env.AI_RETRY_COUNT,

  minImageQualityScore: env.AI_MIN_IMAGE_QUALITY_SCORE,
  lowConfidenceThreshold: env.AI_LOW_CONFIDENCE_THRESHOLD,
} as const;
