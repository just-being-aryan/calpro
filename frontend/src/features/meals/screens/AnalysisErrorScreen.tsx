import { XCircle } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'AnalysisError'>;

export function AnalysisErrorScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { message } = route.params;

  return (
    <Screen
      style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl }}
    >
      <XCircle size={56} color={theme.colors.status.error} strokeWidth={1.5} />
      <Text
        variant="h3"
        weight="semiBold"
        style={{ marginTop: spacing.md, marginBottom: spacing.xxs }}
      >
        Analysis failed
      </Text>
      <Text variant="body" color="muted" style={{ textAlign: 'center', marginBottom: spacing.xl }}>
        {message}
      </Text>
      <Button label="Go Back" variant="secondary" onPress={() => navigation.popToTop()} />
    </Screen>
  );
}
