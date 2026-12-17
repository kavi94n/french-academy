// Mode bêta publique (VITE_BETA_MODE=true) : les testeurs venus de Facebook accèdent aux leçons sans
// compte. Leur progression reste dans leur navigateur (src/lib/guest-progress.js), jamais dans
// Supabase. Avec VITE_BETA_MODE=false (ou absent), tout fonctionne comme avant : rien n'est supprimé.
// Lu à chaque appel (et non une fois au chargement) pour que les tests puissent l'activer.
export function isBetaMode() {
  return import.meta.env.VITE_BETA_MODE === 'true';
}

// Un visiteur sans compte, en mode bêta.
export function isGuest(user) {
  return isBetaMode() && !user;
}

// Lien de la page Facebook du bandeau « version test » (VITE_FACEBOOK_URL). Seule une adresse
// https de facebook.com est acceptée ; sinon le bandeau s'affiche sans lien.
export function facebookUrl() {
  const url = String(import.meta.env.VITE_FACEBOOK_URL ?? '').trim();
  return /^https:\/\/(www\.|m\.)?facebook\.com\/[^\s"'<>]+$/.test(url) ? url : '';
}
