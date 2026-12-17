import supabase from '../supabase';
import { tutorEnabled } from './tutor';

// Analyses par le professeur IA (fonction ai-tutor, modes « check » et « write ») : une phrase libre
// (atelier de phrases, simulations) ou un texte (expression écrite). Même quota quotidien que le
// professeur. Renvoie le résultat ou { error: code }.

export const AI_ERROR_MESSAGES = {
  tutor_disabled: 'AI திருத்தம் இப்போது இயக்கத்தில் இல்லை.',
  not_signed_in: 'AI திருத்தத்துக்கு உள்நுழைய வேண்டும்.',
  daily_limit: 'இன்றைய AI பயிற்சி வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் முயலுங்கள்.',
  busy: 'AI ஆசிரியர் இப்போது மிகவும் பரபரப்பாக இருக்கிறார். சிறிது நேரம் கழித்து முயலுங்கள்.',
  invalid_request: 'உங்கள் பதில் மிக நீளமாக அல்லது காலியாக இருக்கிறது.',
  tutor_unavailable: 'AI திருத்தம் இப்போது கிடைக்கவில்லை. மாதிரி விடைகளுடன் ஒப்பிட்டுப் பாருங்கள்.'
};

export const ERROR_TYPE_TA = {
  article: 'சுட்டுச்சொல் (article)',
  preposition: 'முன்னிடைச்சொல் (préposition)',
  accord: 'இசைவு (accord)',
  conjugaison: 'வினை வடிவம் (conjugaison)',
  temps: 'காலம் (temps)',
  ordre: 'சொல் வரிசை (ordre des mots)',
  connecteur: 'இணைப்புச்சொல் (connecteur)',
  negation: 'எதிர்மறை (négation)',
  pronom: 'பதிலிடுபெயர் (pronom)',
  vocabulaire: 'சொல் தேர்வு (vocabulaire)',
  orthographe: 'எழுத்துப்பிழை (orthographe)',
  ponctuation: 'நிறுத்தக்குறி (ponctuation)',
  coherence: 'பொருத்தம் (cohérence)',
  consigne: 'கேள்விக்கு ஏற்ற பதில் (consigne)',
  autre: 'பிற பிழை'
};

async function call(mode, check) {
  if (!tutorEnabled) return { error: 'tutor_disabled' };
  const { data: session } = await supabase.auth.getSession();
  if (!session?.session) return { error: 'not_signed_in' };
  const { data, error } = await supabase.functions.invoke('ai-tutor', { body: { mode, check } });
  if (error) {
    let code = 'tutor_unavailable';
    try {
      const body = await error.context?.json?.();
      if (body?.error) code = body.error;
    } catch {
      // Réponse non JSON.
    }
    return { error: code };
  }
  return data && typeof data === 'object' ? data : { error: 'tutor_unavailable' };
}

// { correct, corrected, errors: [{ type, wrong, right, ta }], example, example_ta }
export function checkSentence({ level, task, given = [], models = [], answer }) {
  return call('check', { level, task, given, models, answer });
}

// { corrected, errors: [{ type, original, correction, ta }], improvements, criteria, score (/25), summary_ta }
export function correctText({ level, task, minWords, maxWords, text }) {
  return call('write', { level, task, minWords, maxWords, text });
}
