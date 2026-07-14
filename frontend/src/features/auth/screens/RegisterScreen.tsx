import { View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { isAxiosError } from 'axios';

import { Screen, Text, Input, Button, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { AuthStackParamList } from '@/navigation/AuthNavigator';
import { useRegister } from '../hooks/use-register';
import { registerSchema, type RegisterFormValues } from '../types/auth.schema';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const theme = useTheme();
  const register = useRegister();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = handleSubmit((values) => register.mutate(values));

  const serverError = isAxiosError(register.error)
    ? (register.error.response?.data as { message?: string } | undefined)?.message
    : undefined;

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg }}>
        <Text variant="h2" weight="bold">
          Create account
        </Text>
        <Text
          variant="body"
          color="muted"
          style={{ marginTop: spacing.xxs, marginBottom: spacing.lg }}
        >
          Start your nutrition journey
        </Text>

        <View style={{ gap: spacing.md }}>
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <Input
                label="Full Name"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.name?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <Input
                label="Email"
                autoCapitalize="none"
                keyboardType="email-address"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <Input
                label="Password"
                secureTextEntry
                placeholder="Min. 8 characters"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field }) => (
              <Input
                label="Confirm Password"
                secureTextEntry
                placeholder="Repeat password"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.confirmPassword?.message}
              />
            )}
          />

          {serverError ? (
            <Text variant="caption" style={{ color: theme.colors.status.error }}>
              {serverError}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.xl, gap: spacing.sm }}>
        <Button label="Create Account" onPress={onSubmit} loading={register.isPending} />
        <GoogleSignInButton />
        <Text variant="caption" color="muted" style={{ textAlign: 'center' }}>
          Already have an account?{' '}
          <Text
            variant="caption"
            weight="medium"
            onPress={() => navigation.navigate('Login')}
            style={{ color: theme.colors.accent.primary }}
          >
            Sign in
          </Text>
        </Text>
      </View>
    </Screen>
  );
}
