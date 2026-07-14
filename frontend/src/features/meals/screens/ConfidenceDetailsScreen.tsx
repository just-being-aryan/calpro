import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';

type Props = NativeStackScreenProps<MainStackParamList, 'ConfidenceDetails'>;

const RING_RADIUS = 56;
const RING_STROKE = 9;
const RING_SIZE = (RING_RADIUS + RING_STROKE) * 2 + 4;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function confidenceLabel(score: number): string {
  if (score >= 0.85) return 'High';
  if (score >= 0.6) return 'Moderate';
  return 'Low';
}

/**
 * The reference mock invents a 5th "Database Match" factor with a made-up
 * percentage. Our pipeline only produces 4 real confidence signals (see
 * ConfidenceEngine) — image quality, food-recognition confidence, weight
 * -estimation confidence, and the vision provider's own self-reported
 * confidence — so only those are shown here.
 */
export function ConfidenceDetailsScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { result } = route.params;
  const confidence = result.confidence;

  if (!confidence) {
    return (
      <Screen>
        <BackButton onPress={() => navigation.goBack()} />
        <Text variant="body" color="muted" style={{ marginTop: spacing.md }}>
          No confidence data available for this scan.
        </Text>
      </Screen>
    );
  }

  const overallPercent = Math.round(confidence.overallConfidence * 100);
  const factors = [
    {
      label: 'Image Quality',
      value: confidence.imageQualityScore,
      color: theme.colors.macro.protein,
    },
    {
      label: 'Food Recognition',
      value: confidence.averageFoodConfidence,
      color: theme.colors.accent.primary,
    },
    {
      label: 'Weight Estimation',
      value: confidence.averageWeightConfidence,
      color: theme.colors.macro.carbs,
    },
    {
      label: 'Provider Self-Assessment',
      value: confidence.providerConfidence,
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
          Confidence Score
        </Text>
        <Text variant="body" color="muted" style={{ marginTop: spacing.xxs }}>
          How certain we are about this analysis
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md, paddingBottom: spacing.xl }}>
        <View style={{ alignItems: 'center', marginBottom: spacing.xs }}>
          <View
            style={{
              width: RING_SIZE,
              height: RING_SIZE,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Svg width={RING_SIZE} height={RING_SIZE} style={{ position: 'absolute' }}>
              <Defs>
                <LinearGradient id="confGrad" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0%" stopColor={theme.colors.accent.primary} />
                  <Stop offset="100%" stopColor={theme.colors.accent.secondary} />
                </LinearGradient>
              </Defs>
              <Circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                stroke={theme.colors.background.tertiary}
                strokeWidth={RING_STROKE}
                fill="none"
              />
              <Circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                stroke="url(#confGrad)"
                strokeWidth={RING_STROKE}
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - confidence.overallConfidence)}
                fill="none"
                rotation={-90}
                origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
              />
            </Svg>
            <Text variant="hero" weight="bold" style={{ fontSize: 36, lineHeight: 38 }}>
              {overallPercent}%
            </Text>
            <Text
              variant="small"
              weight="semiBold"
              style={{
                color: theme.colors.accent.primary,
                marginTop: 2,
                textTransform: 'uppercase',
              }}
            >
              {confidenceLabel(confidence.overallConfidence)}
            </Text>
          </View>
        </View>

        <Card style={{ gap: spacing.md }}>
          {factors.map(({ label, value, color }) => (
            <View key={label}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: spacing.xxs,
                }}
              >
                <Text variant="small" weight="medium" color="secondary">
                  {label}
                </Text>
                <Text variant="small" weight="bold" style={{ color }}>
                  {Math.round(value * 100)}%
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
                  style={{
                    height: '100%',
                    width: `${Math.round(value * 100)}%`,
                    backgroundColor: color,
                    borderRadius: 3,
                  }}
                />
              </View>
            </View>
          ))}
        </Card>

        <Card>
          <Text variant="small" color="muted" style={{ lineHeight: 20 }}>
            A confidence score of <Text weight="medium">{overallPercent}%</Text> indicates{' '}
            {confidenceLabel(confidence.overallConfidence).toLowerCase()} reliability. The primary
            source of uncertainty is usually weight estimation, since the model can&apos;t measure
            the plate directly.
          </Text>
        </Card>
      </View>
    </Screen>
  );
}
