import { ImageOff } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'LowQualityImage'>;

const ISSUE_COPY: Record<string, string> = {
  blurry: 'The photo looks blurry.',
  dark: 'The photo is too dark to analyze.',
  obstructed: 'The food looks partially hidden or obstructed.',
  image_unreachable: "We couldn't load the photo.",
  unsupported_format: "That file isn't a supported image format.",
};

export function LowQualityImageScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { issues } = route.params;

  const description =
    issues
      .map((issue) => ISSUE_COPY[issue])
      .filter(Boolean)
      .join(' ') || "We couldn't get a reliable read on this photo.";

  return (
    <Screen
      style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl }}
    >
      <ImageOff size={56} color={theme.colors.status.warning} strokeWidth={1.5} />
      <Text
        variant="h3"
        weight="semiBold"
        style={{ marginTop: spacing.md, marginBottom: spacing.xxs }}
      >
        Let&apos;s try that again
      </Text>
      <Text variant="body" color="muted" style={{ textAlign: 'center', marginBottom: spacing.xl }}>
        {description} Try retaking the photo with better lighting and the food clearly in frame.
      </Text>
      <Button label="Retake Photo" onPress={() => navigation.navigate('Camera')} />
    </Screen>
  );
}
