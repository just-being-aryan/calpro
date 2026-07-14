import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../middlewares/auth-guard.js';
import { AppError } from '../../middlewares/error-handler.js';
import { uploadMealImage } from './upload.service.js';

export async function uploadImageHandler(req: AuthenticatedRequest, res: Response) {
  const file = (req as AuthenticatedRequest & { file?: Express.Multer.File }).file;

  if (!file) {
    throw new AppError(400, 'No image file provided', 'MISSING_FILE');
  }

  const result = await uploadMealImage(file.buffer);
  res.status(201).json({ success: true, data: result });
}
