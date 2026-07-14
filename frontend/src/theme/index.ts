import { darkColors, lightColors, accentGradient } from './colors';
import { fontFamily, fontSize } from './typography';
import { spacing } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';
import { motion } from './motion';

export type ThemeMode = 'light' | 'dark';

function buildTheme(mode: ThemeMode) {
  return {
    mode,
    colors: mode === 'dark' ? darkColors : lightColors,
    accentGradient,
    fontFamily,
    fontSize,
    spacing,
    radius,
    shadows,
    motion,
  } as const;
}

export const themes = {
  dark: buildTheme('dark'),
  light: buildTheme('light'),
} as const;

export type Theme = (typeof themes)['dark'];

export { darkColors, lightColors, accentGradient } from './colors';
export { fontFamily, fontSize } from './typography';
export { spacing } from './spacing';
export { radius } from './radius';
export { shadows } from './shadows';
export { motion } from './motion';
