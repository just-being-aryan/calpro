import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { LucideIcon } from 'lucide-react-native';

import { useTheme } from '@/theme/use-theme';
import { radius, spacing } from '@/theme';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'tertiary' | 'danger';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: Variant;
  loading?: boolean;
  icon?: LucideIcon;
  leadingIcon?: ReactNode;
  style?: ViewStyle;
}

export function Button({
  label,
  variant = 'primary',
  loading = false,
  icon: Icon,
  leadingIcon,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const variantStyle: ViewStyle = {
    primary: {},
    secondary: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
    },
    tertiary: { backgroundColor: 'transparent' },
    danger: {
      backgroundColor: 'rgba(239,68,68,0.06)',
      borderWidth: 1,
      borderColor: 'rgba(239,68,68,0.15)',
    },
  }[variant];

  const textColor: Record<Variant, string> = {
    primary: theme.colors.text.inverse,
    secondary: theme.colors.text.primary,
    tertiary: theme.colors.accent.primary,
    danger: theme.colors.status.error,
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variantStyle,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
      {...rest}
    >
      {variant === 'primary' ? (
        <LinearGradient
          colors={theme.accentGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFillObject}
        />
      ) : null}

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={textColor[variant]} />
        ) : (
          <>
            {leadingIcon}
            <Text variant="body" weight="semiBold" style={{ color: textColor[variant] }}>
              {label}
            </Text>
            {Icon ? <Icon size={16} color={textColor[variant]} strokeWidth={2} /> : null}
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.85,
  },
});
