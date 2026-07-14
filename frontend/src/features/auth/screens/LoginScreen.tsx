import { View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { isAxiosError } from 'axios';

import { Screen, Text, Input, Button, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { AuthStackParamList } from '@/navigation/AuthNavigator';
import { useLogin } from '../hooks/use-login';
import { loginSchema, type LoginFormValues } from '../types/auth.schema';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const theme = useTheme();
  const login = useLogin();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit((values) => login.mutate(values));

  const serverError = isAxiosError(login.error)
    ? (login.error.response?.data as { message?: string } | undefined)?.message
    : undefined;

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg }}>
        <Text variant="h2" weight="bold">
          Welcome back
        </Text>
        <Text
          variant="body"
          color="muted"
          style={{ marginTop: spacing.xxs, marginBottom: spacing.xl }}
        >
          Sign in to continue tracking
        </Text>

        <View style={{ gap: spacing.md }}>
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
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.password?.message}
              />
            )}
          />

          <Text
            variant="caption"
            weight="medium"
            onPress={() => navigation.navigate('ForgotPassword')}
            style={{ color: theme.colors.accent.primary, textAlign: 'right' }}
          >
            Forgot password?
          </Text>

          {serverError ? (
            <Text variant="caption" style={{ color: theme.colors.status.error }}>
              {serverError}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.xl, gap: spacing.sm }}>
        <Button label="Sign In" onPress={onSubmit} loading={login.isPending} />
        <GoogleSignInButton />
        <Text variant="caption" color="muted" style={{ textAlign: 'center' }}>
          New to CalPro?{' '}
          <Text
            variant="caption"
            weight="medium"
            onPress={() => navigation.navigate('Register')}
            style={{ color: theme.colors.accent.primary }}
          >
            Create account
          </Text>
        </Text>
      </View>
    </Screen>
  );
}
