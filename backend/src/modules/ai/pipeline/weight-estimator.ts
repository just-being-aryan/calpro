import type { DetectedFood } from '../ai.types.js';
import type { WeightEstimationResult } from './pipeline.types.js';

/**
 * Today: interprets Gemini's own weight observation from the single vision call.
 * Future: could be swapped for a depth-estimation model's output instead — nothing
 * else in the pipeline (NutritionMatcher, MacroEngine) needs to change, since they
 * only depend on this class's WeightEstimationResult output shape.
 */
export class WeightEstimator {
  estimate(detectedFoods: DetectedFood[]): WeightEstimationResult {
    return {
      weights: detectedFoods.map((food) => ({
        name: food.name,
        grams: food.estimatedWeightGrams,
        confidence: food.weightConfidence,
      })),
    };
  }
}
