import { View, type ViewProps } from 'react-native';

import { useTheme } from '@/theme/use-theme';

export function Card({ style, ...rest }: ViewProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.background.secondary,
          borderRadius: theme.radius.large,
          borderWidth: 1,
          borderColor: theme.colors.border.subtle,
          padding: theme.spacing.md,
        },
        style,
      ]}
      {...rest}
    />
  );
}
