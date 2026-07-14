import axios from 'axios';

import { useAuthStore } from '@/store/auth-store';

const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

export const httpClient = axios.create({
  baseURL,
  timeout: 15_000,
});

httpClient.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();

  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`);
  }

  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const { refreshToken, updateAccessToken, clearSession } = useAuthStore.getState();

  if (!refreshToken) {
    return null;
  }

  try {
    const response = await axios.post(`${baseURL}/api/auth/refresh`, { refreshToken });
    const newAccessToken: string = response.data.data.tokens.accessToken;
    updateAccessToken(newAccessToken);
    return newAccessToken;
  } catch {
    await clearSession();
    return null;
  }
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null;
      });

      const newAccessToken = await refreshPromise;

      if (newAccessToken) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return httpClient(originalRequest);
      }
    }

    return Promise.reject(error);
  },
);
