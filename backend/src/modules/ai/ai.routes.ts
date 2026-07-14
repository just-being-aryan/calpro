import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth-guard.js';
import { validateBody } from '../../middlewares/validate-request.js';
import { analyzeImageSchema } from './ai.validation.js';
import { analyzeImageHandler } from './ai.controller.js';

export const aiRouter = Router();

aiRouter.post('/analyze', requireAuth, validateBody(analyzeImageSchema), analyzeImageHandler);
