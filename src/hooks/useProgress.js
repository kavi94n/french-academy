import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { fetchProgress, progressKey } from '../lib/progress';

// Loads the signed-in user's completed lessons.
// `progress` is a map keyed by "A1-3" → { level, lesson_id, score, total, completed_at }.
export function useProgress() {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [state, setState] = useState({ userId: null, progress: {}, error: '' });
  const [loading, setLoading] = useState(false);

  const reload = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    const { data, error } = await fetchProgress();
    const map = {};
    for (const row of data) map[progressKey(row.level, row.lesson_id)] = row;
    setState({ userId, progress: map, error: error ? error.message : '' });
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    // Fetching on mount / user change; state is set after the await.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload();
  }, [reload]);

  const current = state.userId === userId;

  return {
    progress: current ? state.progress : {},
    error: current ? state.error : '',
    loading,
    reload
  };
}
