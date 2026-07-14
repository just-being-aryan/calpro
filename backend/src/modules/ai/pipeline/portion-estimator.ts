import type { DetectedFood } from '../ai.types.js';
import type { PortionEstimationResult } from './pipeline.types.js';

export class PortionEstimator {
  estimate(detectedFoods: DetectedFood[]): PortionEstimationResult {
    return {
      portions: detectedFoods.map((food) => ({ name: food.name, portion: food.estimatedPortion })),
    };
  }
}
