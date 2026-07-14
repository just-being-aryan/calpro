import { httpClient } from '@/services/http-client';

export interface FoodMacroResult {
  name: string;
  matched: boolean;
  matchType: 'exact' | 'alias' | 'partial' | null;
  nutritionSource: string | null;
  nutritionLabel: string | null;
  weightGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number | null;
  per100g: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number | null;
  } | null;
}

export interface MealMacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface CookingStyleResult {
  style: string;
  richness: 'light' | 'normal' | 'rich' | 'very_rich';
  homemadeProbability: number;
  restaurantProbability: number;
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

export interface ProviderMetadata {
  provider: string;
  model: string;
  processingTimeMs: number;
}

export interface AnalyzeImageResult {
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

interface AnalyzeImageResponse {
  success: true;
  data: AnalyzeImageResult;
}

// Vision inference can take 20-30s per attempt and the backend retries on
// transient failures, so this call needs a longer timeout than the client default.
const ANALYSIS_TIMEOUT_MS = 60_000;

export async function analyzeMealImage(imageUrl: string): Promise<AnalyzeImageResult> {
  const response = await httpClient.post<AnalyzeImageResponse>(
    '/api/ai/analyze',
    { imageUrl },
    { timeout: ANALYSIS_TIMEOUT_MS },
  );
  return response.data.data;
}
