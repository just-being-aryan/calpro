import { prisma } from '../../../lib/prisma.js';
import { normalizeFoodRecord } from '../normalizers/food-normalizer.js';
import { validateFoodRecord } from '../validators/nutrition-validator.js';
import type { FoodImporter } from '../nutrition.types.js';

export async function runImport(
  importer: FoodImporter,
): Promise<{ imported: number; skipped: number }> {
  const rawRecords = await importer.fetchRecords();
  let imported = 0;
  let skipped = 0;

  for (const raw of rawRecords) {
    const normalized = normalizeFoodRecord(raw);
    const issue = validateFoodRecord(normalized);

    if (issue) {
      console.warn(`[${importer.sourceName}] Skipping "${raw.name}": ${issue.reason}`);
      skipped += 1;
      continue;
    }

    const food = await prisma.food.upsert({
      where: { name: normalized.name },
      update: {
        category: normalized.category,
        cuisine: normalized.cuisine,
        isVegetarian: normalized.isVegetarian,
      },
      create: {
        name: normalized.name,
        category: normalized.category,
        cuisine: normalized.cuisine,
        isVegetarian: normalized.isVegetarian,
      },
    });

    for (const alias of normalized.aliases) {
      await prisma.foodAlias.upsert({
        where: { foodId_alias: { foodId: food.id, alias } },
        update: {},
        create: { foodId: food.id, alias },
      });
    }

    await prisma.nutritionProfile.upsert({
      where: { id: `${food.id}-${normalized.source}` },
      update: {
        label: normalized.name,
        servingSizeGrams: normalized.servingSizeGrams,
        caloriesPer100g: normalized.caloriesPer100g,
        proteinPer100g: normalized.proteinPer100g,
        carbsPer100g: normalized.carbsPer100g,
        fatPer100g: normalized.fatPer100g,
        fiberPer100g: normalized.fiberPer100g,
        sourceRef: normalized.sourceRef,
      },
      create: {
        id: `${food.id}-${normalized.source}`,
        foodId: food.id,
        label: normalized.name,
        source: normalized.source,
        sourceRef: normalized.sourceRef,
        servingSizeGrams: normalized.servingSizeGrams,
        caloriesPer100g: normalized.caloriesPer100g,
        proteinPer100g: normalized.proteinPer100g,
        carbsPer100g: normalized.carbsPer100g,
        fatPer100g: normalized.fatPer100g,
        fiberPer100g: normalized.fiberPer100g,
        isDefault: true,
      },
    });

    imported += 1;
  }

  return { imported, skipped };
}
