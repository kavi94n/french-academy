// Carte de bienvenue de l'accueil : montrée jusqu'à ce que l'élève la ferme (mémorisé dans ce navigateur).
const WELCOME_KEY = 'fa-welcome-done';

export function isWelcomeDismissed() {
  try {
    return window.localStorage.getItem(WELCOME_KEY) === '1';
  } catch {
    return false;
  }
}

export function dismissWelcome() {
  try {
    window.localStorage.setItem(WELCOME_KEY, '1');
  } catch {
    // Stockage indisponible (navigation privée stricte) : la carte reviendra, sans gravité.
  }
}

export function resetWelcome() {
  try {
    window.localStorage.removeItem(WELCOME_KEY);
  } catch {
    // idem
  }
}
