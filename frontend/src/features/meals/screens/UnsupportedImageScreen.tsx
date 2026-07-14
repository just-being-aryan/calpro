import { Utensils } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'UnsupportedImage'>;

export function UnsupportedImageScreen({ navigation }: Props) {
  const theme = useTheme();

  return (
    <Screen
      style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl }}
    >
      <Utensils size={56} color={theme.colors.status.warning} strokeWidth={1.5} />
      <Text
        variant="h3"
        weight="semiBold"
        style={{ marginTop: spacing.md, marginBottom: spacing.xxs }}
      >
        No food detected
      </Text>
      <Text variant="body" color="muted" style={{ textAlign: 'center', marginBottom: spacing.xl }}>
        We couldn&apos;t find any food in this photo. CalPro currently scans meals, not other
        objects — try taking a clear photo of your plate.
      </Text>
      <Button label="Try Again" onPress={() => navigation.navigate('Camera')} />
    </Screen>
  );
}
