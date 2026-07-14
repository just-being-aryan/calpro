import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '@/store/auth-store';
import { loginRequest } from '../services/auth.api';

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: loginRequest,
    onSuccess: async (result) => {
      await setSession(result.user, result.tokens);
    },
  });
}
