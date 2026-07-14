import type { FoodImporter, RawFoodRecord } from '../nutrition.types.js';

/** Placeholder for FSSAI packaged-food database import. See UsdaImporter for the pattern. */
export class FssaiImporter implements FoodImporter {
  readonly sourceName = 'fssai';

  fetchRecords(): RawFoodRecord[] {
    throw new Error('FssaiImporter is not implemented yet — no dataset file has been provided.');
  }
}
