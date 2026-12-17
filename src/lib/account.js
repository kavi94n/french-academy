import supabase from '../supabase';
import { functionErrorCode } from './function-error';

export const LEVELS = ['A1', 'A2', 'B1', 'B2'];
export const GENDERS = ['male', 'female', 'other', 'prefer_not_to_say'];

// Mêmes bornes que les contraintes de la base (20261122000000_hardening.sql).
export const LIMITS = { fullName: 100, phone: 30, minBirthDate: '1900-01-01' };

const today = () => new Date().toISOString().slice(0, 10);

// Valide et normalise le formulaire du profil. Renvoie { changes } ou { error } (message tamoul).
export function validateProfile(form) {
  const fullName = form.fullName.trim();
  const phone = form.phone.trim();
  if (!fullName) return { error: 'பெயர் கட்டாயம்.' };
  if (fullName.length > LIMITS.fullName) return { error: `பெயர் அதிகபட்சம் ${LIMITS.fullName} எழுத்துகள்.` };
  if (phone.length > LIMITS.phone) return { error: `தொலைபேசி எண் அதிகபட்சம் ${LIMITS.phone} எழுத்துகள்.` };
  if (phone && !/^[0-9+().\s-]+$/.test(phone)) return { error: 'தொலைபேசி எண்ணில் எண்கள், +, -, இடைவெளி மட்டுமே.' };
  if (form.dateOfBirth && (form.dateOfBirth < LIMITS.minBirthDate || form.dateOfBirth > today())) {
    return { error: 'பிறந்த தேதி செல்லாது.' };
  }
  if (form.gender && !GENDERS.includes(form.gender)) return { error: 'பாலினம் செல்லாது.' };
  if (!LEVELS.includes(form.currentLevel)) return { error: 'நிலை செல்லாது.' };
  return {
    changes: {
      full_name: fullName,
      gender: form.gender || null,
      date_of_birth: form.dateOfBirth || null,
      phone: phone || null,
      current_level: form.currentLevel
    }
  };
}

// Erreur PostgREST/PostgreSQL -> message tamoul (le détail technique n'est jamais affiché).
export function translateDbError(error) {
  if (!error) return '';
  if (error.code === '23514' || error.code === '22007' || error.code === '22008') return 'உள்ளிட்ட தகவல் செல்லாது.';
  if (error.code === '42501') return 'இந்தச் செயலுக்கு அனுமதி இல்லை.';
  if (/fetch|network/i.test(String(error.message))) return 'இணைய இணைப்பில் சிக்கல். மீண்டும் முயலுங்கள்.';
  return 'சேமிக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.';
}

// RGPD art. 20 (portabilité) : toutes les données de l'élève, lues avec ses propres droits (RLS).
export async function exportMyData(user) {
  const [profile, progress, usage, assessments, review, reports, vocab, writings] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('lesson_progress').select('level, lesson_id, score, total, completed_at').order('completed_at'),
    supabase.from('tutor_usage').select('day, count').order('day'),
    supabase.from('assessment_results').select('kind, level, ref, score, total, skill_scores, passed, duration_seconds, created_at').order('created_at'),
    supabase.from('review_items').select('item_key, kind, level, source, fr, ta, last_wrong, box, due_at, mistakes, successes, created_at, updated_at').order('created_at'),
    supabase.from('error_reports').select('id, page, category, excerpt, comment, status, created_at').order('created_at'),
    supabase.from('vocab_progress').select('word_key, level, box, due_at, correct, wrong, created_at, updated_at').order('created_at'),
    supabase.from('writing_submissions').select('level, unit_ref, body, correction, score, created_at').order('created_at')
  ]);
  const error = profile.error || progress.error || usage.error || assessments.error || review.error || reports.error || vocab.error;
  if (error) return { error };
  return {
    data: {
      exported_at: new Date().toISOString(),
      account: { id: user.id, email: user.email, created_at: user.created_at },
      profile: profile.data,
      lesson_progress: progress.data,
      tutor_usage: usage.data,
      assessment_results: assessments.data,
      review_items: review.data,
      error_reports: reports.data,
      vocab_progress: vocab.data,
      // Textes corrigés (vide tant que la table n'existe pas encore sur ce projet).
      writing_submissions: writings.error ? [] : writings.data
    }
  };
}

const DELETE_ERRORS = ['invalid_password', 'subscription_active', 'too_many_attempts', 'deletion_check_failed', 'deletion_failed', 'not_authenticated'];

// Réglages de l'appareil (taille du texte, voix…) : pas des données de l'élève, gardés après la suppression.
const DEVICE_SETTINGS = ['fa-text-size', 'fa-french-voice', 'fa-speech-mode', 'fa-easy-reading', 'fa-welcome-done'];

// Textes, conversation, carnet de mots… gardés dans ce navigateur.
function clearDeviceData() {
  for (const name of ['localStorage', 'sessionStorage']) {
    try {
      const storage = window[name];
      for (const key of Object.keys(storage)) {
        if (key.startsWith('fa-') && !DEVICE_SETTINGS.includes(key)) storage.removeItem(key);
      }
    } catch {
      // stockage bloqué par le navigateur : rien n'y est enregistré
    }
  }
}

// RGPD art. 17 (effacement), par la fonction Edge delete-account : elle vérifie le mot de passe, puis
// que Stripe ne peut plus facturer l'élève, et supprime enfin le compte et toutes ses lignes.
// Renvoie { error: null } ou { error: code } ; 'no_answer' = on ne sait pas si la suppression a eu lieu.
export async function deleteMyAccount({ password }) {
  const { data, error } = await supabase.functions.invoke('delete-account', { body: { password } });
  if (error || !data?.deleted) return { error: await functionErrorCode(error, DELETE_ERRORS, 'no_answer') };
  clearDeviceData();
  await supabase.auth.signOut({ scope: 'local' });
  return { error: null };
}
