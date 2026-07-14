import { useEffect, useRef, useState } from 'react';

import { analyzeMealImage, type AnalyzeImageResult } from '../services/ai.api';

export const ANALYSIS_STAGES = [
  'Validating image',
  'Detecting food items',
  'Segmenting regions',
  'Estimating portions',
  'Estimating weight',
  'Detecting cooking style',
  'Analyzing richness',
  'Matching nutrition data',
] as const;

const STAGE_INTERVAL_MS = 900;

type AnalysisState =
  | { status: 'analyzing' }
  | { status: 'done'; result: AnalyzeImageResult }
  | { status: 'error'; message: string };

/**
 * The real backend call is ONE consolidated request (see AI_PIPELINE.md's
 * single-inference architecture) — it does not report per-stage progress.
 * This hook advances a visual stage indicator on a timer purely for perceived
 * progress; it never blocks the real result on the animation finishing, and
 * jumps straight to the result the moment the actual API call resolves.
 */
export function useMealAnalysis(imageUrl: string) {
  const [stageIndex, setStageIndex] = useState(0);
  const [state, setState] = useState<AnalysisState>({ status: 'analyzing' });
  const stageIndexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      stageIndexRef.current = Math.min(stageIndexRef.current + 1, ANALYSIS_STAGES.length - 1);
      setStageIndex(stageIndexRef.current);
    }, STAGE_INTERVAL_MS);

    analyzeMealImage(imageUrl)
      .then((result) => setState({ status: 'done', result }))
      .catch((error) => {
        console.error('Meal analysis failed:', error);
        setState({
          status: 'error',
          message: 'Analysis failed. Please check your connection and try again.',
        });
      })
      .finally(() => clearInterval(interval));

    return () => clearInterval(interval);
  }, [imageUrl]);

  return { stageIndex, state };
}
