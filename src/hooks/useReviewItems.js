import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { fetchReviewItems } from '../lib/review';

// Éléments du carnet de l'élève connecté. Même fonctionnement que useAssessments.
export function useReviewItems() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [state, setState] = useState({ userId: null, items: [], error: '' });
  const [loading, setLoading] = useState(false);

  const reload = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    const { data, error } = await fetchReviewItems();
    setState({ userId, items: data, error: error ? error.message : '' });
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload();
  }, [reload]);

  const current = state.userId === userId;
  return { items: current ? state.items : [], error: current ? state.error : '', loading: loading || (Boolean(userId) && !current), reload };
}
