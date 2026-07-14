import type { NormalizedFoodRecord, RawFoodRecord } from '../nutrition.types.js';

export function normalizeFoodRecord(raw: RawFoodRecord): NormalizedFoodRecord {
  return {
    ...raw,
    name: raw.name.trim(),
    aliases: (raw.aliases ?? []).map((alias) => alias.trim().toLowerCase()).filter(Boolean),
    cuisine: raw.cuisine ?? 'INDIAN',
    isVegetarian: raw.isVegetarian ?? true,
    servingSizeGrams: raw.servingSizeGrams,
  };
}
