// Signalements d'erreurs des élèves (table error_reports, migration 20261201000000_error_reports.sql).
// L'envoi passe par la fonction du serveur submit_error_report, qui vérifie tout et limite à 20 par 24 h.
import supabase from '../supabase';

export const REPORT_CATEGORIES = [
  { key: 'translation', label: 'தமிழ் மொழிபெயர்ப்பு / விளக்கம் தவறு' },
  { key: 'french', label: 'பிரெஞ்சு வாக்கியம் தவறு' },
  { key: 'audio', label: 'ஒலி / உச்சரிப்பு சரியில்லை' },
  { key: 'exercise', label: 'பயிற்சி / விடை தவறு' },
  { key: 'other', label: 'வேறு' }
];
export const MAX_COMMENT = 1000;
const MAX_EXCERPT = 300;
const PAGE = /^\/[A-Za-z0-9/_.?=&%:-]{0,199}$/;

// Adresse de la page, au format accepté par le serveur (sans les paramètres, encodée, 200 caractères).
export function reportPage(pathname) {
  const encoded = encodeURI(String(pathname || '/').split(/[?#]/)[0]).slice(0, 200);
  return PAGE.test(encoded) ? encoded : '/';
}

export function reportParams({ pathname, category, comment, excerpt }) {
  const text = String(excerpt ?? '').trim().slice(0, MAX_EXCERPT);
  return {
    p_page: reportPage(pathname),
    p_category: REPORT_CATEGORIES.some((item) => item.key === category) ? category : 'other',
    p_comment: String(comment ?? '').trim().slice(0, MAX_COMMENT),
    p_excerpt: text || null
  };
}

export async function submitErrorReport(fields) {
  const params = reportParams(fields);
  if (!params.p_comment) return { error: new Error('empty comment') };
  const { data, error } = await supabase.rpc('submit_error_report', params);
  return error ? { error } : { id: data };
}

export function reportErrorMessage(error) {
  if (!error) return '';
  const message = String(error.message ?? error.name);
  if (/error_report_limit/.test(message)) return 'இன்று 20 பிழைகளைத் தெரிவித்துவிட்டீர்கள்; நாளை மீண்டும் முயலுங்கள். நன்றி!';
  if (/fetch|network|timeout|abort/i.test(message)) return 'இணைய இணைப்பில் சிக்கல். மீண்டும் முயலுங்கள்.';
  return 'அனுப்ப முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.';
}
