import { prisma } from '../../lib/prisma.js';

export interface NutritionMatch {
  foodId: string;
  foodName: string;
  matchType: 'exact' | 'alias' | 'partial';
  profile: {
    label: string;
    source: string;
    servingSizeGrams: number;
    caloriesPer100g: number;
    proteinPer100g: number;
    carbsPer100g: number;
    fatPer100g: number;
    fiberPer100g: number | null;
  };
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholeWordPhrase(haystack: string, phrase: string): boolean {
  return new RegExp(`\\b${escapeRegExp(phrase)}\\b`).test(haystack);
}

/**
 * Maps a detected food name to a verified nutrition profile. Tries an exact name
 * match first, then a known alias, then a substring match in either direction,
 * then a whole-word alias match (e.g. detected "Homemade Rice" contains the
 * known alias "rice" as a whole word, even though it isn't an exact match).
 * Returns null rather than guessing when nothing in the database is a reasonable
 * match — the caller (MacroEngine/orchestrator) decides how to handle that
 * (e.g. surface low confidence, ask the user, or fall back to a generic estimate).
 */
export async function matchFoodNutrition(detectedName: string): Promise<NutritionMatch | null> {
  const normalized = detectedName.trim().toLowerCase();

  const exact = await prisma.food.findFirst({
    where: { name: { equals: detectedName.trim(), mode: 'insensitive' } },
    include: { nutritionProfiles: { where: { isDefault: true }, take: 1 } },
  });

  if (exact?.nutritionProfiles[0]) {
    return toMatch(exact.id, exact.name, 'exact', exact.nutritionProfiles[0]);
  }

  const byAlias = await prisma.foodAlias.findFirst({
    where: { alias: normalized },
    include: { food: { include: { nutritionProfiles: { where: { isDefault: true }, take: 1 } } } },
  });

  if (byAlias?.food.nutritionProfiles[0]) {
    return toMatch(byAlias.food.id, byAlias.food.name, 'alias', byAlias.food.nutritionProfiles[0]);
  }

  const partial = await prisma.food.findFirst({
    where: { name: { contains: normalized, mode: 'insensitive' } },
    include: { nutritionProfiles: { where: { isDefault: true }, take: 1 } },
  });

  if (partial?.nutritionProfiles[0]) {
    return toMatch(partial.id, partial.name, 'partial', partial.nutritionProfiles[0]);
  }

  const allAliases = await prisma.foodAlias.findMany({
    include: { food: { include: { nutritionProfiles: { where: { isDefault: true }, take: 1 } } } },
  });

  const wholeWordMatches = allAliases
    .filter(
      (entry) =>
        entry.food.nutritionProfiles[0] && containsWholeWordPhrase(normalized, entry.alias),
    )
    .sort((a, b) => b.alias.length - a.alias.length);

  const bestWholeWordMatch = wholeWordMatches[0];
  if (bestWholeWordMatch?.food.nutritionProfiles[0]) {
    return toMatch(
      bestWholeWordMatch.food.id,
      bestWholeWordMatch.food.name,
      'partial',
      bestWholeWordMatch.food.nutritionProfiles[0],
    );
  }

  return null;
}

function toMatch(
  foodId: string,
  foodName: string,
  matchType: NutritionMatch['matchType'],
  profile: {
    label: string;
    source: string;
    servingSizeGrams: number;
    caloriesPer100g: number;
    proteinPer100g: number;
    carbsPer100g: number;
    fatPer100g: number;
    fiberPer100g: number | null;
  },
): NutritionMatch {
  return { foodId, foodName, matchType, profile };
}
