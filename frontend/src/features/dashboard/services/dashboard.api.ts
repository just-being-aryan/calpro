import { httpClient } from '@/services/http-client';

export interface LoggedMeal {
  id: string;
  foodName: string;
  imageUrl: string | null;
  source: 'SCANNED' | 'MANUAL';
  weightGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number | null;
  nutritionSource: string | null;
  confidence: number | null;
  loggedAt: string;
}

export interface DailyTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface NutritionGoals {
  calorieGoal: number;
  proteinGoal: number;
  carbGoal: number;
  fatGoal: number;
  isCustomized: boolean;
}

export interface LogMealInput {
  foodName: string;
  imageUrl?: string;
  source: 'SCANNED' | 'MANUAL';
  weightGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number | null;
  nutritionSource?: string | null;
  confidence?: number | null;
}

export interface UpdateMealInput {
  foodName?: string;
  weightGrams?: number;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  fiber?: number | null;
}

export async function logMeal(input: LogMealInput): Promise<LoggedMeal> {
  const response = await httpClient.post<{ success: true; data: LoggedMeal }>('/api/meals', input);
  return response.data.data;
}

export async function getTodayMeals(): Promise<{ meals: LoggedMeal[]; totals: DailyTotals }> {
  const response = await httpClient.get<{
    success: true;
    data: { meals: LoggedMeal[]; totals: DailyTotals };
  }>('/api/meals/today');
  return response.data.data;
}

export async function updateMeal(id: string, input: UpdateMealInput): Promise<LoggedMeal> {
  const response = await httpClient.patch<{ success: true; data: LoggedMeal }>(
    `/api/meals/${id}`,
    input,
  );
  return response.data.data;
}

export async function deleteMeal(id: string): Promise<void> {
  await httpClient.delete(`/api/meals/${id}`);
}

export async function getNutritionGoals(): Promise<NutritionGoals> {
  const response = await httpClient.get<{ success: true; data: NutritionGoals }>(
    '/api/users/goals',
  );
  return response.data.data;
}

export interface NutritionLookupResult {
  name: string;
  matched: boolean;
  matchType: 'exact' | 'alias' | 'partial' | null;
  nutritionSource: string | null;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number | null;
}

export async function lookupNutrition(
  foodName: string,
  weightGrams: number,
): Promise<NutritionLookupResult> {
  const response = await httpClient.post<{ success: true; data: NutritionLookupResult }>(
    '/api/meals/lookup-nutrition',
    { foodName, weightGrams },
  );
  return response.data.data;
}
