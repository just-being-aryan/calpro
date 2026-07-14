import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth-guard.js';
import { validateBody } from '../../middlewares/validate-request.js';
import { logMealSchema, updateMealSchema, lookupNutritionSchema } from './meals.validation.js';
import {
  logMealHandler,
  getTodayMealsHandler,
  getMealHandler,
  updateMealHandler,
  deleteMealHandler,
  lookupNutritionHandler,
} from './meals.controller.js';

export const mealsRouter = Router();

mealsRouter.post('/', requireAuth, validateBody(logMealSchema), logMealHandler);
mealsRouter.get('/today', requireAuth, getTodayMealsHandler);
mealsRouter.post(
  '/lookup-nutrition',
  requireAuth,
  validateBody(lookupNutritionSchema),
  lookupNutritionHandler,
);
mealsRouter.get('/:id', requireAuth, getMealHandler);
mealsRouter.patch('/:id', requireAuth, validateBody(updateMealSchema), updateMealHandler);
mealsRouter.delete('/:id', requireAuth, deleteMealHandler);
