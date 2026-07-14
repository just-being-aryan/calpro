import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CameraScreen } from '@/features/meals/screens/CameraScreen';
import { ImagePreviewScreen } from '@/features/meals/screens/ImagePreviewScreen';
import { UploadProgressScreen } from '@/features/meals/screens/UploadProgressScreen';
import { ProcessingScreen } from '@/features/meals/screens/ProcessingScreen';
import { AnalysisResultScreen } from '@/features/meals/screens/AnalysisResultScreen';
import { LowQualityImageScreen } from '@/features/meals/screens/LowQualityImageScreen';
import { UnsupportedImageScreen } from '@/features/meals/screens/UnsupportedImageScreen';
import { AnalysisErrorScreen } from '@/features/meals/screens/AnalysisErrorScreen';
import { AIReasoningScreen } from '@/features/meals/screens/AIReasoningScreen';
import { ConfidenceDetailsScreen } from '@/features/meals/screens/ConfidenceDetailsScreen';
import { NutritionDetailsScreen } from '@/features/meals/screens/NutritionDetailsScreen';
import { FoodDetailsScreen } from '@/features/meals/screens/FoodDetailsScreen';
import { ManualCorrectionsScreen } from '@/features/meals/screens/ManualCorrectionsScreen';
import { DashboardScreen } from '@/features/dashboard/screens/DashboardScreen';
import { MealDetailsScreen } from '@/features/dashboard/screens/MealDetailsScreen';
import { AddMealScreen } from '@/features/dashboard/screens/AddMealScreen';
import { EditMealScreen } from '@/features/dashboard/screens/EditMealScreen';
import { DeleteConfirmScreen } from '@/features/dashboard/screens/DeleteConfirmScreen';
import type { AnalyzeImageResult, FoodMacroResult } from '@/features/meals/services/ai.api';
import type { LoggedMeal } from '@/features/dashboard/services/dashboard.api';

export type MainStackParamList = {
  Home: undefined;
  Camera: undefined;
  ImagePreview: { imageUri: string };
  UploadProgress: { imageUri: string };
  Processing: { imageUri: string; imageUrl: string };
  AnalysisResult: { imageUri: string; imageUrl: string; result: AnalyzeImageResult };
  LowQualityImage: { issues: string[] };
  UnsupportedImage: undefined;
  AnalysisError: { message: string };
  AIReasoning: { result: AnalyzeImageResult };
  ConfidenceDetails: { result: AnalyzeImageResult };
  NutritionDetails: { food: FoodMacroResult };
  FoodDetails: { food: FoodMacroResult; imageUri: string };
  ManualCorrections: { food: FoodMacroResult; onSave: (updated: FoodMacroResult) => void };
  MealDetails: { meal: LoggedMeal };
  AddMeal: undefined;
  EditMeal: { meal: LoggedMeal };
  DeleteConfirm: { meal: LoggedMeal };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={DashboardScreen} />
      <Stack.Screen name="Camera" component={CameraScreen} />
      <Stack.Screen name="ImagePreview" component={ImagePreviewScreen} />
      <Stack.Screen name="UploadProgress" component={UploadProgressScreen} />
      <Stack.Screen name="Processing" component={ProcessingScreen} />
      <Stack.Screen name="AnalysisResult" component={AnalysisResultScreen} />
      <Stack.Screen name="LowQualityImage" component={LowQualityImageScreen} />
      <Stack.Screen name="UnsupportedImage" component={UnsupportedImageScreen} />
      <Stack.Screen name="AnalysisError" component={AnalysisErrorScreen} />
      <Stack.Screen name="AIReasoning" component={AIReasoningScreen} />
      <Stack.Screen name="ConfidenceDetails" component={ConfidenceDetailsScreen} />
      <Stack.Screen name="NutritionDetails" component={NutritionDetailsScreen} />
      <Stack.Screen name="FoodDetails" component={FoodDetailsScreen} />
      <Stack.Screen name="ManualCorrections" component={ManualCorrectionsScreen} />
      <Stack.Screen name="MealDetails" component={MealDetailsScreen} />
      <Stack.Screen name="AddMeal" component={AddMealScreen} />
      <Stack.Screen name="EditMeal" component={EditMealScreen} />
      <Stack.Screen name="DeleteConfirm" component={DeleteConfirmScreen} />
    </Stack.Navigator>
  );
}
