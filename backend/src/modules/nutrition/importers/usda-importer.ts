import type { FoodImporter, RawFoodRecord } from '../nutrition.types.js';
import { UsdaFdcClient, type FdcNutrient, type FdcPortion } from './usda-fdc-client.js';
import { usdaSearchTerms } from './usda-search-terms.data.js';

const NUTRIENT_NUMBER = {
  energyKcal: '208',
  protein: '203',
  fat: '204',
  carbs: '205',
  fiber: '291',
} as const;

function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => (word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(' ');
}

function readNutrient(nutrients: FdcNutrient[], nutrientNumber: string): number | null {
  const match = nutrients.find((n) => n.nutrient.number === nutrientNumber);
  return match ? match.amount : null;
}

function pickServingSizeGrams(portions: FdcPortion[] | undefined): number {
  if (!portions || portions.length === 0) return 100;

  const withGrams = portions.filter((p) => p.gramWeight > 0);
  if (withGrams.length === 0) return 100;

  // Prefer a portion described as a whole serving/cup/plate over a tiny "1 tsp" measure.
  const preferred = withGrams.find((p) =>
    /cup|plate|serving|bowl|piece/i.test(p.portionDescription ?? p.measureUnit?.name ?? ''),
  );

  return Math.round((preferred ?? withGrams[0])!.gramWeight);
}

/**
 * Real USDA FoodData Central import. Looks up each curated search term
 * (see usda-search-terms.data.ts), pulls the best-matching food's actual
 * per-100g macros from FDC, and skips (never fabricates) any term that
 * doesn't resolve to usable nutrient data.
 */
export class UsdaImporter implements FoodImporter {
  readonly sourceName = 'usda';

  private readonly client = new UsdaFdcClient();

  async fetchRecords(): Promise<RawFoodRecord[]> {
    const records: RawFoodRecord[] = [];

    for (const term of usdaSearchTerms) {
      try {
        const searchResult = await this.client.searchBestMatch(term.query);
        if (!searchResult) {
          console.warn(`[usda] No match found for "${term.query}" — skipping.`);
          continue;
        }

        const detail = await this.client.getDetail(searchResult.fdcId);

        const caloriesPer100g = readNutrient(detail.foodNutrients, NUTRIENT_NUMBER.energyKcal);
        const proteinPer100g = readNutrient(detail.foodNutrients, NUTRIENT_NUMBER.protein);
        const carbsPer100g = readNutrient(detail.foodNutrients, NUTRIENT_NUMBER.carbs);
        const fatPer100g = readNutrient(detail.foodNutrients, NUTRIENT_NUMBER.fat);
        const fiberPer100g = readNutrient(detail.foodNutrients, NUTRIENT_NUMBER.fiber);

        if (
          caloriesPer100g === null ||
          proteinPer100g === null ||
          carbsPer100g === null ||
          fatPer100g === null
        ) {
          console.warn(
            `[usda] "${term.query}" (fdcId=${detail.fdcId}) is missing required macros — skipping.`,
          );
          continue;
        }

        if (caloriesPer100g <= 0) {
          console.warn(
            `[usda] "${term.query}" (fdcId=${detail.fdcId}) reports 0 kcal/100g — likely incomplete USDA data, skipping.`,
          );
          continue;
        }

        records.push({
          name: toTitleCase(detail.description),
          aliases: [term.query, ...(term.aliases ?? [])],
          category: term.category,
          cuisine: 'INDIAN',
          isVegetarian: term.isVegetarian,
          source: 'USDA',
          sourceRef: `USDA FoodData Central, fdcId=${detail.fdcId}, dataType=${detail.dataType}`,
          servingSizeGrams: pickServingSizeGrams(detail.foodPortions),
          caloriesPer100g,
          proteinPer100g,
          carbsPer100g,
          fatPer100g,
          fiberPer100g: fiberPer100g ?? undefined,
        });
      } catch (error) {
        console.warn(`[usda] Failed to import "${term.query}": ${(error as Error).message}`);
      }
    }

    return records;
  }
}
