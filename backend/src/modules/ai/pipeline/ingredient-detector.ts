import type { IngredientObservation } from '../ai.types.js';
import type { IngredientDetectionResult } from './pipeline.types.js';

export class IngredientDetector {
  detect(ingredients: IngredientObservation): IngredientDetectionResult {
    return {
      visibleIngredients: ingredients.visibleIngredients,
      hiddenIngredientProbability: ingredients.hiddenIngredientProbability,
    };
  }
}
