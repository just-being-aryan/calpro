import type { Response } from 'express';
import type { AuthenticatedRequest } from '../../middlewares/auth-guard.js';
import * as authService from './auth.service.js';
import type {
  GoogleAuthInput,
  LoginInput,
  LogoutInput,
  RefreshInput,
  RegisterInput,
} from './auth.types.js';

export async function registerHandler(req: AuthenticatedRequest, res: Response) {
  const result = await authService.register(req.body as RegisterInput);
  res.status(201).json({ success: true, data: result });
}

export async function loginHandler(req: AuthenticatedRequest, res: Response) {
  const result = await authService.login(req.body as LoginInput);
  res.status(200).json({ success: true, data: result });
}

export async function refreshHandler(req: AuthenticatedRequest, res: Response) {
  const { refreshToken } = req.body as RefreshInput;
  const tokens = await authService.refresh(refreshToken);
  res.status(200).json({ success: true, data: { tokens } });
}

export async function logoutHandler(req: AuthenticatedRequest, res: Response) {
  const { refreshToken } = req.body as LogoutInput;
  await authService.logout(req.user!.id, refreshToken);
  res.status(200).json({ success: true, data: null });
}

export async function googleHandler(req: AuthenticatedRequest, res: Response) {
  const { idToken } = req.body as GoogleAuthInput;
  const result = await authService.googleLogin(idToken);
  res.status(200).json({ success: true, data: result });
}

export async function meHandler(req: AuthenticatedRequest, res: Response) {
  const user = await authService.getCurrentUser(req.user!.id);
  res.status(200).json({ success: true, data: { user } });
}
