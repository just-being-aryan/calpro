import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { ChevronDown, ChevronUp } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'AIReasoning'>;

/**
 * Unlike the reference mock (which shows invented explanatory prose per
 * section), every line here is built directly from the real pipeline output —
 * detected food names/confidence, actual weight estimates, the real cooking
 * style assessment, real visible ingredients, and which nutrition sources
 * actually matched. Nothing here is generated or guessed text.
 */
export function AIReasoningScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { result } = route.params;
  const [open, setOpen] = useState<number | null>(0);

  const sections = [
    {
      title: 'Food Recognition',
      body: result.foods.length
        ? result.foods
            .map(
              (f) =>
                `${f.name}${f.matched ? ` — matched via ${f.matchType} (${f.nutritionSource})` : ' — no nutrition match'}`,
            )
            .join('\n')
        : 'No foods detected.',
    },
    {
      title: 'Portion & Weight Estimation',
      body: result.foods.length
        ? result.foods.map((f) => `${f.name}: ~${f.weightGrams}g`).join('\n')
        : 'No weight estimates available.',
    },
    result.cookingStyle
      ? {
          title: 'Cooking Style',
          body: `Detected style: ${result.cookingStyle.style}\nRichness: ${result.cookingStyle.richness.replace('_', ' ')}\nHomemade probability: ${Math.round(result.cookingStyle.homemadeProbability * 100)}%\nRestaurant probability: ${Math.round(result.cookingStyle.restaurantProbability * 100)}%\nFat richness multiplier applied: ${result.cookingStyle.richnessMultiplier}x`,
        }
      : null,
    result.ingredients
      ? {
          title: 'Ingredients Detected',
          body: `Visible: ${result.ingredients.visibleIngredients.join(', ') || 'none listed'}\nProbability of additional hidden ingredients (oil, ghee, etc.): ${Math.round(result.ingredients.hiddenIngredientProbability * 100)}%`,
        }
      : null,
    {
      title: 'Nutrition Match',
      body: result.foods.length
        ? result.foods
            .map((f) =>
              f.matched
                ? `${f.name} matched "${f.nutritionLabel}" from ${f.nutritionSource}`
                : `${f.name}: no verified database match found — shown as 0 rather than guessed`,
            )
            .join('\n')
        : 'No nutrition matches to report.',
    },
    result.providerMetadata
      ? {
          title: 'Analysis Details',
          body: `Vision provider: ${result.providerMetadata.provider}\nModel: ${result.providerMetadata.model}\nProcessing time: ${(result.providerMetadata.processingTimeMs / 1000).toFixed(1)}s`,
        }
      : null,
  ].filter((section): section is { title: string; body: string } => section !== null);

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.lg }}>
        <Text variant="h2" weight="bold">
          AI Reasoning
        </Text>
        <Text variant="body" color="muted" style={{ marginTop: spacing.xxs }}>
          How this analysis was performed
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.xs, paddingBottom: spacing.xl }}>
        {sections.map((section, index) => (
          <Card key={section.title} style={{ padding: 0, overflow: 'hidden' }}>
            <Pressable
              onPress={() => setOpen(open === index ? null : index)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: `${theme.colors.accent.primary}1A`,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    variant="small"
                    weight="bold"
                    style={{ color: theme.colors.accent.primary }}
                  >
                    {index + 1}
                  </Text>
                </View>
                <Text variant="body" weight="semiBold">
                  {section.title}
                </Text>
              </View>
              {open === index ? (
                <ChevronUp size={14} color={theme.colors.text.disabled} />
              ) : (
                <ChevronDown size={14} color={theme.colors.text.disabled} />
              )}
            </Pressable>
            {open === index ? (
              <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md }}>
                <Text variant="small" color="muted" style={{ lineHeight: 20 }}>
                  {section.body}
                </Text>
              </View>
            ) : null}
          </Card>
        ))}
      </View>
    </Screen>
  );
}
