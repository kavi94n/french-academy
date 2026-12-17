import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from './useAuth';
import { fetchProgress, progressKey } from '../lib/progress';
import { isGuest } from '../lib/beta';
import { LESSONS_KEY } from '../lib/guest-progress';
import { useGuestRows } from './useGuestRows';

// Loads the signed-in user's completed lessons (beta mode, visitor: those kept in this browser).
// `progress` is a map keyed by "A1-3" → { level, lesson_id, score, total, completed_at }.
export function useProgress() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const guest = isGuest(user);
  const guestRows = useGuestRows(LESSONS_KEY, guest);
  const guestProgress = useMemo(() => {
    const map = {};
    for (const row of guestRows) map[progressKey(row.level, row.lesson_id)] = row;
    return map;
  }, [guestRows]);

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
  if (guest) return { progress: guestProgress, error: '', loading: false, reload };

  return {
    progress: current ? state.progress : {},
    error: current ? state.error : '',
    loading,
    reload
  };
}
