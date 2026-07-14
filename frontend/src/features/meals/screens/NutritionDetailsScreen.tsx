import { View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'NutritionDetails'>;

/**
 * The reference mock lists micronutrients (sodium, potassium, calcium, iron,
 * sugars...) that our NutritionProfile schema doesn't track — inventing
 * numbers for those would violate the project's no-fabrication rule. This
 * shows only the macros we actually have verified values for.
 */
export function NutritionDetailsScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { food } = route.params;

  const macros = [
    {
      label: 'Calories',
      value: `${Math.round(food.calories)} kcal`,
      color: theme.colors.macro.calories,
    },
    { label: 'Protein', value: `${Math.round(food.protein)}g`, color: theme.colors.macro.protein },
    {
      label: 'Carbohydrates',
      value: `${Math.round(food.carbs)}g`,
      color: theme.colors.macro.carbs,
    },
    { label: 'Fat', value: `${Math.round(food.fat)}g`, color: theme.colors.macro.fat },
  ];

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.lg }}>
        <Text variant="h2" weight="bold">
          Nutrition Details
        </Text>
        <Text variant="body" color="muted" style={{ marginTop: spacing.xxs }}>
          Complete breakdown for {food.name}
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xl }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
          {macros.map(({ label, value, color }) => (
            <Card key={label} style={{ width: '47%', padding: spacing.sm }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: color,
                  marginBottom: spacing.xs,
                }}
              />
              <Text variant="title" weight="bold">
                {value}
              </Text>
              <Text variant="small" color="muted" style={{ marginTop: 2 }}>
                {label}
              </Text>
            </Card>
          ))}
        </View>

        {food.fiber !== null ? (
          <Card style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text variant="small" color="muted">
              Dietary Fiber
            </Text>
            <Text variant="small" weight="medium" color="secondary">
              {Math.round(food.fiber)}g
            </Text>
          </Card>
        ) : null}

        <Card>
          <Text
            variant="small"
            weight="semiBold"
            color="disabled"
            style={{ textTransform: 'uppercase', marginBottom: spacing.xs }}
          >
            Source
          </Text>
          <Text variant="small" color="muted" style={{ lineHeight: 20 }}>
            {food.matched
              ? `${food.nutritionSource} — "${food.nutritionLabel}". Adjusted by CalPro for the detected portion${
                  food.matchType === 'exact' ? '' : ` (${food.matchType} match)`
                }.`
              : 'No verified nutrition database match was found for this food — values shown as 0 rather than an unverified guess.'}
          </Text>
        </Card>
      </View>
    </Screen>
  );
}
