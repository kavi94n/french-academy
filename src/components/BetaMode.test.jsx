import { act, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes, useLocation } from 'react-router-dom';
import BetaBanner from './BetaBanner';
import ProtectedRoute from './ProtectedRoute';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { useProgress } from '../hooks/useProgress';
import { saveGuestLessonResult } from '../lib/guest-progress';
import { renderWithProviders, signedIn, signedOut } from '../test/render';

// Bêta publique (VITE_BETA_MODE=true) : leçons sans compte, aucune redirection vers la connexion,
// progression du visiteur dans le navigateur, bandeau « version test ».
function LoginProbe() {
  const location = useLocation();
  return <p>page de connexion {location.pathname}</p>;
}

function protectedApp(auth, route) {
  return renderWithProviders(
    <Routes>
      <Route path="/tableau-de-bord" element={<ProtectedRoute guestAllowed><p>tableau du visiteur</p></ProtectedRoute>} />
      <Route path="/tuteur" element={<ProtectedRoute><p>professeur IA</p></ProtectedRoute>} />
      <Route path="/connexion" element={<LoginProbe />} />
    </Routes>,
    { auth, route }
  );
}

function Probe() {
  const access = useLevelAccess('B2');
  const { progress } = useProgress();
  return <p>accès B2 : {access} · leçons : {Object.keys(progress).join(',') || 'aucune'}</p>;
}

describe('mode bêta', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    window.localStorage.clear();
  });

  it('pages d’apprentissage ouvertes au visiteur, sans redirection', () => {
    vi.stubEnv('VITE_BETA_MODE', 'true');
    protectedApp(signedOut, '/tableau-de-bord');
    expect(screen.getByText('tableau du visiteur')).toBeInTheDocument();
    expect(screen.queryByText(/page de connexion/)).not.toBeInTheDocument();
  });

  it('page qui demande un compte : un message, pas de redirection', () => {
    vi.stubEnv('VITE_BETA_MODE', 'true');
    protectedApp(signedOut, '/tuteur');
    expect(screen.queryByText('professeur IA')).not.toBeInTheDocument();
    expect(screen.queryByText(/page de connexion/)).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /கணக்கு தேவை/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /பாடங்களுக்குச் செல்/ })).toHaveAttribute('href', '/cours');
  });

  it('élève connecté : rien ne change', () => {
    vi.stubEnv('VITE_BETA_MODE', 'true');
    protectedApp(signedIn(), '/tuteur');
    expect(screen.getByText('professeur IA')).toBeInTheDocument();
  });

  it('bêta désactivée : la connexion est de nouveau demandée', () => {
    vi.stubEnv('VITE_BETA_MODE', 'false');
    protectedApp(signedOut, '/tableau-de-bord');
    expect(screen.getByText('page de connexion /connexion')).toBeInTheDocument();
  });

  it('tous les niveaux ouverts ; la progression du visiteur vient du navigateur et se met à jour', () => {
    vi.stubEnv('VITE_BETA_MODE', 'true');
    renderWithProviders(<Probe />, { auth: signedOut });
    expect(screen.getByText('accès B2 : allowed · leçons : aucune')).toBeInTheDocument();
    act(() => {
      saveGuestLessonResult({ level: 'A1', lessonId: 2, score: 5, total: 5 });
    });
    expect(screen.getByText('accès B2 : allowed · leçons : A1-2')).toBeInTheDocument();
  });

  it('hors bêta, un visiteur n’a ni niveau payant ni progression locale', () => {
    window.localStorage.setItem('fa-beta-lessons-v1', JSON.stringify([{ level: 'A1', lesson_id: 2, score: 5, total: 5 }]));
    renderWithProviders(<Probe />, { auth: signedOut });
    expect(screen.getByText('accès B2 : locked · leçons : aucune')).toBeInTheDocument();
  });

  it('bandeau : seulement en bêta, en tamoul et en français, avec le lien Facebook', () => {
    const { unmount } = renderWithProviders(<BetaBanner />);
    expect(screen.queryByRole('note')).not.toBeInTheDocument();
    unmount();
    vi.stubEnv('VITE_BETA_MODE', 'true');
    vi.stubEnv('VITE_FACEBOOK_URL', 'https://www.facebook.com/frenchacademy');
    renderWithProviders(<BetaBanner />);
    expect(screen.getByRole('note')).toHaveTextContent('சோதனைப் பதிப்பு');
    expect(screen.getByRole('note')).toHaveTextContent('Version test – Si vous trouvez une erreur');
    const link = screen.getByRole('link', { name: /Facebook/ });
    expect(link).toHaveAttribute('href', 'https://www.facebook.com/frenchacademy');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('bandeau : une adresse qui n’est pas facebook.com n’est jamais mise en lien', () => {
    vi.stubEnv('VITE_BETA_MODE', 'true');
    vi.stubEnv('VITE_FACEBOOK_URL', 'https://evil.example/facebook.com/x');
    renderWithProviders(<BetaBanner />);
    expect(screen.getByRole('note')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
