import type { User } from '@/types/user';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  success: true;
  data: {
    user: User;
    tokens: AuthTokens;
  };
}
