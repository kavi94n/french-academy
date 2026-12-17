// Résultat d'une vérification ('correct' | 'accents' | 'wrong') -> couleur du retour affiché.
export function outcomeOf(result) {
  if (result === 'correct') return 'correct';
  if (result === 'accents') return 'almost';
  return 'wrong';
}
