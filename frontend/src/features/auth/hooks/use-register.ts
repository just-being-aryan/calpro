import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '@/store/auth-store';
import { registerRequest } from '../services/auth.api';
import type { RegisterFormValues } from '../types/auth.schema';

export function useRegister() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: (values: RegisterFormValues) =>
      registerRequest({ name: values.name, email: values.email, password: values.password }),
    onSuccess: async (result) => {
      await setSession(result.user, result.tokens);
    },
  });
}
