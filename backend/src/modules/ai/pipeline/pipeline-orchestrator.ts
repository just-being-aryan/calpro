import { aiConfig } from '../ai.config.js';
import { getActiveVisionProvider } from '../providers/provider-registry.js';
import { matchFoodNutrition } from '../../nutrition/nutrition-matcher.service.js';
import { ImageValidator } from './image-validator.js';
import { FoodRecognizer } from './food-recognizer.js';
import { PortionEstimator } from './portion-estimator.js';
import { WeightEstimator } from './weight-estimator.js';
import { CookingStyleDetector } from './cooking-style-detector.js';
import { IngredientDetector } from './ingredient-detector.js';
import { ConfidenceEngine } from './confidence-engine.js';
import {
  calculateFoodMacros,
  sumMealMacros,
  type FoodMacroResult,
  type MealMacroTotals,
} from './macro-engine.js';
import { withRetry, withTimeout } from './retry.js';
import type { ProviderMetadata } from '../ai.types.js';
import type {
  ConfidenceBreakdown,
  CookingStyleResult,
  IngredientDetectionResult,
} from './pipeline.types.js';

export interface PipelineResult {
  status: 'ok' | 'low_quality_image' | 'no_food_detected';
  issues: string[];
  clarificationRecommendation: string | null;
  foods: FoodMacroResult[];
  totals: MealMacroTotals;
  cookingStyle: CookingStyleResult | null;
  ingredients: IngredientDetectionResult | null;
  confidence: ConfidenceBreakdown | null;
  providerMetadata: ProviderMetadata | null;
}

const imageValidator = new ImageValidator();
const foodRecognizer = new FoodRecognizer();
const portionEstimator = new PortionEstimator();
const weightEstimator = new WeightEstimator();
const cookingStyleDetector = new CookingStyleDetector();
const ingredientDetector = new IngredientDetector();
const confidenceEngine = new ConfidenceEngine();

export class PipelineOrchestrator {
  async analyze(imageUrl: string): Promise<PipelineResult> {
    const provider = getActiveVisionProvider();

    const quickCheck = await provider.validateImage(imageUrl);
    if (!quickCheck.isValid) {
      return emptyResult('low_quality_image', quickCheck.issues);
    }

    const analysis = await withRetry(
      () => withTimeout(provider.analyzeFood(imageUrl), aiConfig.timeoutMs, 'Vision analysis'),
      aiConfig.retryCount,
    );

    const imageValidation = imageValidator.validate(analysis.imageQuality);
    if (!imageValidation.isValid) {
      return emptyResult('low_quality_image', imageValidation.issues, analysis.providerMetadata);
    }

    const recognition = foodRecognizer.recognize(analysis.detectedFoods);
    if (!recognition.hasAnyFood) {
      return emptyResult('no_food_detected', ['no_food_detected'], analysis.providerMetadata);
    }

    portionEstimator.estimate(analysis.detectedFoods);
    const weightEstimation = weightEstimator.estimate(analysis.detectedFoods);
    const cookingStyle = cookingStyleDetector.detect(analysis.cookingStyle);
    const ingredients = ingredientDetector.detect(analysis.ingredients);

    const foods = await Promise.all(
      analysis.detectedFoods.map(async (food) => {
        const weight = weightEstimation.weights.find((w) => w.name === food.name);
        const match = await matchFoodNutrition(food.name);

        return calculateFoodMacros(
          food.name,
          weight?.grams ?? food.estimatedWeightGrams,
          cookingStyle.richnessMultiplier,
          match,
        );
      }),
    );

    const confidence = confidenceEngine.combine(
      analysis.imageQuality,
      analysis.detectedFoods,
      weightEstimation,
      analysis.overallConfidence,
    );

    return {
      status: 'ok',
      issues: [],
      clarificationRecommendation: analysis.clarificationRecommendation,
      foods,
      totals: sumMealMacros(foods),
      cookingStyle,
      ingredients,
      confidence,
      providerMetadata: analysis.providerMetadata,
    };
  }
}

function emptyResult(
  status: PipelineResult['status'],
  issues: string[],
  providerMetadata: ProviderMetadata | null = null,
): PipelineResult {
  return {
    status,
    issues,
    clarificationRecommendation: null,
    foods: [],
    totals: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    cookingStyle: null,
    ingredients: null,
    confidence: null,
    providerMetadata,
  };
}
