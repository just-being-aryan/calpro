import { z } from 'zod';

export const logMealSchema = z.object({
  foodName: z.string().min(1),
  imageUrl: z.string().url().optional(),
  source: z.enum(['SCANNED', 'MANUAL']).default('MANUAL'),
  weightGrams: z.number().positive(),
  calories: z.number().min(0),
  protein: z.number().min(0),
  carbs: z.number().min(0),
  fat: z.number().min(0),
  fiber: z.number().min(0).nullable().optional(),
  nutritionSource: z.string().nullable().optional(),
  confidence: z.number().min(0).max(1).nullable().optional(),
  loggedAt: z.string().datetime().optional(),
});

export const lookupNutritionSchema = z.object({
  foodName: z.string().min(1),
  weightGrams: z.number().positive(),
});

export const updateMealSchema = z.object({
  foodName: z.string().min(1).optional(),
  weightGrams: z.number().positive().optional(),
  calories: z.number().min(0).optional(),
  protein: z.number().min(0).optional(),
  carbs: z.number().min(0).optional(),
  fat: z.number().min(0).optional(),
  fiber: z.number().min(0).nullable().optional(),
});
