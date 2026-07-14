import { z } from 'zod';

export const analyzeImageSchema = z.object({
  imageUrl: z.string().url(),
});
