import { useState } from 'react';
import { View } from 'react-native';

import { Screen, Text, Input, Button } from '@/components/ui';
import { spacing } from '@/theme';

/**
 * Placeholder UI only, per Phase 2 scope — no working reset flow yet.
 */
export function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');

  return (
    <Screen scrollable style={{ justifyContent: 'center' }}>
      <Text variant="h2" weight="bold" style={{ marginBottom: spacing.xs }}>
        Reset your password
      </Text>
      <Text variant="body" color="secondary" style={{ marginBottom: spacing.lg }}>
        Password reset isn&apos;t available yet — this screen is a placeholder.
      </Text>

      <View style={{ gap: spacing.md }}>
        <Input
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Button label="Send Reset Link" disabled />
      </View>
    </Screen>
  );
}
