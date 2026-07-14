import { create } from 'zustand';

import type { ThemeMode } from '@/theme';

interface ThemeState {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
}

/**
 * Dev/testing toggle only — DESIGN_SYSTEM.md specifies dark-first as the
 * decision and lists light theme under "Future Improvements". This
 * intentionally resets to dark on app restart rather than persisting,
 * so it doesn't silently ship light mode as a permanent default.
 */
export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'dark',
  toggleMode: () => set((state) => ({ mode: state.mode === 'dark' ? 'light' : 'dark' })),
  setMode: (mode) => set({ mode }),
}));
