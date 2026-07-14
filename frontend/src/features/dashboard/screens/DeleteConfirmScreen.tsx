import { View } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text, Button } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { deleteMeal } from '../services/dashboard.api';
import { useInvalidateDashboard } from '../hooks/use-dashboard';

type Props = NativeStackScreenProps<MainStackParamList, 'DeleteConfirm'>;

export function DeleteConfirmScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { meal } = route.params;
  const invalidateDashboard = useInvalidateDashboard();

  const mutation = useMutation({
    mutationFn: () => deleteMeal(meal.id),
    onSuccess: () => {
      invalidateDashboard();
      navigation.popToTop();
    },
  });

  return (
    <Screen>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: spacing.lg,
        }}
      >
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 26,
            backgroundColor: `${theme.colors.status.error}1A`,
            borderWidth: 1,
            borderColor: `${theme.colors.status.error}33`,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: spacing.lg,
          }}
        >
          <Trash2 size={34} color={theme.colors.status.error} strokeWidth={1.5} />
        </View>
        <Text variant="h2" weight="bold" style={{ textAlign: 'center', marginBottom: spacing.sm }}>
          Delete meal?
        </Text>
        <Text variant="body" color="muted" style={{ textAlign: 'center', lineHeight: 22 }}>
          <Text weight="medium">{meal.foodName}</Text> logged at{' '}
          {new Date(meal.loggedAt).toLocaleTimeString(undefined, {
            hour: 'numeric',
            minute: '2-digit',
          })}{' '}
          will be permanently removed. This action cannot be undone.
        </Text>
      </View>

      <View style={{ paddingBottom: spacing.xl, gap: spacing.sm }}>
        <Button
          label="Delete Meal"
          variant="danger"
          icon={Trash2}
          loading={mutation.isPending}
          onPress={() => mutation.mutate()}
          style={{ backgroundColor: theme.colors.status.error }}
        />
        <Button label="Cancel" variant="secondary" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}
