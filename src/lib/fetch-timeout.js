// Délai maximal pour chaque requête vers Supabase. Sans lui, une connexion réseau figée (fréquent sur
// téléphone, ou observé dans les tests réels : la requête préalable passe, la vraie requête n'arrive jamais)
// laisse l'élève devant « காத்திருக்கவும்... » pour toujours. Après le délai, la requête échoue :
// l'application affiche son message d'erreur habituel et l'élève peut réessayer.
export const REQUEST_TIMEOUT_MS = 20_000;

export function withTimeout(fetchImpl, ms = REQUEST_TIMEOUT_MS) {
  return (input, init = {}) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new DOMException('Délai dépassé', 'TimeoutError')), ms);
    const outer = init.signal;
    if (outer) {
      if (outer.aborted) controller.abort(outer.reason);
      else outer.addEventListener('abort', () => controller.abort(outer.reason), { once: true });
    }
    return fetchImpl(input, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer));
  };
}
