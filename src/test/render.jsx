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
  updateProfile: async () => ({ error: null }),
  signOut: async () => {}
};

export function signedIn(overrides = {}) {
  return {
    ...signedOut,
    session: { access_token: 'jeton-fictif' },
    user: { id: '11111111-1111-4111-8111-111111111111', email: 'eleve@test.invalid' },
    profile: { id: '11111111-1111-4111-8111-111111111111', full_name: 'Élève', current_level: 'A1' },
    displayName: 'Élève',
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
