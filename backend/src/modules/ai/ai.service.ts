import { PipelineOrchestrator } from './pipeline/pipeline-orchestrator.js';
import type { PipelineResult } from './pipeline/pipeline-orchestrator.js';

const orchestrator = new PipelineOrchestrator();

export async function analyzeMealImage(imageUrl: string): Promise<PipelineResult> {
  return orchestrator.analyze(imageUrl);
}
