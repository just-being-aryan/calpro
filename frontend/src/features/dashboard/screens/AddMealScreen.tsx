import { useState } from 'react';
import { View } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { Plus } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, Button, Input, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { logMeal, lookupNutrition, type NutritionLookupResult } from '../services/dashboard.api';
import { useInvalidateDashboard } from '../hooks/use-dashboard';

type Props = NativeStackScreenProps<MainStackParamList, 'AddMeal'>;

export function AddMealScreen({ navigation }: Props) {
  const theme = useTheme();
  const invalidateDashboard = useInvalidateDashboard();
  const [foodName, setFoodName] = useState('');
  const [weightGrams, setWeightGrams] = useState('250');
  const [macros, setMacros] = useState<NutritionLookupResult | null>(null);

  const lookupMutation = useMutation({
    mutationFn: () => lookupNutrition(foodName.trim(), Number(weightGrams) || 0),
    onSuccess: setMacros,
  });

  const logMutation = useMutation({
    mutationFn: () =>
      logMeal({
        foodName: foodName.trim(),
        source: 'MANUAL',
        weightGrams: Number(weightGrams) || 0,
        calories: macros?.calories ?? 0,
        protein: macros?.protein ?? 0,
        carbs: macros?.carbs ?? 0,
        fat: macros?.fat ?? 0,
        fiber: macros?.fiber ?? null,
        nutritionSource: macros?.nutritionSource ?? null,
      }),
    onSuccess: () => {
      invalidateDashboard();
      navigation.popToTop();
    },
  });

  const macroTiles = [
    {
      label: 'Calories',
      value: macros ? `${Math.round(macros.calories)}` : '—',
      color: theme.colors.macro.calories,
    },
    {
      label: 'Protein',
      value: macros ? `${Math.round(macros.protein)}g` : '—',
      color: theme.colors.macro.protein,
    },
    {
      label: 'Carbs',
      value: macros ? `${Math.round(macros.carbs)}g` : '—',
      color: theme.colors.macro.carbs,
    },
    {
      label: 'Fat',
      value: macros ? `${Math.round(macros.fat)}g` : '—',
      color: theme.colors.macro.fat,
    },
  ];

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.lg }}>
        <Text variant="h2" weight="bold">
          Add Meal
        </Text>
        <Text variant="body" color="muted" style={{ marginTop: spacing.xxs }}>
          Log a meal manually
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md, paddingBottom: spacing.xl }}>
        <Input
          label="Food Name"
          placeholder="e.g. Dal Makhani"
          value={foodName}
          onChangeText={(text) => {
            setFoodName(text);
            setMacros(null);
          }}
          onBlur={() => {
            if (foodName.trim().length > 0) lookupMutation.mutate();
          }}
        />
        <Input
          label="Portion Weight (grams)"
          value={weightGrams}
          keyboardType="numeric"
          onChangeText={(text) => {
            setWeightGrams(text);
            setMacros(null);
          }}
          onBlur={() => {
            if (foodName.trim().length > 0) lookupMutation.mutate();
          }}
        />

        <Card>
          <Text
            variant="small"
            weight="semiBold"
            color="disabled"
            style={{ textTransform: 'uppercase', marginBottom: spacing.sm }}
          >
            Estimated Macros
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {macroTiles.map(({ label, value, color }) => (
              <View
                key={label}
                style={{
                  width: '47%',
                  backgroundColor: theme.colors.background.tertiary,
                  borderRadius: 12,
                  padding: spacing.sm,
                }}
              >
                <Text variant="body" weight="bold" style={{ color }}>
                  {value}
                </Text>
                <Text variant="small" color="muted" style={{ marginTop: 2 }}>
                  {label}
                </Text>
              </View>
            ))}
          </View>
          <Text
            variant="small"
            color="disabled"
            style={{ textAlign: 'center', marginTop: spacing.sm }}
          >
            {lookupMutation.isPending
              ? 'Looking up nutrition...'
              : macros && !macros.matched
                ? 'No verified nutrition match found for this food name'
                : 'Macros are looked up automatically once you enter a food name'}
          </Text>
        </Card>

        <Button
          label="Log Meal"
          icon={Plus}
          loading={logMutation.isPending}
          disabled={foodName.trim().length === 0}
          onPress={() => logMutation.mutate()}
        />
      </View>
    </Screen>
  );
}
