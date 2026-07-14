import type { z } from 'zod';
import type {
  registerSchema,
  loginSchema,
  refreshSchema,
  logoutSchema,
  googleAuthSchema,
} from './auth.validation.js';

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RefreshInput = z.infer<typeof refreshSchema>;
export type LogoutInput = z.infer<typeof logoutSchema>;
export type GoogleAuthInput = z.infer<typeof googleAuthSchema>;

export interface SanitizedUser {
  id: string;
  name: string | null;
  email: string;
  profileImage: string | null;
  createdAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResult {
  user: SanitizedUser;
  tokens: AuthTokens;
}
