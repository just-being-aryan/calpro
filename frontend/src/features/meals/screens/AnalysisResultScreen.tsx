import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { useMutation } from '@tanstack/react-query';
import { Edit3 } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, Button, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing, radius } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import type { FoodMacroResult } from '../services/ai.api';
import { logMeal } from '@/features/dashboard/services/dashboard.api';
import { useInvalidateDashboard } from '@/features/dashboard/hooks/use-dashboard';

type Props = NativeStackScreenProps<MainStackParamList, 'AnalysisResult'>;

const MACRO_ROWS = [
  { key: 'protein' as const, label: 'Protein', colorKey: 'protein' as const },
  { key: 'carbs' as const, label: 'Carbs', colorKey: 'carbs' as const },
  { key: 'fat' as const, label: 'Fat', colorKey: 'fat' as const },
];

/**
 * Phase 6 Results screen, matching the reference design's food-hero + macro-card
 * layout. The reference mock assumes a single detected food per scan; our
 * pipeline supports multiple foods per image (confirmed in live testing), so
 * the header shows the combined totals and each detected food gets its own
 * row below, linking to its own Food Details / Nutrition Details.
 */
export function AnalysisResultScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { imageUri, imageUrl } = route.params;
  const [result, setResult] = useState(route.params.result);
  const [foods, setFoods] = useState(route.params.result.foods);
  const invalidateDashboard = useInvalidateDashboard();

  const saveMealMutation = useMutation({
    mutationFn: () =>
      Promise.all(
        foods.map((food) =>
          logMeal({
            foodName: food.name,
            imageUrl,
            source: 'SCANNED',
            weightGrams: food.weightGrams,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
            fiber: food.fiber,
            nutritionSource: food.nutritionSource,
            confidence: result.confidence?.overallConfidence ?? null,
          }),
        ),
      ),
    onSuccess: () => {
      invalidateDashboard();
      navigation.popToTop();
    },
  });

  const primaryFood = foods[0];
  const totals = foods.reduce(
    (acc, food) => ({
      calories: acc.calories + food.calories,
      protein: acc.protein + food.protein,
      carbs: acc.carbs + food.carbs,
      fat: acc.fat + food.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
  const totalWeightGrams = foods.reduce((sum, food) => sum + food.weightGrams, 0);
  const confidencePercent = result.confidence
    ? Math.round(result.confidence.overallConfidence * 100)
    : null;

  function handleFoodUpdated(index: number, updated: FoodMacroResult) {
    setFoods((prev) => prev.map((food, i) => (i === index ? updated : food)));
  }

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View
        style={{
          height: 208,
          backgroundColor: theme.colors.background.secondary,
        }}
      >
        <Image
          source={{ uri: imageUri }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            paddingHorizontal: spacing.md,
            paddingTop: 48,
          }}
        >
          <BackButton light onPress={() => navigation.popToTop()} />
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm, gap: spacing.md }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flex: 1, paddingRight: spacing.sm }}>
            <Text variant="h2" weight="bold" numberOfLines={2}>
              {primaryFood?.name ?? 'Meal'}
              {foods.length > 1 ? ` +${foods.length - 1} more` : ''}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: spacing.xxs,
                marginTop: spacing.xxs,
              }}
            >
              {result.cookingStyle ? <Badge label={result.cookingStyle.style} /> : null}
              {confidencePercent !== null ? (
                <Pressable onPress={() => navigation.navigate('ConfidenceDetails', { result })}>
                  <Badge label={`${confidencePercent}% Confidence`} accent />
                </Pressable>
              ) : null}
            </View>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text variant="hero" weight="bold" style={{ fontSize: 32, lineHeight: 34 }}>
              {Math.round(totals.calories)}
            </Text>
            <Text
              variant="small"
              color="muted"
              weight="medium"
              style={{ textTransform: 'uppercase' }}
            >
              kcal
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          {MACRO_ROWS.map(({ key, label, colorKey }) => (
            <Card key={key} style={{ flex: 1, padding: spacing.sm }}>
              <View
                style={{
                  height: 6,
                  width: 20,
                  borderRadius: 3,
                  backgroundColor: theme.colors.macro[colorKey],
                  marginBottom: spacing.xs,
                }}
              />
              <Text variant="title" weight="bold">
                {Math.round(totals[key])}g
              </Text>
              <Text variant="small" color="muted" style={{ marginTop: 2 }}>
                {label}
              </Text>
            </Card>
          ))}
        </View>

        <Card style={{ gap: spacing.xs }}>
          <DetailRow label="Estimated Weight" value={`${Math.round(totalWeightGrams)}g`} />
          {result.cookingStyle ? (
            <DetailRow
              label="Cooking Style"
              value={`${result.cookingStyle.style}, ${result.cookingStyle.richness.replace('_', ' ')}`}
            />
          ) : null}
          <DetailRow label="Nutrition Source" value={describeSources(foods)} />
        </Card>

        {foods.length > 0 ? (
          <View style={{ gap: spacing.xs }}>
            <Text
              variant="caption"
              weight="semiBold"
              color="muted"
              style={{ textTransform: 'uppercase' }}
            >
              Detected Items
            </Text>
            {foods.map((food, index) => (
              <Pressable
                key={`${food.name}-${index}`}
                onPress={() => navigation.navigate('FoodDetails', { food, imageUri })}
              >
                <Card
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <View style={{ flex: 1, paddingRight: spacing.sm }}>
                    <Text variant="body" weight="semiBold" numberOfLines={1}>
                      {food.name}
                    </Text>
                    <Text variant="small" color="muted" style={{ marginTop: 2 }}>
                      {food.weightGrams}g
                      {food.matched ? ` · ${food.nutritionSource}` : ' · no nutrition match found'}
                    </Text>
                  </View>
                  <Text variant="title" weight="bold">
                    {Math.round(food.calories)}
                  </Text>
                </Card>
              </Pressable>
            ))}
          </View>
        ) : null}

        <Pressable onPress={() => navigation.navigate('AIReasoning', { result })}>
          <Card>
            <Text variant="caption" weight="semiBold" style={{ color: theme.colors.status.info }}>
              How this was analyzed
            </Text>
            <Text variant="small" color="muted" style={{ marginTop: 2 }}>
              See the AI reasoning behind this result
            </Text>
          </Card>
        </Pressable>

        {result.clarificationRecommendation ? (
          <Card>
            <Text variant="caption" weight="semiBold" style={{ color: theme.colors.status.info }}>
              One thing that would help
            </Text>
            <Text variant="body" style={{ marginTop: spacing.xxs }}>
              {result.clarificationRecommendation}
            </Text>
          </Card>
        ) : null}

        <View style={{ gap: spacing.sm, paddingBottom: spacing.xl }}>
          <Button
            label="Save Meal"
            loading={saveMealMutation.isPending}
            onPress={() => saveMealMutation.mutate()}
          />
          <Button
            label="Edit Details"
            variant="secondary"
            leadingIcon={<Edit3 size={14} color={theme.colors.text.secondary} />}
            onPress={() => {
              if (!primaryFood) return;
              navigation.navigate('ManualCorrections', {
                food: primaryFood,
                onSave: (updated) => {
                  handleFoodUpdated(0, updated);
                  setResult((prev) => ({ ...prev }));
                },
              });
            }}
          />
        </View>
      </View>
    </Screen>
  );
}

function Badge({ label, accent = false }: { label: string; accent?: boolean }) {
  const theme = useTheme();
  return (
    <View
      style={{
        paddingHorizontal: spacing.xs,
        paddingVertical: 4,
        borderRadius: radius.chip,
        backgroundColor: accent
          ? `${theme.colors.accent.secondary}1A`
          : theme.colors.background.tertiary,
        borderWidth: accent ? 1 : 0,
        borderColor: `${theme.colors.accent.secondary}33`,
      }}
    >
      <Text
        variant="small"
        weight={accent ? 'semiBold' : 'medium'}
        style={{ color: accent ? theme.colors.accent.secondary : theme.colors.text.muted }}
      >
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

function describeSources(foods: FoodMacroResult[]): string {
  const sources = Array.from(new Set(foods.filter((f) => f.matched).map((f) => f.nutritionSource)));
  if (sources.length === 0) return 'No verified match';
  return sources.join(' + ');
}
