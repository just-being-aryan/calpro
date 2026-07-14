import { aiConfig } from '../ai.config.js';
import {
  ProviderUnavailableError,
  type FoodAnalysis,
  type ImageQualityAssessment,
  type VisionProvider,
  type VisionProviderCapabilities,
  type VisionProviderFeature,
} from '../ai.types.js';

/**
 * Structurally complete VisionProvider implementation. Not wired to a real API yet —
 * flipping AI_VISION_PROVIDER=claude and adding ANTHROPIC_API_KEY, then implementing
 * analyzeFood() here, is the only change needed to make Claude a real fallback.
 * Nothing outside this file needs to change.
 */
export class ClaudeVisionProvider implements VisionProvider {
  readonly name = 'claude';

  async validateImage(): Promise<ImageQualityAssessment> {
    throw new ProviderUnavailableError(this.name, 'ClaudeVisionProvider is not implemented yet');
  }

  async analyzeFood(): Promise<FoodAnalysis> {
    throw new ProviderUnavailableError(this.name, 'ClaudeVisionProvider is not implemented yet');
  }

  async healthCheck(): Promise<boolean> {
    return false;
  }

  supportsFeature(_feature: VisionProviderFeature): boolean {
    return false;
  }

  getProviderMetadata(): VisionProviderCapabilities {
    return {
      name: this.name,
      model: aiConfig.claude.model,
      supportsSegmentation: false,
      supportsMultiImage: false,
      supportsVideo: false,
    };
  }
}
