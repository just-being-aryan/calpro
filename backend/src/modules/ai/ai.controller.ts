import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../middlewares/auth-guard.js';
import { analyzeMealImage } from './ai.service.js';
import type { z } from 'zod';
import type { analyzeImageSchema } from './ai.validation.js';

type AnalyzeImageInput = z.infer<typeof analyzeImageSchema>;

export async function analyzeImageHandler(req: AuthenticatedRequest, res: Response) {
  const { imageUrl } = req.body as AnalyzeImageInput;
  const result = await analyzeMealImage(imageUrl);
  res.status(200).json({ success: true, data: result });
}
