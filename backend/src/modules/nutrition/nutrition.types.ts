export type NutritionSourceType = 'USDA' | 'IFCT' | 'FSSAI' | 'MANUFACTURER' | 'VERIFIED_RECIPE';
export type FoodCuisineType = 'INDIAN' | 'INTERNATIONAL' | 'OTHER';

export interface RawFoodRecord {
  name: string;
  aliases?: string[];
  category?: string;
  cuisine?: FoodCuisineType;
  isVegetarian?: boolean;
  source: NutritionSourceType;
  sourceRef?: string;
  servingSizeGrams: number;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fiberPer100g?: number;
}

export type NormalizedFoodRecord = Required<
  Pick<RawFoodRecord, 'name' | 'cuisine' | 'isVegetarian' | 'source' | 'servingSizeGrams'>
> &
  Omit<RawFoodRecord, 'name' | 'cuisine' | 'isVegetarian' | 'source' | 'servingSizeGrams'> & {
    aliases: string[];
  };

/**
 * A FoodImporter fetches raw records from one source (a static seed list, a CSV
 * file, an external API, ...). Adding a new source means writing one new class
 * implementing this interface — no schema or seeder changes required.
 */
export interface FoodImporter {
  readonly sourceName: string;
  fetchRecords(): Promise<RawFoodRecord[]> | RawFoodRecord[];
}

export interface ValidationIssue {
  record: RawFoodRecord;
  reason: string;
}
