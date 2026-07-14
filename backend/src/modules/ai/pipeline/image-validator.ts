import { aiConfig } from '../ai.config.js';
import type { ImageQualityAssessment } from '../ai.types.js';
import type { ImageValidationResult } from './pipeline.types.js';

/**
 * Interprets the provider's image-quality observation against our own configured
 * threshold. Kept separate from the provider so the acceptance bar can be tuned
 * (or swapped for a locally-run quality classifier later) without touching any
 * VisionProvider implementation.
 */
export class ImageValidator {
  validate(quality: ImageQualityAssessment): ImageValidationResult {
    const isValid = quality.isValid && quality.score >= aiConfig.minImageQualityScore;

    return {
      isValid,
      score: quality.score,
      issues: quality.issues,
    };
  }
}
