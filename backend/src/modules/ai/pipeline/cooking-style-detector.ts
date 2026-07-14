import type { CookingRichness, CookingStyleAssessment } from '../ai.types.js';
import type { CookingStyleResult } from './pipeline.types.js';

/**
 * Documented heuristic, not an AI-fabricated number: richer/oilier cooking styles
 * mean more hidden oil/ghee than what's visible in the photo (per AI_PIPELINE.md's
 * "Invisible Information Principle"). The Macro Engine applies this multiplier to
 * the matched nutrition profile's fat/calories rather than guessing per-dish.
 */
const RICHNESS_FAT_MULTIPLIER: Record<CookingRichness, number> = {
  light: 0.85,
  normal: 1,
  rich: 1.2,
  very_rich: 1.45,
};

export class CookingStyleDetector {
  detect(cookingStyle: CookingStyleAssessment): CookingStyleResult {
    return {
      style: cookingStyle.style,
      richness: cookingStyle.richness,
      homemadeProbability: cookingStyle.homemadeProbability,
      restaurantProbability: cookingStyle.restaurantProbability,
      richnessMultiplier: RICHNESS_FAT_MULTIPLIER[cookingStyle.richness],
    };
  }
}
