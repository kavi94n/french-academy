// Rendu d'un composant avec le routeur (en mémoire) et un contexte d'authentification simulé.
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthContext } from '../context/auth-context';

export const signedOut = {
  session: null,
  user: null,
  profile: null,
  displayName: '',
  loading: false,
  profileLoading: false,
  entitlements: null,
  entitlementsLoading: false,
  launchOffer: null,
  refreshEntitlements: () => {},
  updateProfile: async () => ({ error: null }),
  signOut: async () => {}
};

// Droits d'un élève en essai (premier mois gratuit) : tout est ouvert.
export const trialEntitlements = {
  plan_id: 'premium',
  plan_name_ta: 'பிரீமியம்',
  status: 'trialing',
  is_trial: true,
  trial_ends_at: new Date(Date.now() + 10 * 86_400_000).toISOString(),
  current_period_end: null,
  cancel_at_period_end: false,
  levels: ['A1', 'A2', 'B1', 'B2'],
  tutor_daily_limit: 30,
  tutor_used_today: 0
};

// Droits après la fin de l'essai, sans paiement : formule gratuite.
export const freeEntitlements = {
  ...trialEntitlements,
  plan_id: 'free',
  plan_name_ta: 'இலவசம்',
  status: 'trialing',
  is_trial: false,
  trial_ends_at: new Date(Date.now() - 86_400_000).toISOString(),
  levels: ['A1'],
  tutor_daily_limit: 3
};

export function signedIn(overrides = {}) {
  return {
    ...signedOut,
    session: { access_token: 'jeton-fictif' },
    user: { id: '11111111-1111-4111-8111-111111111111', email: 'eleve@test.invalid' },
    profile: { id: '11111111-1111-4111-8111-111111111111', full_name: 'Élève', current_level: 'A1' },
    displayName: 'Élève',
    entitlements: trialEntitlements,
    ...overrides
  };
}

// `path` : motif de route (ex. "/cours/:niveau/:lessonId") ; `route` : adresse ouverte.
export function renderWithProviders(ui, { auth = signedOut, route = '/', path } = {}) {
  const element = path ? (
    <Routes>
      <Route path={path} element={ui} />
      <Route path="*" element={<p>autre page</p>} />
    </Routes>
  ) : (
    ui
  );
  return render(
    <AuthContext.Provider value={auth}>
      <MemoryRouter initialEntries={[route]}>{element}</MemoryRouter>
    </AuthContext.Provider>
  );
}
