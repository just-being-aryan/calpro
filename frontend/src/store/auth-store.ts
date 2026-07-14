import { create } from 'zustand';

import type { User } from '@/types/user';
import { secureStorage } from '@/services/secure-storage';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setSession: (user: User, tokens: AuthTokens) => Promise<void>;
  restoreSession: (user: User, tokens: AuthTokens) => void;
  setTokensOnly: (tokens: AuthTokens) => void;
  updateAccessToken: (accessToken: string) => void;
  clearSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,

  setSession: async (user, tokens) => {
    await secureStorage.setTokens(tokens.accessToken, tokens.refreshToken);
    set({
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      isAuthenticated: true,
    });
  },

  restoreSession: (user, tokens) =>
    set({
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      isAuthenticated: true,
    }),

  setTokensOnly: (tokens) =>
    set({ accessToken: tokens.accessToken, refreshToken: tokens.refreshToken }),

  updateAccessToken: (accessToken) => set({ accessToken }),

  clearSession: async () => {
    await secureStorage.clearTokens();
    set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
  },
}));
