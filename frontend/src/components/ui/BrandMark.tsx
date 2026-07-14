import Svg, { Defs, LinearGradient, Stop, Path, Circle } from 'react-native-svg';

import { useTheme } from '@/theme/use-theme';

interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 84 }: BrandMarkProps) {
  const theme = useTheme();
  const [start, end] = theme.accentGradient;

  return (
    <Svg width={size} height={size} viewBox="0 0 84 84" fill="none">
      <Defs>
        <LinearGradient id="brandMarkGradient" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor={start} />
          <Stop offset="100%" stopColor={end} />
        </LinearGradient>
      </Defs>
      <Path
        d="M42 5 L79 42 L42 79 L5 42 Z"
        stroke="url(#brandMarkGradient)"
        strokeWidth={1.5}
        fill="none"
        strokeLinejoin="round"
      />
      <Path d="M42 21 L63 42 L42 63 L21 42 Z" fill="url(#brandMarkGradient)" fillOpacity={0.12} />
      <Circle cx={42} cy={42} r={9} fill="url(#brandMarkGradient)" />
    </Svg>
  );
}
