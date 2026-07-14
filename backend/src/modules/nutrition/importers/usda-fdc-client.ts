import { nutritionConfig } from '../nutrition.config.js';

const PREFERRED_DATA_TYPES = ['Survey (FNDDS)', 'Foundation', 'SR Legacy', 'Branded'];
const STOPWORDS = new Set(['with', 'and', 'or', 'of', 'the', 'a', 'an', 'in']);

export interface FdcNutrient {
  nutrient: { number: string };
  amount: number;
}

export interface FdcPortion {
  gramWeight: number;
  portionDescription?: string;
  measureUnit?: { name: string };
}

export interface FdcFoodDetail {
  fdcId: number;
  description: string;
  dataType: string;
  foodCategory?: { description: string } | string;
  foodNutrients: FdcNutrient[];
  foodPortions?: FdcPortion[];
}

interface FdcSearchResultItem {
  fdcId: number;
  description: string;
  dataType: string;
  foodCategory?: string;
}

interface FdcSearchResponse {
  foods: FdcSearchResultItem[];
}

function assertConfigured(): void {
  if (!nutritionConfig.usda.apiKey) {
    throw new Error('USDA_API_KEY is not configured — cannot query FoodData Central.');
  }
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 0 && !STOPWORDS.has(word));
}

/**
 * Rejects candidates that only share incidental words with the query (e.g. the
 * query "whole wheat roti" should not accept "Bagel, Whole Wheat" just because
 * "whole" and "wheat" appear in both — "roti" itself must be present too).
 * Requiring every query token to appear catches these partial-adjective matches
 * that a looser ratio lets through. Also rejects raw-ingredient, packaged "mix",
 * or multi-item "kit" records when the query is clearly asking for a single
 * prepared dish, since those carry very different macros than the dish they
 * get mistaken for.
 */
function isRelevantMatch(query: string, description: string): boolean {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return false;

  const descriptionLower = description.toLowerCase();
  const allTokensPresent = queryTokens.every((token) => descriptionLower.includes(token));
  if (!allTokensPresent) return false;

  const queryImpliesRaw = queryTokens.includes('raw');
  if (!queryImpliesRaw && /\braw\b/i.test(description)) return false;

  const queryImpliesMix = queryTokens.includes('mix');
  if (!queryImpliesMix && /\b(mix|kit)\b/i.test(description)) return false;

  // Combo/meal-kit products commonly join multiple dish names with "With"
  // (e.g. "Keema With Chicken & Basmati Rice Chapati Wrap") — every query
  // token can appear in these without the record actually being that dish.
  const queryImpliesWith = queryTokens.includes('with');
  if (!queryImpliesWith && /\bwith\b/i.test(description)) return false;

  return true;
}

/**
 * Thin wrapper around the USDA FoodData Central REST API. Keeps HTTP/query
 * concerns isolated from UsdaImporter's data-shaping logic.
 */
export class UsdaFdcClient {
  async searchBestMatch(query: string): Promise<FdcSearchResultItem | null> {
    assertConfigured();

    const url = new URL(`${nutritionConfig.usda.baseUrl}/foods/search`);
    url.searchParams.set('query', query);
    url.searchParams.set('pageSize', '10');
    url.searchParams.set('api_key', nutritionConfig.usda.apiKey!);

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(
        `USDA search failed for "${query}": ${response.status} ${response.statusText}`,
      );
    }

    const body = (await response.json()) as FdcSearchResponse;
    if (!body.foods || body.foods.length === 0) {
      return null;
    }

    const relevantCandidates = body.foods.filter((food) =>
      isRelevantMatch(query, food.description),
    );

    for (const dataType of PREFERRED_DATA_TYPES) {
      const match = relevantCandidates.find((food) => food.dataType === dataType);
      if (match) return match;
    }

    return null;
  }

  async getDetail(fdcId: number): Promise<FdcFoodDetail> {
    assertConfigured();

    const url = new URL(`${nutritionConfig.usda.baseUrl}/food/${fdcId}`);
    url.searchParams.set('api_key', nutritionConfig.usda.apiKey!);

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(
        `USDA detail fetch failed for fdcId=${fdcId}: ${response.status} ${response.statusText}`,
      );
    }

    return (await response.json()) as FdcFoodDetail;
  }
}
