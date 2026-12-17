import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { useGuestRows } from './useGuestRows';
import { isBetaMode, isGuest } from '../lib/beta';
import { fetchVocabProgress, recordGuestVocab, recordVocabResult, VOCAB_KEY } from '../lib/vocab-progress';

// Progression des mots d'un niveau (élève connecté : Supabase ; visiteur en mode bêta : ce navigateur).
// record(key, correct) enregistre une réponse ; la ligne renvoyée remplace l'ancienne tout de suite.
export function useVocabProgress(level) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const guest = isGuest(user);
  const guestRows = useGuestRows(VOCAB_KEY, guest);
  const [state, setState] = useState({ userId: null, rows: [], error: '' });

  const reload = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await fetchVocabProgress(level);
    setState({ userId, rows: data, error: error ? error.message : '' });
  }, [userId, level]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload();
  }, [reload]);

  const record = useCallback(
    async (key, correct) => {
      if (guest) return recordGuestVocab(key, level, correct);
      if (!userId) return { error: null, data: null, skipped: true };
      const { data, error } = await recordVocabResult(key, correct);
      if (!error && data) {
        setState((old) => {
          const others = old.rows.filter((row) => row.word_key !== key);
          const previous = old.rows.find((row) => row.word_key === key);
          const row = {
            word_key: key, level, box: data.box, due_at: data.due_at,
            correct: (previous?.correct ?? 0) + (correct ? 1 : 0), wrong: (previous?.wrong ?? 0) + (correct ? 0 : 1)
          };
          return { ...old, rows: [...others, row] };
        });
      }
      return { data, error };
    },
    [guest, userId, level]
  );

  const current = state.userId === userId;
  if (guest) return { rows: guestRows.filter((row) => row.level === level), error: '', tracked: true, record, reload };
  return {
    rows: current ? state.rows : [],
    error: current ? state.error : '',
    tracked: Boolean(userId) || isBetaMode(),
    record,
    reload
  };
}
