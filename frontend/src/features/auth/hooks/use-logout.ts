import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '@/store/auth-store';
import { logoutRequest } from '../services/auth.api';

export function useLogout() {
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const clearSession = useAuthStore((state) => state.clearSession);

  return useMutation({
    mutationFn: async () => {
      if (refreshToken) {
        await logoutRequest(refreshToken);
      }
    },
    onSettled: async () => {
      await clearSession();
    },
  });
}
