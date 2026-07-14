import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, Button, Input, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { updateMeal, lookupNutrition } from '../services/dashboard.api';
import { useInvalidateDashboard } from '../hooks/use-dashboard';

type Props = NativeStackScreenProps<MainStackParamList, 'EditMeal'>;

export function EditMealScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { meal } = route.params;
  const invalidateDashboard = useInvalidateDashboard();

  const [foodName, setFoodName] = useState(meal.foodName);
  const [weightGrams, setWeightGrams] = useState(String(Math.round(meal.weightGrams)));
  const [macros, setMacros] = useState({
    calories: meal.calories,
    protein: meal.protein,
    carbs: meal.carbs,
    fat: meal.fat,
    fiber: meal.fiber,
  });

  const recalcMutation = useMutation({
    mutationFn: () => lookupNutrition(foodName.trim(), Number(weightGrams) || 0),
    onSuccess: (result) => {
      if (result.matched) {
        setMacros({
          calories: result.calories,
          protein: result.protein,
          carbs: result.carbs,
          fat: result.fat,
          fiber: result.fiber,
        });
      }
    },
  });

  const saveMutation = useMutation({
    mutationFn: () =>
      updateMeal(meal.id, {
        foodName: foodName.trim(),
        weightGrams: Number(weightGrams) || meal.weightGrams,
        ...macros,
      }),
    onSuccess: () => {
      invalidateDashboard();
      navigation.popToTop();
    },
  });

  const macroTiles = [
    { label: 'kcal', value: `${Math.round(macros.calories)}`, color: theme.colors.macro.calories },
    {
      label: 'Protein',
      value: `${Math.round(macros.protein)}g`,
      color: theme.colors.macro.protein,
    },
    { label: 'Carbs', value: `${Math.round(macros.carbs)}g`, color: theme.colors.macro.carbs },
    { label: 'Fat', value: `${Math.round(macros.fat)}g`, color: theme.colors.macro.fat },
  ];

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.lg }}>
        <Text variant="h2" weight="bold">
          Edit Meal
        </Text>
        <Text variant="body" color="muted" style={{ marginTop: spacing.xxs }}>
          Modify saved meal details
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md, paddingBottom: spacing.xl }}>
        <Input
          label="Food Name"
          value={foodName}
          onChangeText={setFoodName}
          onBlur={() => recalcMutation.mutate()}
        />
        <Input
          label="Portion Weight (grams)"
          value={weightGrams}
          keyboardType="numeric"
          onChangeText={setWeightGrams}
          onBlur={() => recalcMutation.mutate()}
        />

        <Card>
          <Text
            variant="small"
            weight="semiBold"
            color="disabled"
            style={{ textTransform: 'uppercase', marginBottom: spacing.sm }}
          >
            Recalculated Macros
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {macroTiles.map(({ label, value, color }) => (
              <View key={label} style={{ alignItems: 'center' }}>
                <Text variant="title" weight="bold" style={{ color }}>
                  {value}
                </Text>
                <Text variant="small" color="disabled" style={{ marginTop: 2 }}>
                  {label}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        <Button
          label="Save Changes"
          loading={saveMutation.isPending}
          onPress={() => saveMutation.mutate()}
        />

        <Pressable onPress={() => navigation.replace('DeleteConfirm', { meal })}>
          <View
            style={{
              height: 48,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              gap: spacing.xxs,
              backgroundColor: `${theme.colors.status.error}0F`,
              borderWidth: 1,
              borderColor: `${theme.colors.status.error}26`,
            }}
          >
            <Trash2 size={15} color={theme.colors.status.error} />
            <Text variant="small" weight="semiBold" style={{ color: theme.colors.status.error }}>
              Delete Meal
            </Text>
          </View>
        </Pressable>
      </View>
    </Screen>
  );
}
