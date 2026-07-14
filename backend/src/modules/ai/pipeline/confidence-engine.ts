import type { DetectedFood, ImageQualityAssessment } from '../ai.types.js';
import type { ConfidenceBreakdown, WeightEstimationResult } from './pipeline.types.js';

/**
 * Weighted average across every stage that produced a confidence signal. Weights
 * reflect how much each factor matters to a trustworthy final estimate:
 * image quality and per-food recognition confidence matter most (garbage image or
 * misidentified food invalidates everything downstream); weight-estimation
 * confidence and the provider's own holistic self-assessment matter, but less,
 * since they only affect precision of an already-correct identification.
 */
const WEIGHTS = {
  imageQuality: 0.3,
  foodConfidence: 0.3,
  weightConfidence: 0.2,
  providerConfidence: 0.2,
} as const;

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export class ConfidenceEngine {
  combine(
    imageQuality: ImageQualityAssessment,
    detectedFoods: DetectedFood[],
    weightEstimation: WeightEstimationResult,
    providerConfidence: number,
  ): ConfidenceBreakdown {
    const averageFoodConfidence = average(detectedFoods.map((food) => food.confidence));
    const averageWeightConfidence = average(weightEstimation.weights.map((w) => w.confidence));

    const overallConfidence =
      imageQuality.score * WEIGHTS.imageQuality +
      averageFoodConfidence * WEIGHTS.foodConfidence +
      averageWeightConfidence * WEIGHTS.weightConfidence +
      providerConfidence * WEIGHTS.providerConfidence;

    return {
      imageQualityScore: imageQuality.score,
      averageFoodConfidence,
      averageWeightConfidence,
      providerConfidence,
      overallConfidence: Math.round(overallConfidence * 1000) / 1000,
    };
  }
}
