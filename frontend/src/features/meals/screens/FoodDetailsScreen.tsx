import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { ArrowRight, X } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing, radius } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'FoodDetails'>;

/**
 * The reference mock includes invented "Category / Cuisine / About" copy for
 * the dish. Our Food records don't carry that descriptive text (only name,
 * category, cuisine flags, and macros) — rather than write plausible-sounding
 * prose about a specific dish, this only shows fields we actually have.
 */
export function FoodDetailsScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { food, imageUri } = route.params;

  return (
    <Screen scrollable style={{ paddingHorizontal: 0 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.sm,
          paddingBottom: spacing.md,
        }}
      >
        <Text variant="h3" weight="bold" style={{ flex: 1 }} numberOfLines={1}>
          {food.name}
        </Text>
        <Pressable
          onPress={() => navigation.goBack()}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: theme.colors.background.tertiary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} color={theme.colors.text.muted} />
        </Pressable>
      </View>

      <View
        style={{
          marginHorizontal: spacing.lg,
          height: 160,
          borderRadius: radius.large,
          overflow: 'hidden',
          backgroundColor: theme.colors.background.secondary,
          marginBottom: spacing.md,
        }}
      >
        <Image
          source={{ uri: imageUri }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xl }}>
        <Card style={{ gap: spacing.xs }}>
          <DetailRow label="Estimated Weight" value={`${food.weightGrams}g`} />
          <DetailRow
            label="Nutrition Match"
            value={food.matched ? `${food.matchType} match` : 'No match found'}
          />
          {food.matched ? (
            <>
              <DetailRow label="Matched To" value={food.nutritionLabel ?? food.name} />
              <DetailRow label="Nutrition Source" value={food.nutritionSource ?? 'Unknown'} />
            </>
          ) : null}
        </Card>

        {!food.matched ? (
          <Card>
            <Text variant="small" color="muted" style={{ lineHeight: 20 }}>
              This dish isn&apos;t in our verified nutrition database yet, so no calorie/macro
              values are shown — we don&apos;t guess.
            </Text>
          </Card>
        ) : null}

        <Button
          label="View Nutrition Details"
          icon={ArrowRight}
          onPress={() => navigation.navigate('NutritionDetails', { food })}
        />
      </View>
    </Screen>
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
