// Préparation commune des tests de composants (Vitest + Testing Library + jsdom).
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// Aucun appel réseau dans les tests de composants : Supabase et le tuteur sont simulés.
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.reject(new Error('Réseau interdit dans les tests de composants')))
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// jsdom does not implement scrolling (used by the tutor chat).
if (typeof Element !== "undefined" && !Element.prototype.scrollIntoView) Element.prototype.scrollIntoView = () => {};

// jsdom does not scroll the window either (exercise picker on phones): a silent no-op.
if (typeof window !== 'undefined') window.scrollTo = () => {};
