import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text, BrandMark } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { motion, spacing } from '@/theme';
import { secureStorage } from '@/services/secure-storage';
import type { AuthStackParamList } from '@/navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

const MIN_DISPLAY_MS = 2000;

export function SplashScreen({ navigation }: Props) {
  const theme = useTheme();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(16);

  const contentStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: motion.duration.slow,
      easing: Easing.out(Easing.quad),
    });
    translateY.value = withTiming(0, {
      duration: motion.duration.slow,
      easing: Easing.out(Easing.quad),
    });

    let cancelled = false;
    const startedAt = Date.now();

    async function proceed() {
      const onboardingSeen = await secureStorage.getOnboardingSeen();
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

      setTimeout(() => {
        if (cancelled) return;
        navigation.replace(onboardingSeen ? 'Welcome' : 'Onboarding');
      }, remaining);
    }

    void proceed();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <Animated.View style={[styles.content, contentStyle]}>
        <View style={styles.markWrapper}>
          <View
            style={[
              styles.glow,
              {
                backgroundColor: theme.colors.accent.primary,
                shadowColor: theme.colors.accent.primary,
              },
            ]}
          />
          <BrandMark size={84} />
        </View>

        <View style={{ alignItems: 'center' }}>
          <Text variant="h1" weight="bold">
            CalPro
          </Text>
          <Text
            variant="small"
            color="muted"
            weight="medium"
            style={{
              textTransform: 'uppercase',
              letterSpacing: 2.4,
              marginTop: spacing.xxs,
            }}
          >
            Precision Nutrition
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    gap: spacing.md,
  },
  markWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    opacity: 0.25,
    shadowOpacity: 0.6,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
  },
});
