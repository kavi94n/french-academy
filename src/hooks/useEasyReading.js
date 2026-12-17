import { useSyncExternalStore } from 'react';
import { getEasyReading, subscribeEasyReading } from '../lib/easy-reading';

export function useEasyReading() {
  return useSyncExternalStore(subscribeEasyReading, getEasyReading, getEasyReading);
}
