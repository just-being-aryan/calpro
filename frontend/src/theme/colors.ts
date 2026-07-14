export const accentGradient = ['#22C55E', '#14B8A6'] as const;

export const darkColors = {
  background: {
    primary: '#0B0F14',
    secondary: '#121821',
    tertiary: '#1A2230',
  },
  surface: {
    primary: '#1A2230',
    secondary: '#202A39',
    elevated: '#273447',
  },
  accent: {
    primary: '#22C55E',
    secondary: '#14B8A6',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B6C2CF',
    muted: '#7B8794',
    disabled: '#56606B',
    inverse: '#0B0F14',
  },
  status: {
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  macro: {
    protein: '#3B82F6',
    carbs: '#F59E0B',
    fat: '#A855F7',
    calories: '#EF4444',
    fiber: '#22C55E',
    water: '#06B6D4',
  },
  border: {
    subtle: 'rgba(255,255,255,0.06)',
  },
} as const;

/**
 * Not specified in DESIGN_SYSTEM.md (which documents dark-first only, listing
 * light theme under "Future Improvements"). These are derived to match the same
 * semantic structure and hue family as the dark palette, for dev/testing use.
 */
export const lightColors = {
  background: {
    primary: '#FFFFFF',
    secondary: '#F5F7FA',
    tertiary: '#ECEFF3',
  },
  surface: {
    primary: '#FFFFFF',
    secondary: '#F0F2F5',
    elevated: '#E4E7EC',
  },
  accent: {
    primary: '#16A34A',
    secondary: '#0D9488',
  },
  text: {
    primary: '#0B0F14',
    secondary: '#4B5563',
    muted: '#6B7280',
    disabled: '#9CA3AF',
    inverse: '#FFFFFF',
  },
  status: {
    success: '#16A34A',
    warning: '#D97706',
    error: '#DC2626',
    info: '#2563EB',
  },
  macro: {
    protein: '#2563EB',
    carbs: '#D97706',
    fat: '#9333EA',
    calories: '#DC2626',
    fiber: '#16A34A',
    water: '#0891B2',
  },
  border: {
    subtle: 'rgba(0,0,0,0.08)',
  },
} as const;

export type ThemeColors = typeof darkColors;
