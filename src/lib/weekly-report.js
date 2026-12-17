import { activityDays, dayKey } from './motivation.js';

// Rapport de la semaine : les 7 derniers jours comparés aux 7 jours d'avant, à partir des données
// déjà enregistrées (leçons, évaluations, carnet de révision, journal local). Rien de nouveau n'est stocké.
function windowKeys(now, fromDaysAgo, toDaysAgo) {
  const keys = new Set();
  for (let ago = fromDaysAgo; ago <= toDaysAgo; ago += 1) {
    keys.add(dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - ago)));
  }
  return keys;
}

function summarize(keys, { days, progressRows, results }) {
  let activities = 0;
  let activeDays = 0;
  for (const key of keys) {
    const count = days.get(key) ?? 0;
    activities += count;
    if (count > 0) activeDays += 1;
  }
  const inWindow = (value) => keys.has(dayKey(value));
  const lessons = progressRows.filter((row) => inWindow(row.completed_at));
  const tests = results.filter((row) => inWindow(row.created_at));
  const scored = [...lessons, ...tests].filter((row) => row.total > 0);
  const average = scored.length
    ? Math.round((scored.reduce((sum, row) => sum + row.score / row.total, 0) / scored.length) * 100)
    : null;
  return { activities, activeDays, lessons: lessons.length, tests: tests.length, average };
}

export function weeklyReport({ progressRows = [], results = [], reviewItems = [], localLog = {}, dueCount = 0, targetDays = null, now = new Date() }) {
  const days = activityDays({ progressRows, results, localLog });
  const thisWeek = summarize(windowKeys(now, 0, 6), { days, progressRows, results });
  const lastWeek = summarize(windowKeys(now, 7, 13), { days, progressRows, results });
  const mastered = reviewItems.filter((item) => item.box >= 3).length;
  return { thisWeek, lastWeek, mastered, dueCount, targetDays, advice: weeklyAdvice({ thisWeek, dueCount, targetDays }) };
}

// Un conseil en tamoul, le plus utile d'abord.
export function weeklyAdvice({ thisWeek, dueCount, targetDays }) {
  if (thisWeek.activeDays === 0) return 'இந்த வாரம் இன்னும் தொடங்கவில்லை. இன்று 10 நிமிடம் மட்டும் ஒதுக்கி ஒரு பாடம் செய்யுங்கள் — சிறிய தொடக்கமே போதும்.';
  if (dueCount >= 10) return `மீள்பார்வைக்கு ${dueCount} சொற்கள் காத்திருக்கின்றன. புதிய பாடத்துக்கு முன் அவற்றைச் செய்யுங்கள்; மறக்காமல் இருக்க இதுவே சிறந்த வழி.`;
  if (thisWeek.average !== null && thisWeek.average < 60) return 'இந்த வார மதிப்பெண் 60%-க்குக் குறைவு. அவசரப்பட வேண்டாம்: புதிய பாடத்துக்கு முன் முந்தைய பாடங்களை மீண்டும் செய்யுங்கள்.';
  if (targetDays && thisWeek.activeDays < targetDays) {
    const missing = targetDays - thisWeek.activeDays;
    return `உங்கள் இலக்கு வாரத்துக்கு ${targetDays} நாட்கள்; இன்னும் ${missing} ${missing > 1 ? 'நாட்கள்' : 'நாள்'} பயிற்சி செய்தால் இலக்கை அடைவீர்கள்.`;
  }
  return 'சிறப்பு! இதே வேகத்தில் தொடருங்கள். கேட்டல் பட்டறையில் சிறு கதைகளைக் கேட்டு எழுதிப் பாருங்கள்.';
}

// « +2 », « −1 », « = » : évolution par rapport à la semaine d'avant.
export function trend(now, before) {
  const diff = now - before;
  if (diff === 0) return '=';
  return diff > 0 ? `+${diff}` : `−${Math.abs(diff)}`;
}
