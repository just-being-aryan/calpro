import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect, Path } from 'react-native-svg';
import { ArrowRight } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button, ThemeToggleButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { AuthStackParamList } from '@/navigation/AuthNavigator';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const theme = useTheme();
  const [start, end] = theme.accentGradient;

  return (
    <Screen style={{ justifyContent: 'space-between' }}>
      <View style={{ position: 'absolute', top: spacing.md, right: spacing.md, zIndex: 1 }}>
        <ThemeToggleButton />
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Svg
          width={76}
          height={76}
          viewBox="0 0 76 76"
          fill="none"
          style={{ marginBottom: spacing.lg }}
        >
          <Defs>
            <LinearGradient id="welcomeMarkGradient" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor={start} />
              <Stop offset="100%" stopColor={end} />
            </LinearGradient>
          </Defs>
          <Rect
            x={8}
            y={8}
            width={60}
            height={60}
            rx={20}
            stroke="url(#welcomeMarkGradient)"
            strokeWidth={1.5}
            fill="none"
          />
          <Path
            d="M24 38 L34 50 L52 26"
            stroke="url(#welcomeMarkGradient)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>

        <Text variant="h1" weight="bold" style={{ textAlign: 'center', lineHeight: 36 }}>
          Know exactly{'\n'}what you eat.
        </Text>
        <Text
          variant="body"
          color="muted"
          style={{ textAlign: 'center', marginTop: spacing.sm, maxWidth: 260 }}
        >
          AI-powered nutrition tracking built for Indian cuisine. Precision you can trust.
        </Text>
      </View>

      <View style={{ gap: spacing.sm, paddingBottom: spacing.md }}>
        <Button
          label="Create Account"
          variant="primary"
          icon={ArrowRight}
          onPress={() => navigation.navigate('Register')}
        />
        <Button label="Sign In" variant="secondary" onPress={() => navigation.navigate('Login')} />
        <GoogleSignInButton />
        <Text
          variant="small"
          color="disabled"
          style={{ textAlign: 'center', marginTop: spacing.xxs }}
        >
          By continuing you agree to our Terms of Service
        </Text>
      </View>
    </Screen>
  );
}
