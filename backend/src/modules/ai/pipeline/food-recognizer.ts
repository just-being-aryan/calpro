import type { DetectedFood } from '../ai.types.js';
import type { FoodRecognitionResult } from './pipeline.types.js';

export class FoodRecognizer {
  recognize(detectedFoods: DetectedFood[]): FoodRecognitionResult {
    return {
      foods: detectedFoods.map((food) => ({ name: food.name, confidence: food.confidence })),
      hasAnyFood: detectedFoods.length > 0,
    };
  }
}
