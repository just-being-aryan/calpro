import type { NormalizedFoodRecord, ValidationIssue } from '../nutrition.types.js';

const VALID_SOURCES = ['USDA', 'IFCT', 'FSSAI', 'MANUFACTURER', 'VERIFIED_RECIPE'];

export function validateFoodRecord(record: NormalizedFoodRecord): ValidationIssue | null {
  if (!record.name) {
    return { record, reason: 'Missing food name' };
  }

  if (!VALID_SOURCES.includes(record.source)) {
    return { record, reason: `Unknown nutrition source: ${record.source}` };
  }

  if (record.servingSizeGrams <= 0) {
    return { record, reason: 'servingSizeGrams must be greater than 0' };
  }

  const numericFields = [
    record.caloriesPer100g,
    record.proteinPer100g,
    record.carbsPer100g,
    record.fatPer100g,
  ];

  if (
    numericFields.some((value) => typeof value !== 'number' || Number.isNaN(value) || value < 0)
  ) {
    return { record, reason: 'Macro values must be non-negative numbers' };
  }

  return null;
}
