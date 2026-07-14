import { Router } from 'express';
import { validateBody } from '../../middlewares/validate-request.js';
import { requireAuth } from '../../middlewares/auth-guard.js';
import {
  googleAuthSchema,
  loginSchema,
  logoutSchema,
  refreshSchema,
  registerSchema,
} from './auth.validation.js';
import {
  googleHandler,
  loginHandler,
  logoutHandler,
  meHandler,
  refreshHandler,
  registerHandler,
} from './auth.controller.js';

export const authRouter = Router();

authRouter.post('/register', validateBody(registerSchema), registerHandler);
authRouter.post('/login', validateBody(loginSchema), loginHandler);
authRouter.post('/google', validateBody(googleAuthSchema), googleHandler);
authRouter.post('/refresh', validateBody(refreshSchema), refreshHandler);
authRouter.post('/logout', requireAuth, validateBody(logoutSchema), logoutHandler);
authRouter.get('/me', requireAuth, meHandler);
