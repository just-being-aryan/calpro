import { Pressable, type PressableProps } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';

interface BackButtonProps extends PressableProps {
  light?: boolean;
}

export function BackButton({ light = false, ...rest }: BackButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={12}
      style={{
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: light ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.06)',
      }}
      {...rest}
    >
      <ChevronLeft size={18} color={light ? '#FFFFFF' : '#B6C2CF'} strokeWidth={1.75} />
    </Pressable>
  );
}
