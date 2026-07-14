import { View } from 'react-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';

export function MacroBar({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const theme = useTheme();
  const percent = total > 0 ? Math.min((value / total) * 100, 100) : 0;

  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text variant="small" weight="medium" color="secondary">
          {label}
        </Text>
        <Text variant="small" color="disabled">
          {Math.round(value)}
          <Text variant="small" color="disabled">
            /{Math.round(total)}g
          </Text>
        </Text>
      </View>
      <View
        style={{
          height: 5,
          borderRadius: 3,
          backgroundColor: theme.colors.background.tertiary,
          overflow: 'hidden',
        }}
      >
        <View
          style={{ height: '100%', width: `${percent}%`, backgroundColor: color, borderRadius: 3 }}
        />
      </View>
    </View>
  );
}
