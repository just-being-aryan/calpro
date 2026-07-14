import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../middlewares/auth-guard.js';
import * as usersService from './users.service.js';

export async function getGoalsHandler(req: AuthenticatedRequest, res: Response) {
  const goals = await usersService.getNutritionGoals(req.user!.id);
  res.status(200).json({ success: true, data: goals });
}

export async function updateGoalsHandler(req: AuthenticatedRequest, res: Response) {
  const goals = await usersService.updateNutritionGoals(req.user!.id, req.body);
  res.status(200).json({ success: true, data: goals });
}
