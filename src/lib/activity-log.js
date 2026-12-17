// Journal local des activités (dans ce navigateur) : complète les données du serveur, qui ne gardent
// que le meilleur score d'une leçon (refaire une leçon sans faire mieux n'y laisse pas de trace).
// Objectif du jour choisi par l'élève : 1, 2 ou 3 activités.
import { dayKey } from './motivation.js';

const LOG_KEY = 'fa-activity';
const GOAL_KEY = 'fa-daily-goal';
const KEEP_DAYS = 120;
export const DAILY_GOALS = [1, 2, 3];

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // stockage indisponible : sans gravité, le serveur garde l'essentiel
  }
}

// { 'AAAA-MM-JJ': nombre de quiz de leçon terminés ce jour-là }
export function getLocalLessonLog() {
  const log = read(LOG_KEY, {});
  return log && typeof log === 'object' && !Array.isArray(log) ? log : {};
}

export function recordLessonActivity(now = new Date()) {
  const log = getLocalLessonLog();
  const key = dayKey(now);
  log[key] = (Number(log[key]) || 0) + 1;
  const kept = Object.keys(log).sort().slice(-KEEP_DAYS);
  write(LOG_KEY, Object.fromEntries(kept.map((day) => [day, log[day]])));
}

export function getDailyGoal() {
  const goal = Number(read(GOAL_KEY, 1));
  return DAILY_GOALS.includes(goal) ? goal : 1;
}

export function setDailyGoal(goal) {
  if (DAILY_GOALS.includes(goal)) write(GOAL_KEY, goal);
}
