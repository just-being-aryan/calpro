import { GoogleGenAI } from '@google/genai';

import { aiConfig } from '../ai.config.js';
import { buildFoodAnalysisPrompt } from '../prompts/food-analysis.prompt.js';
import {
  MalformedAiResponseError,
  ProviderUnavailableError,
  type FoodAnalysis,
  type ImageQualityAssessment,
  type VisionProvider,
  type VisionProviderCapabilities,
  type VisionProviderFeature,
} from '../ai.types.js';

interface RawGeminiAnalysis {
  imageQuality: ImageQualityAssessment;
  detectedFoods: Array<{
    name: string;
    confidence: number;
    boundingBox: { x: number; y: number; width: number; height: number } | null;
    estimatedPortion: string;
    estimatedWeightGrams: number;
    weightConfidence: number;
  }>;
  cookingStyle: FoodAnalysis['cookingStyle'];
  ingredients: FoodAnalysis['ingredients'];
  clarificationRecommendation: string | null;
  overallConfidence: number;
}

async function fetchImageAsBase64(imageUrl: string): Promise<{ data: string; mimeType: string }> {
  const response = await fetch(imageUrl);

  if (!response.ok) {
    throw new ProviderUnavailableError('gemini', `Could not fetch image (${response.status})`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const mimeType = response.headers.get('content-type') ?? 'image/jpeg';
  return { data: Buffer.from(arrayBuffer).toString('base64'), mimeType };
}

function parseJsonResponse(text: string): RawGeminiAnalysis {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/```$/, '');

  try {
    return JSON.parse(cleaned) as RawGeminiAnalysis;
  } catch {
    throw new MalformedAiResponseError('gemini', 'Response was not valid JSON');
  }
}

export class GeminiVisionProvider implements VisionProvider {
  readonly name = 'gemini';
  private readonly client: GoogleGenAI | null;

  constructor() {
    this.client = aiConfig.gemini.apiKey
      ? new GoogleGenAI({ apiKey: aiConfig.gemini.apiKey })
      : null;
  }

  private requireClient(): GoogleGenAI {
    if (!this.client) {
      throw new ProviderUnavailableError('gemini', 'GEMINI_API_KEY is not configured');
    }
    return this.client;
  }

  async validateImage(imageUrl: string): Promise<ImageQualityAssessment> {
    try {
      const response = await fetch(imageUrl, { method: 'HEAD' });

      if (!response.ok) {
        return { score: 0, isValid: false, issues: ['image_unreachable'] };
      }

      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.startsWith('image/')) {
        return { score: 0, isValid: false, issues: ['unsupported_format'] };
      }

      return { score: 1, isValid: true, issues: [] };
    } catch {
      return { score: 0, isValid: false, issues: ['image_unreachable'] };
    }
  }

  async analyzeFood(imageUrl: string): Promise<FoodAnalysis> {
    const client = this.requireClient();
    const startedAt = Date.now();

    const { data, mimeType } = await fetchImageAsBase64(imageUrl);

    const response = await client.models.generateContent({
      model: aiConfig.gemini.model,
      contents: [
        {
          role: 'user',
          parts: [{ text: buildFoodAnalysisPrompt() }, { inlineData: { mimeType, data } }],
        },
      ],
      config: {
        temperature: aiConfig.temperature,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;

    if (!text) {
      throw new MalformedAiResponseError('gemini', 'Empty response');
    }

    const parsed = parseJsonResponse(text);
    const processingTimeMs = Date.now() - startedAt;

    return {
      imageQuality: parsed.imageQuality,
      detectedFoods: parsed.detectedFoods.map((food) => ({
        name: food.name,
        confidence: food.confidence,
        boundingBox: food.boundingBox ?? undefined,
        estimatedPortion: food.estimatedPortion,
        estimatedWeightGrams: food.estimatedWeightGrams,
        weightConfidence: food.weightConfidence,
      })),
      cookingStyle: parsed.cookingStyle,
      ingredients: parsed.ingredients,
      clarificationRecommendation: parsed.clarificationRecommendation,
      overallConfidence: parsed.overallConfidence,
      providerMetadata: {
        provider: this.name,
        model: aiConfig.gemini.model,
        processingTimeMs,
      },
    };
  }

  async healthCheck(): Promise<boolean> {
    return this.client !== null;
  }

  supportsFeature(feature: VisionProviderFeature): boolean {
    return feature === 'multiImage';
  }

  getProviderMetadata(): VisionProviderCapabilities {
    return {
      name: this.name,
      model: aiConfig.gemini.model,
      supportsSegmentation: false,
      supportsMultiImage: true,
      supportsVideo: false,
    };
  }
}
