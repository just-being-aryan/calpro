import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth-guard.js';
import { validateBody } from '../../middlewares/validate-request.js';
import { updateGoalsSchema } from './users.validation.js';
import { getGoalsHandler, updateGoalsHandler } from './users.controller.js';

export const usersRouter = Router();

usersRouter.get('/goals', requireAuth, getGoalsHandler);
usersRouter.patch('/goals', requireAuth, validateBody(updateGoalsSchema), updateGoalsHandler);
