import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';

import { useTheme } from '@/theme/use-theme';
import type { Theme } from '@/theme';

type Variant = keyof Theme['fontSize'];
type Color = keyof Theme['colors']['text'];

interface TextProps extends RNTextProps {
  variant?: Variant;
  color?: Color;
  weight?: keyof Theme['fontFamily'];
}

export function Text({
  variant = 'body',
  color = 'primary',
  weight = 'regular',
  style,
  ...rest
}: TextProps) {
  const theme = useTheme();

  return (
    <RNText
      style={[
        styles.base,
        {
          fontSize: theme.fontSize[variant],
          color: theme.colors.text[color],
          fontFamily: theme.fontFamily[weight],
        },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
