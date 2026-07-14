import { isAxiosError } from 'axios';

import { Button, Text } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import { useGoogleAuth } from '../hooks/use-google-auth';
import { GoogleIcon } from './GoogleIcon';

export function GoogleSignInButton() {
  const theme = useTheme();
  const google = useGoogleAuth();

  const errorMessage = isAxiosError(google.error)
    ? (google.error.response?.data as { message?: string } | undefined)?.message
    : google.error instanceof Error
      ? google.error.message
      : undefined;

  return (
    <>
      <Button
        label="Continue with Google"
        variant="secondary"
        leadingIcon={<GoogleIcon size={18} />}
        onPress={() => google.mutate()}
        loading={google.isPending}
      />
      {errorMessage ? (
        <Text variant="small" style={{ color: theme.colors.status.error, marginTop: spacing.xxs }}>
          {errorMessage}
        </Text>
      ) : null}
    </>
  );
}
