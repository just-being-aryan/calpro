import type { NutritionMatch } from '../../nutrition/nutrition-matcher.service.js';

export interface FoodMacroResult {
  name: string;
  matched: boolean;
  matchType: NutritionMatch['matchType'] | null;
  nutritionSource: string | null;
  nutritionLabel: string | null;
  weightGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number | null;
  /**
   * Per-100g baseline from the matched profile — lets clients recompute macros
   * for a different portion size without another backend round trip. Null
   * when there was no nutrition match (nothing to scale from).
   */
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

const KCAL_PER_GRAM_FAT = 9;

/**
 * Pure, deterministic arithmetic — no AI involvement. Given a matched nutrition
 * profile (per 100g), an estimated weight, and a richness multiplier from
 * CookingStyleDetector, computes the food's macros. The richness multiplier is
 * applied to fat only (that's what "extra oil/ghee" actually is), then calories
 * are recomputed from the fat delta using the standard 9 kcal/g Atwater factor —
 * not applied uniformly to total calories, which would misattribute the effect to
 * protein/carbs that richness doesn't change.
 */
export function calculateFoodMacros(
  foodName: string,
  weightGrams: number,
  richnessMultiplier: number,
  match: NutritionMatch | null,
): FoodMacroResult {
  if (!match) {
    return {
      name: foodName,
      matched: false,
      matchType: null,
      nutritionSource: null,
      nutritionLabel: null,
      weightGrams,
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: null,
      per100g: null,
    };
  }

  const ratio = weightGrams / 100;
  const baseCalories = match.profile.caloriesPer100g * ratio;
  const baseFat = match.profile.fatPer100g * ratio;
  const protein = match.profile.proteinPer100g * ratio;
  const carbs = match.profile.carbsPer100g * ratio;
  const fiber = match.profile.fiberPer100g !== null ? match.profile.fiberPer100g * ratio : null;

  const adjustedFat = baseFat * richnessMultiplier;
  const fatDelta = adjustedFat - baseFat;
  const adjustedCalories = baseCalories + fatDelta * KCAL_PER_GRAM_FAT;

  return {
    name: foodName,
    matched: true,
    matchType: match.matchType,
    nutritionSource: match.profile.source,
    nutritionLabel: match.profile.label,
    weightGrams,
    calories: round(adjustedCalories),
    protein: round(protein),
    carbs: round(carbs),
    fat: round(adjustedFat),
    fiber: fiber !== null ? round(fiber) : null,
    per100g: {
      calories: match.profile.caloriesPer100g,
      protein: match.profile.proteinPer100g,
      carbs: match.profile.carbsPer100g,
      fat: match.profile.fatPer100g,
      fiber: match.profile.fiberPer100g,
    },
  };
}

export function sumMealMacros(foods: FoodMacroResult[]): MealMacroTotals {
  return foods.reduce(
    (totals, food) => ({
      calories: totals.calories + food.calories,
      protein: totals.protein + food.protein,
      carbs: totals.carbs + food.carbs,
      fat: totals.fat + food.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
