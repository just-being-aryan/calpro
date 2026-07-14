import { useEffect } from 'react';

import { secureStorage } from '@/services/secure-storage';
import { useAuthStore } from '@/store/auth-store';
import { useAppStore } from '@/store/app-store';
import { getMeRequest } from '../services/auth.api';

export function useAuthBootstrap() {
  const isHydrated = useAppStore((state) => state.isHydrated);
  const setHydrated = useAppStore((state) => state.setHydrated);
  const setTokensOnly = useAuthStore((state) => state.setTokensOnly);
  const restoreSession = useAuthStore((state) => state.restoreSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      const [accessToken, refreshToken] = await Promise.all([
        secureStorage.getAccessToken(),
        secureStorage.getRefreshToken(),
      ]);

      if (!accessToken || !refreshToken) {
        if (!cancelled) setHydrated(true);
        return;
      }

      setTokensOnly({ accessToken, refreshToken });

      try {
        const user = await getMeRequest();
        if (!cancelled) restoreSession(user, { accessToken, refreshToken });
      } catch {
        if (!cancelled) await clearSession();
      } finally {
        if (!cancelled) setHydrated(true);
      }
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, [setTokensOnly, restoreSession, clearSession, setHydrated]);

  return isHydrated;
}
