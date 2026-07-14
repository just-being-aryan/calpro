import { httpClient } from '@/services/http-client';
import type { User } from '@/types/user';
import type { LoginFormValues } from '../types/auth.schema';
import type { AuthResponse } from '../types/auth.types';

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export async function registerRequest(payload: RegisterPayload) {
  const response = await httpClient.post<AuthResponse>('/api/auth/register', payload);
  return response.data.data;
}

export async function loginRequest(payload: LoginFormValues) {
  const response = await httpClient.post<AuthResponse>('/api/auth/login', payload);
  return response.data.data;
}

export async function logoutRequest(refreshToken: string) {
  await httpClient.post('/api/auth/logout', { refreshToken });
}

export async function getMeRequest() {
  const response = await httpClient.get<{ success: true; data: { user: User } }>('/api/auth/me');
  return response.data.data.user;
}

interface GoogleAuthPayload {
  idToken: string;
}

export async function googleAuthRequest(payload: GoogleAuthPayload) {
  const response = await httpClient.post<AuthResponse>('/api/auth/google', payload);
  return response.data.data;
}
