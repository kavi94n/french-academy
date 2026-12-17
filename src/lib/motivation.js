// Motivation : jours d'activité, série de jours, objectif du jour et badges.
// Tout est calculé à partir des données déjà enregistrées (leçons, évaluations) et du journal local.
// Les jours sont comptés dans le fuseau horaire de l'appareil de l'élève (partout dans le monde).

const pad = (n) => String(n).padStart(2, '0');

export function dayKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function shiftDay(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function countBy(values) {
  const counts = new Map();
  for (const value of values) {
    const key = dayKey(value);
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

// Activités par jour. Pour les leçons, on prend le plus grand des deux comptes (serveur ou appareil),
// pour ne pas compter deux fois un quiz enregistré aux deux endroits ; les évaluations s'ajoutent.
export function activityDays({ progressRows = [], results = [], localLog = {} }) {
  const lessons = countBy(progressRows.map((row) => row.completed_at));
  const assessments = countBy(results.map((row) => row.created_at));
  const days = new Map();
  const keys = new Set([...lessons.keys(), ...assessments.keys(), ...Object.keys(localLog)]);
  for (const key of keys) {
    const lessonCount = Math.max(lessons.get(key) ?? 0, Number(localLog[key]) || 0);
    const total = lessonCount + (assessments.get(key) ?? 0);
    if (total > 0) days.set(key, total);
  }
  return days;
}

export function todayCount(days, now = new Date()) {
  return days.get(dayKey(now)) ?? 0;
}

// Série en cours : jours consécutifs jusqu'à aujourd'hui. Si rien n'est fait aujourd'hui, la série
// d'hier compte encore (l'élève a toute la journée pour la prolonger).
export function currentStreak(days, now = new Date()) {
  let day = days.has(dayKey(now)) ? now : shiftDay(now, -1);
  let streak = 0;
  while (days.has(dayKey(day))) {
    streak += 1;
    day = shiftDay(day, -1);
  }
  return streak;
}

export function longestStreak(days) {
  let best = 0;
  for (const key of days.keys()) {
    const [y, m, d] = key.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    if (days.has(dayKey(shiftDay(date, -1)))) continue; // pas le début d'une série
    let length = 0;
    let cursor = date;
    while (days.has(dayKey(cursor))) {
      length += 1;
      cursor = shiftDay(cursor, 1);
    }
    best = Math.max(best, length);
  }
  return best;
}

// Les 7 derniers jours, du plus ancien à aujourd'hui.
export function lastSevenDays(days, now = new Date()) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = shiftDay(now, index - 6);
    return { date, key: dayKey(date), active: days.has(dayKey(date)), today: index === 6 };
  });
}

export const BADGES = [
  { id: 'first-lesson', icon: '🌱', ta: 'முதல் பாடம்', how: 'ஒரு பாடத்தின் வினாடி வினாவை முடியுங்கள்.' },
  { id: 'perfect', icon: '⭐', ta: 'முழு மதிப்பெண்', how: 'ஒரு வினாடி வினாவில் எல்லா விடைகளும் சரியாகப் பெறுங்கள்.' },
  { id: 'ten-lessons', icon: '📘', ta: '10 பாடங்கள்', how: '10 பாடங்களை முடியுங்கள்.' },
  { id: 'streak-3', icon: '🔥', ta: '3 நாள் தொடர்ச்சி', how: 'தொடர்ந்து 3 நாட்கள் பயிற்சி செய்யுங்கள்.' },
  { id: 'streak-7', icon: '🏆', ta: '7 நாள் தொடர்ச்சி', how: 'தொடர்ந்து 7 நாட்கள் பயிற்சி செய்யுங்கள்.' },
  { id: 'stage', icon: '🧗', ta: 'முதல் படிநிலை', how: 'ஒரு படிநிலைத் தேர்வில் தேர்ச்சி பெறுங்கள்.' },
  { id: 'mock-exam', icon: '📝', ta: 'முதல் மாதிரித் தேர்வு', how: 'ஒரு மாதிரித் தேர்வை (DELF வகை) முடியுங்கள்.' },
  { id: 'level-done', icon: '🎓', ta: 'ஒரு நிலை முடிந்தது', how: 'ஒரு நிலையின் எல்லாப் பாடங்களையும் முடியுங்கள்.' }
];

// lessonsByLevel : { A1: [ids…], … } (catalogue). Renvoie les badges avec `earned` (vrai / faux).
export function badgeStatus({ progressRows = [], results = [], longest = 0, lessonsByLevel = {} }) {
  const done = new Set(progressRows.map((row) => `${row.level}-${row.lesson_id}`));
  const earned = {
    'first-lesson': progressRows.length >= 1,
    perfect: progressRows.some((row) => row.total > 0 && row.score === row.total),
    'ten-lessons': progressRows.length >= 10,
    'streak-3': longest >= 3,
    'streak-7': longest >= 7,
    stage: results.some((row) => row.kind === 'stage' && row.passed === true),
    'mock-exam': results.some((row) => row.kind === 'level_exam'),
    'level-done': Object.entries(lessonsByLevel).some(([level, ids]) => ids.length > 0 && ids.every((id) => done.has(`${level}-${id}`)))
  };
  return BADGES.map((badge) => ({ ...badge, earned: Boolean(earned[badge.id]) }));
}
