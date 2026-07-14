import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { Edit3 } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'MealDetails'>;

const SOURCE_LABEL: Record<'SCANNED' | 'MANUAL', string> = {
  SCANNED: 'AI Scan',
  MANUAL: 'Manual Entry',
};

export function MealDetailsScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { meal } = route.params;

  const loggedAt = new Date(meal.loggedAt);
  const timeLabel = loggedAt.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const dateLabel = loggedAt.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ height: 192, backgroundColor: theme.colors.background.secondary }}>
        {meal.imageUrl ? (
          <Image
            source={{ uri: meal.imageUrl }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        ) : null}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            paddingHorizontal: spacing.md,
            paddingTop: 48,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <BackButton light onPress={() => navigation.goBack()} />
          <Pressable
            onPress={() => navigation.navigate('EditMeal', { meal })}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: 'rgba(0,0,0,0.4)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Edit3 size={15} color="#FFFFFF" />
          </Pressable>
        </View>
        <View
          style={{ position: 'absolute', bottom: spacing.md, left: spacing.lg, right: spacing.lg }}
        >
          <Text variant="h2" weight="bold" style={{ color: '#FFFFFF' }}>
            {meal.foodName}
          </Text>
          <Text variant="small" style={{ color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>
            Logged at {timeLabel} · {dateLabel}
          </Text>
        </View>
      </View>

      <View
        style={{
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.md,
          gap: spacing.sm,
          paddingBottom: spacing.xl,
        }}
      >
        <Card
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <View>
            <Text
              variant="small"
              color="disabled"
              weight="medium"
              style={{ textTransform: 'uppercase' }}
            >
              Calories
            </Text>
            <Text variant="h2" weight="bold" style={{ marginTop: 2 }}>
              {Math.round(meal.calories)}
            </Text>
            <Text variant="small" color="disabled">
              kcal
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <MiniMacro
              label="Protein"
              value={`${Math.round(meal.protein)}g`}
              color={theme.colors.macro.protein}
            />
            <MiniMacro
              label="Carbs"
              value={`${Math.round(meal.carbs)}g`}
              color={theme.colors.macro.carbs}
            />
            <MiniMacro
              label="Fat"
              value={`${Math.round(meal.fat)}g`}
              color={theme.colors.macro.fat}
            />
          </View>
        </Card>

        <Card style={{ gap: spacing.xs }}>
          <DetailRow label="Weight" value={`${Math.round(meal.weightGrams)}g`} />
          {meal.confidence !== null ? (
            <DetailRow label="Confidence" value={`${Math.round(meal.confidence * 100)}%`} />
          ) : null}
          <DetailRow label="Source" value={SOURCE_LABEL[meal.source]} />
          {meal.nutritionSource ? (
            <DetailRow label="Nutrition Source" value={meal.nutritionSource} />
          ) : null}
        </Card>

        <Pressable onPress={() => navigation.navigate('DeleteConfirm', { meal })}>
          <View
            style={{
              height: 48,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: `${theme.colors.status.error}0F`,
              borderWidth: 1,
              borderColor: `${theme.colors.status.error}26`,
            }}
          >
            <Text variant="small" weight="semiBold" style={{ color: theme.colors.status.error }}>
              Delete Meal
            </Text>
          </View>
        </Pressable>
      </View>
    </Screen>
  );
}

function MiniMacro({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text variant="body" weight="bold" style={{ color }}>
        {value}
      </Text>
      <Text variant="small" color="disabled">
        {label}
      </Text>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text variant="small" color="muted">
        {label}
      </Text>
      <Text variant="small" weight="medium" color="secondary">
        {value}
      </Text>
    </View>
  );
}
