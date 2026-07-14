import { useQuery, useQueryClient } from '@tanstack/react-query';

import { getTodayMeals, getNutritionGoals } from '../services/dashboard.api';

export const DASHBOARD_QUERY_KEYS = {
  todayMeals: ['meals', 'today'] as const,
  goals: ['users', 'goals'] as const,
};

export function useDashboard() {
  const mealsQuery = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.todayMeals,
    queryFn: getTodayMeals,
  });

  const goalsQuery = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.goals,
    queryFn: getNutritionGoals,
  });

  return {
    meals: mealsQuery.data?.meals ?? [],
    totals: mealsQuery.data?.totals ?? { calories: 0, protein: 0, carbs: 0, fat: 0 },
    goals: goalsQuery.data,
    isLoading: mealsQuery.isLoading || goalsQuery.isLoading,
    isError: mealsQuery.isError || goalsQuery.isError,
    refetch: () => {
      mealsQuery.refetch();
      goalsQuery.refetch();
    },
  };
}

export function useInvalidateDashboard() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: DASHBOARD_QUERY_KEYS.todayMeals });
  };
}
