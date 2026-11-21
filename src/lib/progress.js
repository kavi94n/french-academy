import supabase from '../supabase';

export function progressKey(level, lessonId) {
  return `${level}-${lessonId}`;
}

export async function fetchProgress() {
  const { data, error } = await supabase
    .from('lesson_progress')
    .select('level, lesson_id, score, total, completed_at')
    .order('completed_at', { ascending: false });
  return { data: data ?? [], error };
}

// Saves a quiz result for the signed-in user through the `save_lesson_result` RPC
// (supabase/migrations/20261122000000_hardening.sql). The database keeps only the best score,
// atomically: a lower or equal score never overwrites a better one, even from two tabs.
// The user is identified from the session (auth.uid()), never from a value sent by the browser.
// Returns { error, improved }: `improved` is true when the result was recorded.
export async function saveLessonResult({ level, lessonId, score, total }) {
  const { data, error } = await supabase.rpc('save_lesson_result', {
    p_level: level,
    p_lesson_id: lessonId,
    p_score: score,
    p_total: total
  });

  if (error) return { error, improved: false };
  return { error: null, improved: data === true };
}
