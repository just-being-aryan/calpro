import { prisma } from '../../lib/prisma.js';
import type { z } from 'zod';
import type { updateGoalsSchema } from './users.validation.js';

type UpdateGoalsInput = z.infer<typeof updateGoalsSchema>;

/**
 * General-population defaults shown until the user sets their own goals.
 * Not personalized — just a reasonable starting point (Phase 9/Profile will
 * let users tailor these to their body/activity level).
 */
const DEFAULT_GOALS = {
  calorieGoal: 2000,
  proteinGoal: 150,
  carbGoal: 250,
  fatGoal: 65,
} as const;

export async function getNutritionGoals(userId: string) {
  const preferences = await prisma.userPreferences.findUnique({ where: { userId } });

  return {
    calorieGoal: preferences?.calorieGoal ?? DEFAULT_GOALS.calorieGoal,
    proteinGoal: preferences?.proteinGoal ?? DEFAULT_GOALS.proteinGoal,
    carbGoal: preferences?.carbGoal ?? DEFAULT_GOALS.carbGoal,
    fatGoal: preferences?.fatGoal ?? DEFAULT_GOALS.fatGoal,
    isCustomized: preferences !== null && preferences.calorieGoal !== null,
  };
}

export async function updateNutritionGoals(userId: string, input: UpdateGoalsInput) {
  const preferences = await prisma.userPreferences.upsert({
    where: { userId },
    update: input,
    create: { userId, ...input },
  });

  return {
    calorieGoal: preferences.calorieGoal ?? DEFAULT_GOALS.calorieGoal,
    proteinGoal: preferences.proteinGoal ?? DEFAULT_GOALS.proteinGoal,
    carbGoal: preferences.carbGoal ?? DEFAULT_GOALS.carbGoal,
    fatGoal: preferences.fatGoal ?? DEFAULT_GOALS.fatGoal,
    isCustomized: true,
  };
}
