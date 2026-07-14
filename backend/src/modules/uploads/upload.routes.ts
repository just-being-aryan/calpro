import { Router } from 'express';
import multer from 'multer';
import { requireAuth } from '../../middlewares/auth-guard.js';
import { AppError } from '../../middlewares/error-handler.js';
import { uploadImageHandler } from './upload.controller.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      callback(new AppError(400, 'Only image files are allowed', 'INVALID_FILE_TYPE'));
      return;
    }
    callback(null, true);
  },
});

export const uploadRouter = Router();

uploadRouter.post('/image', requireAuth, upload.single('image'), uploadImageHandler);
