import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { fetchAssessmentResults } from '../lib/assessments';
import { isGuest } from '../lib/beta';
import { ASSESSMENTS_KEY } from '../lib/guest-progress';
import { useGuestRows } from './useGuestRows';

// Tentatives enregistrées de l'élève connecté (tests d'étape, unités, examens), les plus récentes
// d'abord. Même fonctionnement que useProgress.
export function useAssessments() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  // Mode bêta, visiteur : tentatives gardées dans ce navigateur.
  const guest = isGuest(user);
  const guestResults = useGuestRows(ASSESSMENTS_KEY, guest);

  const [state, setState] = useState({ userId: null, results: [], error: '' });
  const [loading, setLoading] = useState(false);

  const reload = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    const { data, error } = await fetchAssessmentResults();
    setState({ userId, results: data, error: error ? error.message : '' });
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    // Fetching on mount / user change; state is set after the await.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload();
  }, [reload]);

  const current = state.userId === userId;
  if (guest) return { results: guestResults, error: '', loading: false, reload };

  return {
    results: current ? state.results : [],
    error: current ? state.error : '',
    loading,
    reload
  };
}
