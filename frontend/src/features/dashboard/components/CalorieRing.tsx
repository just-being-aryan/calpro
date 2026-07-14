import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { Text } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';

const RADIUS = 62;
const STROKE = 10;
const SIZE = (RADIUS + STROKE) * 2 + 8;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CalorieRing({ consumed, goal }: { consumed: number; goal: number }) {
  const theme = useTheme();
  const percent = Math.min(consumed / goal, 1);

  return (
    <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={SIZE} height={SIZE} style={{ position: 'absolute' }}>
        <Defs>
          <LinearGradient id="crGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor={theme.colors.accent.primary} />
            <Stop offset="100%" stopColor={theme.colors.accent.secondary} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={theme.colors.background.tertiary}
          strokeWidth={STROKE}
          fill="none"
        />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke="url(#crGrad)"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - percent)}
          fill="none"
          rotation={-90}
          origin={`${SIZE / 2}, ${SIZE / 2}`}
        />
      </Svg>
      <Text variant="h2" weight="bold" style={{ fontSize: 24, lineHeight: 26 }}>
        {Math.round(consumed).toLocaleString()}
      </Text>
      <Text
        variant="small"
        color="muted"
        weight="medium"
        style={{ textTransform: 'uppercase', marginTop: 4, textAlign: 'center' }}
      >
        of {Math.round(goal).toLocaleString()} kcal
      </Text>
    </View>
  );
}
