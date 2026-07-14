import { useRef, useState } from 'react';
import {
  FlatList,
  View,
  useWindowDimensions,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import { ArrowRight, Brain, Leaf, Shield, type LucideIcon } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { secureStorage } from '@/services/secure-storage';
import type { AuthStackParamList } from '@/navigation/AuthNavigator';
import { OnboardingDots } from '../components/OnboardingDots';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

interface Slide {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SLIDES: Slide[] = [
  {
    icon: Brain,
    title: 'AI analyzes your meal in seconds',
    description:
      'Photograph your food. Our AI identifies ingredients, estimates portions, and calculates precise macros — no manual logging required.',
  },
  {
    icon: Leaf,
    title: 'Built for Indian cuisine',
    description:
      'Over 50,000 Indian dishes in our database. Dal, biryani, thali — we understand regional variations, cooking methods, and ingredient substitutions.',
  },
  {
    icon: Shield,
    title: 'Science-backed estimates you can trust',
    description:
      'Every analysis includes a confidence score and full reasoning chain. Understand how your calories were calculated, not just what they are.',
  },
];

export function OnboardingScreen({ navigation }: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Slide>>(null);

  const isLastSlide = activeIndex === SLIDES.length - 1;

  function handleScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  }

  async function handleNext() {
    if (isLastSlide) {
      await secureStorage.setOnboardingSeen();
      navigation.replace('Welcome');
      return;
    }

    listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
  }

  function getItemLayout(_: ArrayLike<Slide> | null | undefined, index: number) {
    return { length: width, offset: width * index, index };
  }

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.title}
        getItemLayout={getItemLayout}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          <View
            style={{
              width,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: theme.spacing.xl,
            }}
          >
            <View
              style={{
                width: 92,
                height: 92,
                borderRadius: theme.radius.large,
                backgroundColor: theme.colors.background.secondary,
                borderWidth: 1,
                borderColor: theme.colors.border.subtle,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: theme.spacing.lg,
              }}
            >
              <item.icon size={40} color={theme.colors.accent.primary} strokeWidth={1.5} />
            </View>
            <Text
              variant="h2"
              weight="bold"
              style={{ textAlign: 'center', marginBottom: theme.spacing.sm }}
            >
              {item.title}
            </Text>
            <Text variant="body" color="muted" style={{ textAlign: 'center' }}>
              {item.description}
            </Text>
          </View>
        )}
      />

      <View
        style={{
          gap: theme.spacing.lg,
          paddingHorizontal: theme.spacing.lg,
          paddingBottom: theme.spacing.md,
        }}
      >
        <View style={{ alignItems: 'center' }}>
          <OnboardingDots count={SLIDES.length} activeIndex={activeIndex} />
        </View>
        <Button
          label={isLastSlide ? 'Get Started' : 'Continue'}
          icon={ArrowRight}
          onPress={handleNext}
        />
      </View>
    </Screen>
  );
}
