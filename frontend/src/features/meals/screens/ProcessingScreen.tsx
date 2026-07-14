import { useEffect } from 'react';
import { View } from 'react-native';
import { Cpu, Check } from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withDelay,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { useMealAnalysis, ANALYSIS_STAGES } from '../hooks/use-meal-analysis';

type Props = NativeStackScreenProps<MainStackParamList, 'Processing'>;

function PulseRing({ delay, size, color }: { delay: number; size: number; color: string }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(withTiming(1.12, { duration: 1100, easing: Easing.inOut(Easing.quad) }), -1, true),
    );
    opacity.value = withDelay(
      delay,
      withRepeat(withTiming(0.35, { duration: 1100, easing: Easing.inOut(Easing.quad) }), -1, true),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1,
          borderColor: color,
        },
        style,
      ]}
    />
  );
}

function StageDot({ status, color }: { status: 'done' | 'active' | 'pending'; color: string }) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (status === 'active') {
      opacity.value = withRepeat(
        withSequence(withTiming(0.3, { duration: 500 }), withTiming(1, { duration: 500 })),
        -1,
        true,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const style = useAnimatedStyle(() => ({ opacity: status === 'active' ? opacity.value : 1 }));

  if (status === 'done') {
    return (
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: `${color}26`,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Check size={10} color={color} />
      </View>
    );
  }

  return (
    <View
      style={{
        width: 20,
        height: 20,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: status === 'active' ? `${color}1A` : 'transparent',
        borderWidth: status === 'active' ? 2 : 0,
        borderColor: `${color}66`,
      }}
    >
      {status === 'active' ? (
        <Animated.View
          style={[{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }, style]}
        />
      ) : null}
    </View>
  );
}

export function ProcessingScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { imageUri, imageUrl } = route.params;
  const { stageIndex, state } = useMealAnalysis(imageUrl);

  useEffect(() => {
    if (state.status === 'error') {
      navigation.replace('AnalysisError', { message: state.message });
      return;
    }

    if (state.status !== 'done') return;

    if (state.result.status === 'low_quality_image') {
      navigation.replace('LowQualityImage', { issues: state.result.issues });
    } else if (state.result.status === 'no_food_detected') {
      navigation.replace('UnsupportedImage');
    } else {
      navigation.replace('AnalysisResult', { imageUri, imageUrl, result: state.result });
    }
  }, [state, navigation, imageUri, imageUrl]);

  return (
    <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 144,
          height: 144,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <PulseRing delay={0} size={112} color={theme.colors.accent.primary} />
        <PulseRing delay={380} size={80} color={theme.colors.accent.primary} />
        <PulseRing delay={760} size={48} color={theme.colors.accent.primary} />
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: `${theme.colors.accent.primary}14`,
            borderWidth: 1,
            borderColor: `${theme.colors.accent.primary}66`,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Cpu size={20} color={theme.colors.accent.primary} strokeWidth={1.5} />
        </View>
      </View>

      <Text variant="h3" weight="semiBold" style={{ marginBottom: spacing.xxs }}>
        Analyzing meal
      </Text>
      <Text
        variant="caption"
        weight="medium"
        style={{ color: theme.colors.accent.primary, marginBottom: spacing.lg }}
      >
        {ANALYSIS_STAGES[stageIndex]}...
      </Text>

      <View
        style={{
          width: 220,
          height: 4,
          borderRadius: 2,
          backgroundColor: theme.colors.background.tertiary,
          overflow: 'hidden',
          marginBottom: spacing.xl,
        }}
      >
        <View
          style={{
            width: `${((stageIndex + 1) / ANALYSIS_STAGES.length) * 100}%`,
            height: '100%',
            backgroundColor: theme.colors.accent.primary,
          }}
        />
      </View>

      <View style={{ width: '100%', gap: spacing.sm }}>
        {ANALYSIS_STAGES.map((stage, index) => {
          const status = index < stageIndex ? 'done' : index === stageIndex ? 'active' : 'pending';
          return (
            <View
              key={stage}
              style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}
            >
              <StageDot status={status} color={theme.colors.accent.primary} />
              <Text
                variant="caption"
                weight="medium"
                color={
                  status === 'pending' ? 'disabled' : status === 'active' ? 'primary' : 'muted'
                }
              >
                {stage}
              </Text>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
