import { isBetaMode } from '../lib/beta';
import { canAccessLevel } from '../lib/subscription';
import { useAuth } from './useAuth';

// 'allowed' | 'locked' | 'loading' pour un niveau (A1…B2), selon la formule effective.
// Visiteur : formule gratuite (A1). Élève dont les droits sont illisibles (panne) : pas de blocage,
// car le contenu des leçons n'est pas secret (il est dans le bundle) ; le blocage sert l'offre
// commerciale, la seule ressource coûteuse (le tuteur IA) est limitée côté serveur.
export function useLevelAccess(level) {
  const { user, loading, entitlements, entitlementsLoading, launchOffer } = useAuth();
  // Bêta publique : tous les niveaux ouverts à tous (le tuteur IA reste limité côté serveur).
  if (isBetaMode()) return 'allowed';
  // Free launch period: every level is open (for signed-in students, the server grants premium too).
  if (launchOffer?.active) return 'allowed';
  if (loading || (user && entitlementsLoading)) return 'loading';
  if (user && !entitlements) return 'allowed';
  return canAccessLevel(user ? entitlements : null, level) ? 'allowed' : 'locked';
}
