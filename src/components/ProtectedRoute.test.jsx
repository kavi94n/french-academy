import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Route, Routes, useLocation } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { renderWithProviders, signedIn, signedOut } from '../test/render';

function LoginProbe() {
  const location = useLocation();
  return <p>connexion, retour vers {location.state?.from}</p>;
}

function app(auth) {
  return renderWithProviders(
    <Routes>
      <Route path="/tableau-de-bord" element={<ProtectedRoute><p>page privée</p></ProtectedRoute>} />
      <Route path="/connexion" element={<LoginProbe />} />
    </Routes>,
    { auth, route: '/tableau-de-bord' }
  );
}

describe('ProtectedRoute', () => {
  it('redirige un visiteur vers la connexion en mémorisant la page demandée', () => {
    app(signedOut);
    expect(screen.queryByText('page privée')).not.toBeInTheDocument();
    expect(screen.getByText('connexion, retour vers /tableau-de-bord')).toBeInTheDocument();
  });

  it('affiche la page à un élève connecté', () => {
    app(signedIn());
    expect(screen.getByText('page privée')).toBeInTheDocument();
  });

  it('attend la fin du chargement de la session', () => {
    app({ ...signedOut, loading: true });
    expect(screen.getByText('ஏற்றுகிறது...')).toBeInTheDocument();
    expect(screen.queryByText(/connexion/)).not.toBeInTheDocument();
  });
});
