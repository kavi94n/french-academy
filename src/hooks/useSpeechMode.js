import { useSyncExternalStore } from 'react';
import { getSpeechMode, subscribeSpeechMode } from '../lib/speech';

// Reading mode chosen by the learner (slow by default / normal), shared by every speak button.
// Without a choice, the default depends on the lesson level (slow for A1–A2).
export function useSpeechMode(level) {
  return useSyncExternalStore(subscribeSpeechMode, () => getSpeechMode(level), () => getSpeechMode(level));
}
