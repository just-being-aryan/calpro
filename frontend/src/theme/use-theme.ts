import { useThemeStore } from '@/store/theme-store';
import { themes } from './index';

export function useTheme() {
  const mode = useThemeStore((state) => state.mode);
  return themes[mode];
}
