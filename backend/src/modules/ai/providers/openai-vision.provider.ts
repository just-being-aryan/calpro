import { aiConfig } from '../ai.config.js';
import {
  ProviderUnavailableError,
  type FoodAnalysis,
  type ImageQualityAssessment,
  type VisionProvider,
  type VisionProviderCapabilities,
  type VisionProviderFeature,
} from '../ai.types.js';

/** See ClaudeVisionProvider for the extension pattern this follows. */
export class OpenAiVisionProvider implements VisionProvider {
  readonly name = 'openai';

  async validateImage(): Promise<ImageQualityAssessment> {
    throw new ProviderUnavailableError(this.name, 'OpenAiVisionProvider is not implemented yet');
  }

  async analyzeFood(): Promise<FoodAnalysis> {
    throw new ProviderUnavailableError(this.name, 'OpenAiVisionProvider is not implemented yet');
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
      model: aiConfig.openai.model,
      supportsSegmentation: false,
      supportsMultiImage: false,
      supportsVideo: false,
    };
  }
}
