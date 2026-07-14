import { forwardRef, useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/theme/use-theme';
import { Text } from './Text';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, error, style, onFocus, onBlur, ...rest },
  ref,
) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error
    ? theme.colors.status.error
    : isFocused
      ? theme.colors.accent.primary
      : theme.colors.border.subtle;

  return (
    <View style={{ gap: theme.spacing.xxs }}>
      {label ? (
        <Text
          variant="small"
          color="disabled"
          weight="semiBold"
          style={{ textTransform: 'uppercase', letterSpacing: 0.5 }}
        >
          {label}
        </Text>
      ) : null}
      <TextInput
        ref={ref}
        placeholderTextColor={theme.colors.text.muted}
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        style={[
          {
            height: 48,
            borderRadius: theme.radius.medium,
            borderWidth: 1,
            borderColor,
            paddingHorizontal: theme.spacing.sm,
            color: theme.colors.text.primary,
            fontSize: theme.fontSize.caption,
            fontFamily: theme.fontFamily.regular,
            backgroundColor: theme.colors.background.secondary,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <Text variant="small" style={{ color: theme.colors.status.error }}>
          {error}
        </Text>
      ) : null}
    </View>
  );
});
