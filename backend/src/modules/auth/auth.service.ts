import { OAuth2Client } from 'google-auth-library';

import { prisma } from '../../lib/prisma.js';
import { hashPassword, comparePassword } from '../../lib/password.js';
import { hashToken } from '../../lib/token-hash.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../lib/jwt.js';
import { env } from '../../config/env.js';
import { AppError } from '../../middlewares/error-handler.js';
import { parseDurationToMs } from '../../utils/duration.js';
import type { AuthResult, LoginInput, RegisterInput, SanitizedUser } from './auth.types.js';

const googleClient = env.GOOGLE_CLIENT_ID ? new OAuth2Client(env.GOOGLE_CLIENT_ID) : null;

function sanitizeUser(user: {
  id: string;
  name: string | null;
  email: string;
  profileImage: string | null;
  createdAt: Date;
}): SanitizedUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    profileImage: user.profileImage,
    createdAt: user.createdAt,
  };
}

async function issueTokens(userId: string, email: string): Promise<AuthResult['tokens']> {
  const accessToken = signAccessToken({ sub: userId, email });
  const refreshToken = signRefreshToken({ sub: userId });

  const tokenHash = hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN));

  await prisma.refreshToken.create({
    data: { userId, tokenHash, expiresAt },
  });

  return { accessToken, refreshToken };
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });

  if (existing) {
    throw new AppError(409, 'An account with this email already exists', 'EMAIL_TAKEN');
  }

  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
      preferences: { create: {} },
    },
  });

  const tokens = await issueTokens(user.id, user.email);

  return { user: sanitizeUser(user), tokens };
}

export async function login(input: LoginInput): Promise<AuthResult> {
  const invalidCredentialsError = new AppError(
    401,
    'Invalid email or password',
    'INVALID_CREDENTIALS',
  );

  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user || !user.passwordHash) {
    throw invalidCredentialsError;
  }

  const passwordMatches = await comparePassword(input.password, user.passwordHash);

  if (!passwordMatches) {
    throw invalidCredentialsError;
  }

  const tokens = await issueTokens(user.id, user.email);

  return { user: sanitizeUser(user), tokens };
}

export async function refresh(refreshToken: string): Promise<AuthResult['tokens']> {
  const invalidTokenError = new AppError(401, 'Invalid refresh token', 'INVALID_REFRESH_TOKEN');

  let payload: { sub: string };

  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw invalidTokenError;
  }

  const tokenHash = hashToken(refreshToken);

  const record = await prisma.refreshToken.findFirst({
    where: { userId: payload.sub, tokenHash, revokedAt: null, expiresAt: { gt: new Date() } },
  });

  if (!record) {
    throw invalidTokenError;
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });

  if (!user) {
    throw invalidTokenError;
  }

  await prisma.refreshToken.update({
    where: { id: record.id },
    data: { revokedAt: new Date() },
  });

  return issueTokens(user.id, user.email);
}

export async function logout(userId: string, refreshToken: string): Promise<void> {
  let payload: { sub: string };

  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    return;
  }

  if (payload.sub !== userId) {
    return;
  }

  const tokenHash = hashToken(refreshToken);

  await prisma.refreshToken.updateMany({
    where: { userId, tokenHash, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

export async function googleLogin(idToken: string): Promise<AuthResult> {
  if (!googleClient || !env.GOOGLE_CLIENT_ID) {
    throw new AppError(503, 'Google sign-in is not configured', 'GOOGLE_AUTH_UNAVAILABLE');
  }

  const invalidTokenError = new AppError(401, 'Invalid Google token', 'INVALID_GOOGLE_TOKEN');

  let payload;

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: env.GOOGLE_CLIENT_ID,
    });
    payload = ticket.getPayload();
  } catch {
    throw invalidTokenError;
  }

  if (!payload?.sub || !payload.email) {
    throw invalidTokenError;
  }

  const { sub: googleId, email, name, picture } = payload;

  let user = await prisma.user.findUnique({ where: { googleId } });

  if (!user) {
    const existingByEmail = await prisma.user.findUnique({ where: { email } });

    if (existingByEmail) {
      user = await prisma.user.update({
        where: { id: existingByEmail.id },
        data: { googleId },
      });
    } else {
      user = await prisma.user.create({
        data: {
          email,
          name: name ?? null,
          profileImage: picture ?? null,
          authProvider: 'GOOGLE',
          googleId,
          preferences: { create: {} },
        },
      });
    }
  }

  const tokens = await issueTokens(user.id, user.email);

  return { user: sanitizeUser(user), tokens };
}

export async function getCurrentUser(userId: string): Promise<SanitizedUser> {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) {
    throw new AppError(404, 'User not found', 'USER_NOT_FOUND');
  }

  return sanitizeUser(user);
}
