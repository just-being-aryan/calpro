import { z } from 'zod';

export const updateGoalsSchema = z.object({
  calorieGoal: z.number().int().positive().optional(),
  proteinGoal: z.number().int().positive().optional(),
  carbGoal: z.number().int().positive().optional(),
  fatGoal: z.number().int().positive().optional(),
});
