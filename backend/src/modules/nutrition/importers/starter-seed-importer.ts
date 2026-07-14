import type { FoodImporter, RawFoodRecord } from '../nutrition.types.js';
import { starterFoods } from '../seeders/starter-foods.data.js';

export class StarterSeedImporter implements FoodImporter {
  readonly sourceName = 'starter-seed';

  fetchRecords(): RawFoodRecord[] {
    return starterFoods;
  }
}
