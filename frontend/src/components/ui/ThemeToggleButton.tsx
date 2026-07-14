import { Pressable } from 'react-native';
import { Sun, Moon } from 'lucide-react-native';

import { useTheme } from '@/theme/use-theme';
import { useThemeStore } from '@/store/theme-store';

export function ThemeToggleButton() {
  const theme = useTheme();
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const Icon = theme.mode === 'dark' ? Sun : Moon;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Toggle light and dark theme"
      onPress={toggleMode}
      hitSlop={12}
      style={{
        width: 40,
        height: 40,
        borderRadius: theme.radius.chip,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.surface.elevated,
      }}
    >
      <Icon size={20} color={theme.colors.text.primary} strokeWidth={1.75} />
    </Pressable>
  );
}
