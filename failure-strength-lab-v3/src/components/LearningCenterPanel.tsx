import { LabState } from '../model/types';

/**
 * The active Engineering Notes panel is rendered by the static layer
 * in index.html using learning-center-fallback.js + learning-center-enrichment.js.
 *
 * This legacy React panel is intentionally disabled to keep one source of truth.
 */
export function LearningCenterPanel({ state: _state }: { state: LabState }) {
  return null;
}
