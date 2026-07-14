import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),

  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(1),
  JWT_REFRESH_SECRET: z.string().min(1),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),

  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),

  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  OPENAI_API_KEY: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),

  AI_VISION_PROVIDER: z.enum(['gemini', 'claude', 'openai']).default('gemini'),
  AI_GEMINI_MODEL: z.string().default('gemini-flash-latest'),
  AI_CLAUDE_MODEL: z.string().default('claude-sonnet-5'),
  AI_OPENAI_MODEL: z.string().default('gpt-4o'),
  AI_TEMPERATURE: z.coerce.number().min(0).max(2).default(0.2),
  AI_TIMEOUT_MS: z.coerce.number().default(30000),
  AI_RETRY_COUNT: z.coerce.number().min(0).max(5).default(2),
  AI_MIN_IMAGE_QUALITY_SCORE: z.coerce.number().min(0).max(1).default(0.5),
  AI_LOW_CONFIDENCE_THRESHOLD: z.coerce.number().min(0).max(1).default(0.55),

  USDA_API_KEY: z.string().optional(),
  USDA_API_BASE_URL: z.string().default('https://api.nal.usda.gov/fdc/v1'),

  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(900000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(100),

  CORS_ORIGIN: z.string().default('http://localhost:8081'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables');
}

export const env = parsed.data;
