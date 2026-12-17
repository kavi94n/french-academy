import { afterEach, describe, expect, it, vi } from 'vitest';
import { getEasyReading, resetEasyReadingCache, setEasyReading, subscribeEasyReading } from './easy-reading';

afterEach(() => {
  window.localStorage.clear();
  resetEasyReadingCache();
});

describe('mode « je lis difficilement »', () => {
  it('désactivé par défaut, mémorisé, et signalé aux abonnés', () => {
    expect(getEasyReading()).toBe(false);
    const listener = vi.fn();
    const stop = subscribeEasyReading(listener);
    setEasyReading(true);
    expect(listener).toHaveBeenCalledWith(true);
    stop();
    resetEasyReadingCache();
    expect(getEasyReading()).toBe(true);
    expect(window.localStorage.getItem('fa-easy-reading')).toBe('on');
  });
});
