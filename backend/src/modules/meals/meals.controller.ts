import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../middlewares/auth-guard.js';
import * as mealsService from './meals.service.js';

export async function logMealHandler(req: AuthenticatedRequest, res: Response) {
  const meal = await mealsService.logMeal(req.user!.id, req.body);
  res.status(201).json({ success: true, data: meal });
}

export async function lookupNutritionHandler(req: AuthenticatedRequest, res: Response) {
  const { foodName, weightGrams } = req.body as { foodName: string; weightGrams: number };
  const result = await mealsService.lookupNutritionForManualEntry(foodName, weightGrams);
  res.status(200).json({ success: true, data: result });
}

export async function getTodayMealsHandler(req: AuthenticatedRequest, res: Response) {
  const meals = await mealsService.getTodayMeals(req.user!.id);
  const totals = mealsService.sumMeals(meals);
  res.status(200).json({ success: true, data: { meals, totals } });
}

export async function getMealHandler(req: AuthenticatedRequest, res: Response) {
  const meal = await mealsService.getMeal(req.user!.id, req.params.id as string);
  res.status(200).json({ success: true, data: meal });
}

export async function updateMealHandler(req: AuthenticatedRequest, res: Response) {
  const meal = await mealsService.updateMeal(req.user!.id, req.params.id as string, req.body);
  res.status(200).json({ success: true, data: meal });
}

export async function deleteMealHandler(req: AuthenticatedRequest, res: Response) {
  await mealsService.deleteMeal(req.user!.id, req.params.id as string);
  res.status(200).json({ success: true, data: null });
}
