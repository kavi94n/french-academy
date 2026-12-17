// Chargement à la demande des unités de compétences (data/skills/<niveau>/<compétence>.js).
// La promesse est mise en cache, comme l'exige use() de React. En cas d'échec (hors connexion),
// la promesse renvoie null et le cache est vidé : la page propose de réessayer.
import { SKILLS } from './skill-catalog';

const modules = import.meta.glob('./skills/*/*.js');
const cache = new Map();

function cached(key, load) {
  if (!cache.has(key)) {
    cache.set(
      key,
      load().catch(() => {
        cache.delete(key);
        return null;
      })
    );
  }
  return cache.get(key);
}

// Unités d'une compétence pour un niveau ([] si aucune n'est encore rédigée).
export function loadSkillUnits(level, skillKey) {
  const path = `./skills/${String(level).toLowerCase()}/${skillKey}.js`;
  const load = modules[path];
  if (!load) return cached(path, () => Promise.resolve([]));
  return cached(path, () => load().then((module) => module.default));
}

// Les cinq compétences d'un niveau : { pron: [...], co: [...], ... } (null si un fichier n'a pas pu être chargé).
export function loadAllSkillUnits(level) {
  const key = `all/${String(level).toLowerCase()}`;
  return cached(key, () =>
    Promise.all(SKILLS.map((skill) => loadSkillUnits(level, skill.key))).then((lists) => {
      if (lists.some((list) => list === null)) throw new Error('skill units unavailable');
      return Object.fromEntries(SKILLS.map((skill, index) => [skill.key, lists[index]]));
    })
  );
}
