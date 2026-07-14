import type { FoodImporter, RawFoodRecord } from '../nutrition.types.js';

/** Placeholder for manufacturer/branded packaged-food data import. See UsdaImporter for the pattern. */
export class BrandedImporter implements FoodImporter {
  readonly sourceName = 'branded';

  fetchRecords(): RawFoodRecord[] {
    throw new Error('BrandedImporter is not implemented yet — no dataset file has been provided.');
  }
}
