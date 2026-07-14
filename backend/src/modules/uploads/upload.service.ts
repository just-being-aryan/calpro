import sharp from 'sharp';
import { cloudinary, isCloudinaryConfigured } from '../../lib/cloudinary.js';
import { AppError } from '../../middlewares/error-handler.js';

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 82;

async function compressImage(buffer: Buffer): Promise<Buffer> {
  return sharp(buffer)
    .rotate()
    .resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: JPEG_QUALITY })
    .toBuffer();
}

function uploadBuffer(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'calpro/meals', resource_type: 'image' },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error('Cloudinary upload failed'));
          return;
        }
        resolve(result.secure_url);
      },
    );
    stream.end(buffer);
  });
}

export async function uploadMealImage(originalBuffer: Buffer): Promise<{ imageUrl: string }> {
  if (!isCloudinaryConfigured) {
    throw new AppError(503, 'Image storage is not configured', 'STORAGE_UNAVAILABLE');
  }

  const compressed = await compressImage(originalBuffer);
  const imageUrl = await uploadBuffer(compressed);

  return { imageUrl };
}
