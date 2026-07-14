import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Info } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, Button, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing, radius } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import type { FoodMacroResult } from '../services/ai.api';

type Props = NativeStackScreenProps<MainStackParamList, 'ManualCorrections'>;

const PORTION_OPTIONS = [
  { id: 'half', label: 'Half', ratio: 0.5 },
  { id: 'regular', label: 'Regular', ratio: 1 },
  { id: 'large', label: 'Large', ratio: 1.4 },
  { id: 'extra', label: 'Extra', ratio: 2 },
] as const;

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Portion correction recomputes macros client-side from the food's real
 * per-100g baseline (returned by the backend) — pure math, no re-guessing.
 * Cooking style is shown but not editable here: changing it would require
 * re-applying MacroEngine's richness logic, which isn't wired up yet, so this
 * is honestly presented as read-only rather than a fake working control.
 */
export function ManualCorrectionsScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { food, onSave } = route.params;
  const [portionId, setPortionId] = useState<(typeof PORTION_OPTIONS)[number]['id']>('regular');

  const baseWeight = food.weightGrams;

  function computeForRatio(ratio: number): FoodMacroResult {
    const newWeight = Math.round(baseWeight * ratio);
    if (!food.per100g) {
      return { ...food, weightGrams: newWeight };
    }
    const scale = newWeight / 100;
    return {
      ...food,
      weightGrams: newWeight,
      calories: round(food.per100g.calories * scale),
      protein: round(food.per100g.protein * scale),
      carbs: round(food.per100g.carbs * scale),
      fat: round(food.per100g.fat * scale),
      fiber: food.per100g.fiber !== null ? round(food.per100g.fiber * scale) : null,
    };
  }

  const selectedRatio = PORTION_OPTIONS.find((p) => p.id === portionId)?.ratio ?? 1;
  const preview = computeForRatio(selectedRatio);

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.lg }}>
        <Text variant="h2" weight="bold">
          Edit Details
        </Text>
        <Text variant="body" color="muted" style={{ marginTop: spacing.xxs }}>
          Correct the AI analysis if needed
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xl }}>
        <View>
          <Text
            variant="small"
            weight="semiBold"
            color="disabled"
            style={{ textTransform: 'uppercase', marginBottom: spacing.xs }}
          >
            Food Name
          </Text>
          <Card>
            <Text variant="body">{food.name}</Text>
          </Card>
        </View>

        <View>
          <Text
            variant="small"
            weight="semiBold"
            color="disabled"
            style={{ textTransform: 'uppercase', marginBottom: spacing.xs }}
          >
            Portion Size
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.xs }}>
            {PORTION_OPTIONS.map(({ id, label, ratio }) => {
              const selected = id === portionId;
              return (
                <Pressable
                  key={id}
                  onPress={() => setPortionId(id)}
                  style={{
                    flex: 1,
                    paddingVertical: spacing.sm,
                    borderRadius: radius.medium,
                    alignItems: 'center',
                    backgroundColor: selected
                      ? `${theme.colors.accent.primary}1A`
                      : theme.colors.background.secondary,
                    borderWidth: 1,
                    borderColor: selected
                      ? `${theme.colors.accent.primary}4D`
                      : theme.colors.border.subtle,
                  }}
                >
                  <Text
                    variant="small"
                    weight="semiBold"
                    style={{
                      color: selected ? theme.colors.accent.primary : theme.colors.text.muted,
                    }}
                  >
                    {label}
                  </Text>
                  <Text
                    variant="small"
                    style={{
                      color: selected ? theme.colors.accent.primary : theme.colors.text.muted,
                      opacity: 0.7,
                      marginTop: 2,
                    }}
                  >
                    {Math.round(baseWeight * ratio)}g
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Card style={{ gap: spacing.xxs }}>
          <Text variant="small" color="muted" style={{ textTransform: 'uppercase' }}>
            Recalculated
          </Text>
          <Text variant="title" weight="bold">
            {Math.round(preview.calories)} kcal
          </Text>
          <Text variant="small" color="secondary">
            {Math.round(preview.protein)}g protein · {Math.round(preview.carbs)}g carbs ·{' '}
            {Math.round(preview.fat)}g fat
          </Text>
        </Card>

        <Card
          style={{
            backgroundColor: `${theme.colors.status.warning}0D`,
            borderColor: `${theme.colors.status.warning}33`,
          }}
        >
          <View style={{ flexDirection: 'row', gap: spacing.xs }}>
            <Info size={15} color={theme.colors.status.warning} style={{ marginTop: 2 }} />
            <Text variant="small" color="secondary" style={{ flex: 1, lineHeight: 20 }}>
              Calorie values are recalculated automatically from the portion size. Manual calorie
              editing isn&apos;t supported, to keep numbers grounded in real nutrition data.
            </Text>
          </View>
        </Card>

        <Button
          label="Save Corrections"
          onPress={() => {
            onSave(preview);
            navigation.goBack();
          }}
        />
      </View>
    </Screen>
  );
}
