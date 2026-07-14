import { env } from '../../config/env.js';

/**
 * Every tunable nutrition-import setting lives here, sourced from environment
 * variables — mirrors modules/ai/ai.config.ts's single-source-of-config approach.
 */
export const nutritionConfig = {
  usda: {
    apiKey: env.USDA_API_KEY,
    baseUrl: env.USDA_API_BASE_URL,
  },
} as const;
