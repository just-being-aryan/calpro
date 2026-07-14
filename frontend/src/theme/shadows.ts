import { Platform } from 'react-native';

function subtleShadow(elevation: number, opacity: number) {
  return Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: opacity,
      shadowRadius: elevation,
    },
    android: {
      elevation,
    },
    default: {},
  });
}

export const shadows = {
  small: subtleShadow(2, 0.15),
  medium: subtleShadow(4, 0.18),
  large: subtleShadow(8, 0.22),
} as const;
