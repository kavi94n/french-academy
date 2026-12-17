// Plan d'étude choisi par l'élève (mémorisé dans ce navigateur) : nombre de jours par semaine et
// minutes par jour. Les tâches du jour sont calculées à partir de ce qui existe déjà : carnet de
// révision, prochaine leçon, histoires, atelier d'écoute.
const KEY = 'fa-study-plan';
export const PLAN_DAYS = [3, 5, 7];
export const PLAN_MINUTES = [10, 20, 30];

export function getStudyPlan() {
  try {
    const plan = JSON.parse(window.localStorage.getItem(KEY) ?? 'null');
    if (plan && PLAN_DAYS.includes(plan.days) && PLAN_MINUTES.includes(plan.minutes)) return plan;
  } catch {
    // illisible : pas de plan
  }
  return null;
}

export function saveStudyPlan(plan) {
  if (!plan || !PLAN_DAYS.includes(plan.days) || !PLAN_MINUTES.includes(plan.minutes)) return null;
  const clean = { days: plan.days, minutes: plan.minutes };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(clean));
  } catch {
    // non mémorisé : le plan vaut pour cette visite
  }
  return clean;
}

export function clearStudyPlan() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // rien à faire
  }
}

// Tâches du jour, dans l'ordre conseillé : d'abord ce qui risque d'être oublié (révision), puis
// la nouvelle leçon, puis l'écoute et la parole. La somme des minutes ne dépasse pas le temps choisi.
export function todayTasks({ minutes, dueCount = 0, nextLesson = null }) {
  const tasks = [];
  let left = minutes;
  const add = (task) => {
    if (task.minutes <= left) {
      tasks.push(task);
      left -= task.minutes;
    }
  };
  if (dueCount > 0) add({ key: 'review', icon: '🔁', label: `மீள்பார்வை (${dueCount})`, to: '/revision', minutes: 5 });
  if (nextLesson) {
    add({ key: 'lesson', icon: '📘', label: `புதிய பாடம்: ${nextLesson.lesson.title}`, to: `/cours/${nextLesson.level}/${nextLesson.lesson.id}`, minutes: dueCount > 0 && minutes === 10 ? 5 : 10 });
  }
  add({ key: 'story', icon: '📚', label: 'ஒரு சிறு கதை படித்துக் கேளுங்கள்', to: '/histoires', minutes: 10 });
  add({ key: 'dictation', icon: '✍️', label: 'சொல்வதை எழுதுதல் (dictée)', to: '/atelier-ecoute?mode=dictee', minutes: 5 });
  add({ key: 'shadowing', icon: '🗣️', label: 'கூடவே சொல்லுதல் (shadowing)', to: '/atelier-ecoute?mode=shadowing', minutes: 5 });
  return tasks;
}
