import type { CookingRichness, DetectedFood } from '../ai.types.js';

export interface ImageValidationResult {
  isValid: boolean;
  score: number;
  issues: string[];
}

export interface RecognizedFood {
  name: string;
  confidence: number;
}

export interface FoodRecognitionResult {
  foods: RecognizedFood[];
  hasAnyFood: boolean;
}

export interface PortionEstimationResult {
  portions: Array<{ name: string; portion: string }>;
}

export interface WeightEstimationResult {
  weights: Array<{ name: string; grams: number; confidence: number }>;
}

export interface CookingStyleResult {
  style: string;
  richness: CookingRichness;
  homemadeProbability: number;
  restaurantProbability: number;
  /** Deterministic multiplier the Macro Engine applies for oil/ghee-heavy cooking. */
  richnessMultiplier: number;
}

export interface IngredientDetectionResult {
  visibleIngredients: string[];
  hiddenIngredientProbability: number;
}

export interface ConfidenceBreakdown {
  imageQualityScore: number;
  averageFoodConfidence: number;
  averageWeightConfidence: number;
  providerConfidence: number;
  overallConfidence: number;
}

export interface StageInput {
  detectedFoods: DetectedFood[];
}
