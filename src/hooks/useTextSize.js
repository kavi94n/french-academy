import { useSyncExternalStore } from 'react';
import { getTextSize, subscribeTextSize } from '../lib/text-size';

export function useTextSize() {
  return useSyncExternalStore(subscribeTextSize, getTextSize, getTextSize);
}
