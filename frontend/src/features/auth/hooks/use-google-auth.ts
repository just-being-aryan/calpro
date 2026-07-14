import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '@/store/auth-store';
import { googleAuthRequest } from '../services/auth.api';

interface GoogleSigninApi {
  configure: (options: { webClientId?: string }) => void;
  hasPlayServices: () => Promise<boolean>;
  signIn: () => Promise<
    { type: 'success'; data: { idToken: string | null } } | { type: 'cancelled'; data: null }
  >;
}

let cachedModule: GoogleSigninApi | null | undefined;

/**
 * @react-native-google-signin/google-signin calls TurboModuleRegistry.getEnforcing(...)
 * at its own module top-level, which throws immediately if the native module isn't
 * linked (i.e. plain Expo Go, no dev build). A static import would crash every screen
 * that (transitively) imports this file before this try/catch could ever run, so the
 * require() must stay lazy and deferred until actually needed.
 */
function loadGoogleSignin(): GoogleSigninApi | null {
  if (cachedModule !== undefined) return cachedModule;

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('@react-native-google-signin/google-signin');
    cachedModule = mod.GoogleSignin as GoogleSigninApi;
  } catch {
    cachedModule = null;
  }

  return cachedModule;
}

let isConfigured = false;

function ensureConfigured(googleSignin: GoogleSigninApi) {
  if (isConfigured) return;
  googleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
  });
  isConfigured = true;
}

export function useGoogleAuth() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: async () => {
      const googleSignin = loadGoogleSignin();

      if (!googleSignin) {
        throw new Error(
          "Google Sign-In isn't available yet in this build — please use email/password for now.",
        );
      }

      ensureConfigured(googleSignin);
      await googleSignin.hasPlayServices();
      const response = await googleSignin.signIn();

      if (response.type !== 'success' || !response.data.idToken) {
        throw new Error('Google sign-in was cancelled');
      }

      return googleAuthRequest({ idToken: response.data.idToken });
    },
    onSuccess: async (result) => {
      await setSession(result.user, result.tokens);
    },
  });
}
