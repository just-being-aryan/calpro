export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DetectedFood {
  name: string;
  confidence: number;
  boundingBox?: BoundingBox;
  estimatedPortion: string;
  estimatedWeightGrams: number;
  weightConfidence: number;
}

export interface ImageQualityAssessment {
  score: number;
  isValid: boolean;
  issues: string[];
}

export type CookingRichness = 'light' | 'normal' | 'rich' | 'very_rich';

export interface CookingStyleAssessment {
  style: string;
  richness: CookingRichness;
  homemadeProbability: number;
  restaurantProbability: number;
}

export interface IngredientObservation {
  visibleIngredients: string[];
  hiddenIngredientProbability: number;
}

export interface ProviderMetadata {
  provider: string;
  model: string;
  processingTimeMs: number;
}

/**
 * The ONE normalized shape every VisionProvider returns, regardless of which
 * underlying AI service produced it. Nothing outside a provider implementation
 * should ever see a provider-specific response shape.
 *
 * Per-food data (bounding box, portion, weight) is nested inside each DetectedFood
 * rather than kept as separate parallel top-level arrays — indexing into three
 * separate arrays to reassemble one food's data is fragile or over-engineering;
 * this is the same information, structured to be error-proof.
 */
export interface FoodAnalysis {
  imageQuality: ImageQualityAssessment;
  detectedFoods: DetectedFood[];
  cookingStyle: CookingStyleAssessment;
  ingredients: IngredientObservation;
  clarificationRecommendation: string | null;
  overallConfidence: number;
  providerMetadata: ProviderMetadata;
}

export type VisionProviderFeature = 'segmentation' | 'multiImage' | 'video';

export interface VisionProviderCapabilities {
  name: string;
  model: string;
  supportsSegmentation: boolean;
  supportsMultiImage: boolean;
  supportsVideo: boolean;
}

/**
 * Capability-based contract every vision AI integration must implement.
 * The rest of the application depends only on this interface — swapping the
 * active provider is a one-line config change, never a code change elsewhere.
 */
export interface VisionProvider {
  readonly name: string;

  /** Fast, low-cost sanity check (format/size/corruption) — not a full AI call. */
  validateImage(imageUrl: string): Promise<ImageQualityAssessment>;

  /** The single comprehensive inference call that produces a FoodAnalysis. */
  analyzeFood(imageUrl: string): Promise<FoodAnalysis>;

  /** Lightweight reachability/credential check, used for ops/monitoring. */
  healthCheck(): Promise<boolean>;

  supportsFeature(feature: VisionProviderFeature): boolean;
  getProviderMetadata(): VisionProviderCapabilities;
}

export class ProviderUnavailableError extends Error {
  constructor(providerName: string, reason: string) {
    super(`Vision provider "${providerName}" is unavailable: ${reason}`);
    this.name = 'ProviderUnavailableError';
  }
}

export class MalformedAiResponseError extends Error {
  constructor(providerName: string, detail: string) {
    super(`Vision provider "${providerName}" returned a malformed response: ${detail}`);
    this.name = 'MalformedAiResponseError';
  }
}
