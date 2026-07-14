import { Alert, Pressable, ScrollView, View } from 'react-native';
import { Camera, Clock, Home, User, Utensils } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Card, ThemeToggleButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing, radius } from '@/theme';
import { useAuthStore } from '@/store/auth-store';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { useDashboard } from '../hooks/use-dashboard';
import { CalorieRing } from '../components/CalorieRing';
import { MacroBar } from '../components/MacroBar';

type Props = NativeStackScreenProps<MainStackParamList, 'Home'>;

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

function formatDate(): string {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });
}

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardScreen({ navigation }: Props) {
  const theme = useTheme();
  const user = useAuthStore((state) => state.user);
  const { meals, totals, goals, isLoading } = useDashboard();

  const goal = goals?.calorieGoal ?? 2000;
  const remaining = Math.max(0, Math.round(goal - totals.calories));

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.xs,
            paddingBottom: spacing.md,
          }}
        >
          <View>
            <Text variant="small" color="disabled" weight="medium">
              {formatDate()}
            </Text>
            <Text variant="h3" weight="bold" style={{ marginTop: 2 }}>
              {greeting()}
              {user?.name ? `, ${user.name.split(' ')[0]}` : ''}
            </Text>
          </View>
          <ThemeToggleButton />
        </View>

        <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md, paddingBottom: 120 }}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
            <CalorieRing consumed={totals.calories} goal={goal} />
            <View style={{ gap: spacing.sm }}>
              <View>
                <Text
                  variant="small"
                  weight="semiBold"
                  color="disabled"
                  style={{ textTransform: 'uppercase' }}
                >
                  Remaining
                </Text>
                <Text variant="h3" weight="bold">
                  {remaining}
                </Text>
                <Text variant="small" color="muted">
                  kcal left today
                </Text>
              </View>
            </View>
          </Card>

          {goals ? (
            <Card style={{ gap: spacing.md }}>
              <MacroBar
                label="Protein"
                value={totals.protein}
                total={goals.proteinGoal}
                color={theme.colors.macro.protein}
              />
              <MacroBar
                label="Carbohydrates"
                value={totals.carbs}
                total={goals.carbGoal}
                color={theme.colors.macro.carbs}
              />
              <MacroBar
                label="Fat"
                value={totals.fat}
                total={goals.fatGoal}
                color={theme.colors.macro.fat}
              />
            </Card>
          ) : null}

          <View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: spacing.sm,
              }}
            >
              <Text variant="body" weight="semiBold">
                Today&apos;s Meals
              </Text>
            </View>

            {isLoading ? (
              <Text variant="small" color="muted">
                Loading...
              </Text>
            ) : meals.length === 0 ? (
              <Card>
                <Text variant="small" color="muted" style={{ textAlign: 'center' }}>
                  No meals logged yet today. Scan a meal or add one manually.
                </Text>
              </Card>
            ) : (
              <View style={{ gap: spacing.xs }}>
                {meals.map((meal) => (
                  <Pressable
                    key={meal.id}
                    onPress={() => navigation.navigate('MealDetails', { meal })}
                  >
                    <Card
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: spacing.sm,
                        padding: spacing.sm,
                      }}
                    >
                      <View
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: radius.medium,
                          backgroundColor: theme.colors.background.tertiary,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Utensils size={16} color={theme.colors.text.disabled} strokeWidth={1.5} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text variant="small" weight="semiBold" numberOfLines={1}>
                          {meal.foodName}
                        </Text>
                        <Text variant="small" color="disabled" style={{ marginTop: 2 }}>
                          {formatTime(meal.loggedAt)} · {Math.round(meal.protein)}g protein
                        </Text>
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text variant="body" weight="bold">
                          {Math.round(meal.calories)}
                        </Text>
                        <Text variant="small" color="disabled">
                          kcal
                        </Text>
                      </View>
                    </Card>
                  </Pressable>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <Pressable
        onPress={() => navigation.navigate('Camera')}
        style={{
          position: 'absolute',
          bottom: 96,
          right: spacing.lg,
          width: 56,
          height: 56,
          borderRadius: 28,
          overflow: 'hidden',
        }}
      >
        <LinearGradient
          colors={theme.accentGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <Camera size={22} color={theme.colors.text.inverse} />
        </LinearGradient>
      </Pressable>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          paddingTop: spacing.sm,
          paddingBottom: spacing.xl,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border.subtle,
          backgroundColor: theme.colors.background.primary,
        }}
      >
        <BottomNavItem icon={Home} label="Today" active onPress={() => {}} />
        <BottomNavItem
          icon={Clock}
          label="History"
          onPress={() => Alert.alert('Coming soon', 'Meal history arrives in Phase 8.')}
        />
        <BottomNavItem
          icon={User}
          label="Profile"
          onPress={() => Alert.alert('Coming soon', 'Profile & settings arrive in a later phase.')}
        />
      </View>
    </Screen>
  );
}

function BottomNavItem({
  icon: Icon,
  label,
  active = false,
  onPress,
}: {
  icon: typeof Home;
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  const color = active ? theme.colors.accent.primary : theme.colors.text.disabled;

  return (
    <Pressable onPress={onPress} style={{ alignItems: 'center', gap: 4, minWidth: 72 }}>
      <Icon size={22} color={color} strokeWidth={active ? 2 : 1.5} />
      <Text variant="small" weight="medium" style={{ color }}>
        {label}
      </Text>
    </Pressable>
  );
}
