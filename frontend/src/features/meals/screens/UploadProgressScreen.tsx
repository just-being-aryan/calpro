import { useEffect } from 'react';
import { View } from 'react-native';
import { XCircle } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { useUploadImage } from '../hooks/use-upload-image';

type Props = NativeStackScreenProps<MainStackParamList, 'UploadProgress'>;

export function UploadProgressScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { imageUri } = route.params;
  const { status, progress, imageUrl, errorMessage, cancel } = useUploadImage(imageUri);

  useEffect(() => {
    if (status === 'success' && imageUrl) {
      navigation.replace('Processing', { imageUri, imageUrl });
    }
  }, [status, imageUrl, imageUri, navigation]);

  return (
    <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
      {status === 'uploading' || status === 'success' ? (
        <>
          <Text variant="h3" weight="semiBold" style={{ marginBottom: spacing.sm }}>
            Uploading your photo
          </Text>
          <Text variant="body" color="muted" style={{ marginBottom: spacing.lg }}>
            {progress}%
          </Text>
          <View
            style={{
              width: 220,
              height: 4,
              borderRadius: 2,
              backgroundColor: theme.colors.background.tertiary,
              overflow: 'hidden',
              marginBottom: spacing.xl,
            }}
          >
            <View
              style={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: theme.colors.accent.primary,
              }}
            />
          </View>
          {status === 'uploading' ? (
            <Button label="Cancel" variant="secondary" onPress={cancel} />
          ) : null}
        </>
      ) : null}

      {status === 'error' ? (
        <>
          <XCircle size={56} color={theme.colors.status.error} strokeWidth={1.5} />
          <Text
            variant="h3"
            weight="semiBold"
            style={{ marginTop: spacing.md, marginBottom: spacing.xxs }}
          >
            Upload failed
          </Text>
          <Text
            variant="body"
            color="muted"
            style={{ textAlign: 'center', marginBottom: spacing.xl, maxWidth: 260 }}
          >
            {errorMessage}
          </Text>
          <Button label="Go Back" variant="secondary" onPress={() => navigation.goBack()} />
        </>
      ) : null}

      {status === 'cancelled' ? (
        <>
          <Text variant="h3" weight="semiBold" style={{ marginBottom: spacing.xxs }}>
            Upload cancelled
          </Text>
          <Button
            label="Go Back"
            variant="secondary"
            style={{ marginTop: spacing.lg }}
            onPress={() => navigation.goBack()}
          />
        </>
      ) : null}
    </Screen>
  );
}
