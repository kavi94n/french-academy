import supabase from '../supabase';

// Résultats des tests d'étape, examens de fin de niveau, unités de compétence et positionnement.
// Écriture uniquement par la fonction serveur save_assessment_result()
// (supabase/migrations/20261129000000_assessment_results.sql) : l'élève est pris dans la session
// (auth.uid()), les bornes sont vérifiées et « réussi » est calculé par le serveur avec ses seuils.
// Chaque appel enregistre une tentative (historique complet, 100 tentatives par jour au plus).
export const ASSESSMENT_KINDS = ['stage', 'level_exam', 'skill_unit', 'placement'];

// Renvoie { error, passed, limitReached } ; `passed` vaut null pour un positionnement.
export async function saveAssessmentResult({ kind, level, ref, score, total, skillScores = null, durationSeconds = null }) {
  const { data, error } = await supabase.rpc('save_assessment_result', {
    p_kind: kind,
    p_level: level,
    p_ref: ref,
    p_score: score,
    p_total: total,
    p_skill_scores: skillScores,
    p_duration_seconds: durationSeconds
  });
  if (error) {
    return { error, passed: null, limitReached: error.code === 'P0001' && /assessment_attempt_limit/.test(String(error.message)) };
  }
  const row = Array.isArray(data) ? data[0] : data;
  return { error: null, passed: row?.passed ?? null, limitReached: false };
}

// Tentatives de l'élève connecté (RLS : uniquement les siennes), les plus récentes d'abord.
export async function fetchAssessmentResults(level) {
  let query = supabase
    .from('assessment_results')
    .select('kind, level, ref, score, total, skill_scores, passed, duration_seconds, created_at')
    .order('created_at', { ascending: false });
  if (level) query = query.eq('level', level);
  const { data, error } = await query;
  return { data: data ?? [], error };
}
