import { View } from 'react-native';

import { useTheme } from '@/theme/use-theme';

interface OnboardingDotsProps {
  count: number;
  activeIndex: number;
}

export function OnboardingDots({ count, activeIndex }: OnboardingDotsProps) {
  const theme = useTheme();

  return (
    <View style={{ flexDirection: 'row', gap: theme.spacing.xxs }}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={{
            width: index === activeIndex ? 20 : 6,
            height: 6,
            borderRadius: theme.radius.chip,
            backgroundColor:
              index === activeIndex ? theme.colors.accent.primary : theme.colors.surface.elevated,
          }}
        />
      ))}
    </View>
  );
}
