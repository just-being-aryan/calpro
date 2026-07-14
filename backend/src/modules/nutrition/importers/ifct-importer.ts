import type { FoodImporter, RawFoodRecord } from '../nutrition.types.js';

/**
 * Placeholder for a real Indian Food Composition Tables (IFCT 2017) import.
 * See UsdaImporter for the extension pattern this follows.
 */
export class IfctImporter implements FoodImporter {
  readonly sourceName = 'ifct';

  fetchRecords(): RawFoodRecord[] {
    throw new Error('IfctImporter is not implemented yet — no dataset file has been provided.');
  }
}
