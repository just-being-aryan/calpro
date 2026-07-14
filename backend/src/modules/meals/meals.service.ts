import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../middlewares/error-handler.js';
import { matchFoodNutrition } from '../nutrition/nutrition-matcher.service.js';
import { calculateFoodMacros } from '../ai/pipeline/macro-engine.js';
import type { z } from 'zod';
import type { logMealSchema, updateMealSchema } from './meals.validation.js';

type LogMealInput = z.infer<typeof logMealSchema>;
type UpdateMealInput = z.infer<typeof updateMealSchema>;

/**
 * Reuses the same matcher + deterministic macro math the AI scan pipeline
 * uses (no richness adjustment here, since there's no detected cooking style
 * for a manually-typed food name) — so manual logging never fabricates a
 * calorie number the way a free-text guess would.
 */
export async function lookupNutritionForManualEntry(foodName: string, weightGrams: number) {
  const match = await matchFoodNutrition(foodName);
  return calculateFoodMacros(foodName, weightGrams, 1, match);
}

export async function logMeal(userId: string, input: LogMealInput) {
  return prisma.meal.create({
    data: {
      userId,
      foodName: input.foodName,
      imageUrl: input.imageUrl,
      source: input.source,
      weightGrams: input.weightGrams,
      calories: input.calories,
      protein: input.protein,
      carbs: input.carbs,
      fat: input.fat,
      fiber: input.fiber ?? null,
      nutritionSource: input.nutritionSource ?? null,
      confidence: input.confidence ?? null,
      loggedAt: input.loggedAt ? new Date(input.loggedAt) : new Date(),
    },
  });
}

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function endOfToday(): Date {
  const start = startOfToday();
  return new Date(start.getTime() + 24 * 60 * 60 * 1000);
}

export async function getTodayMeals(userId: string) {
  return prisma.meal.findMany({
    where: { userId, loggedAt: { gte: startOfToday(), lt: endOfToday() } },
    orderBy: { loggedAt: 'asc' },
  });
}

export function sumMeals(
  meals: { calories: number; protein: number; carbs: number; fat: number }[],
) {
  return meals.reduce(
    (totals, meal) => ({
      calories: totals.calories + meal.calories,
      protein: totals.protein + meal.protein,
      carbs: totals.carbs + meal.carbs,
      fat: totals.fat + meal.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

async function findOwnedMeal(userId: string, mealId: string) {
  const meal = await prisma.meal.findUnique({ where: { id: mealId } });

  if (!meal || meal.userId !== userId) {
    throw new AppError(404, 'Meal not found', 'MEAL_NOT_FOUND');
  }

  return meal;
}

export async function getMeal(userId: string, mealId: string) {
  return findOwnedMeal(userId, mealId);
}

export async function updateMeal(userId: string, mealId: string, input: UpdateMealInput) {
  await findOwnedMeal(userId, mealId);

  return prisma.meal.update({
    where: { id: mealId },
    data: input,
  });
}

export async function deleteMeal(userId: string, mealId: string) {
  await findOwnedMeal(userId, mealId);
  await prisma.meal.delete({ where: { id: mealId } });
}
