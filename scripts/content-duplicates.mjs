// Contrôle anti-doublons entre les contenus anciens et nouveaux (étape 1 du plan pédagogique).
// Fonctions pures : le test src/data/no-duplicates.test.js leur passe les données déjà chargées.
//
// Deux textes sont des doublons s'ils sont identiques après normalisation (casse, apostrophes,
// ponctuation et espaces ignorées). On compare à l'intérieur d'un même module :
//   phrases          : la phrase attendue (première réponse) de chaque question, tous niveaux
//   skills-questions : les questions d'un même type de compétence (ce, co, ee, eo, pron), tous niveaux
//   skills-titles    : les titres d'un même type de compétence, tous niveaux
//   skills-texts     : les titres des documents de compréhension écrite
//   skills-tasks     : les consignes d'expression écrite et orale
//   pron-pairs       : les paires minimales de prononciation
//   lesson-quiz      : les questions des quiz de leçons
//   stories          : les titres des histoires
// Un même thème dans deux compétences différentes (écouter puis parler « au marché ») n'est pas un doublon.

export function normalizeText(text) {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/[^\p{L}\p{M}\p{N}']+/gu, ' ')
    .trim();
}

export function collectEntries({ phrases = {}, skills = {}, lessonsByLevel = {}, stories = [] }) {
  const entries = [];
  const add = (group, text, place) => {
    const key = normalizeText(text);
    if (key) entries.push({ group, key, text: String(text), place });
  };
  for (const [level, series] of Object.entries(phrases)) {
    for (const serie of series ?? []) {
      (serie.questions ?? []).forEach((q, i) => add('phrases', q.answers?.[0] ?? q.full, `${level}/${serie.id}/${i + 1}`));
    }
  }
  for (const [level, kinds] of Object.entries(skills)) {
    for (const [kind, units] of Object.entries(kinds ?? {})) {
      for (const unit of units ?? []) {
        add(`skills-titles/${kind}`, unit.title?.fr, `${level}/${kind}/${unit.id}`);
        if (kind === 'ce') add('skills-texts', unit.document?.title, `${level}/ce/${unit.id}`);
        if (unit.task?.fr) add('skills-tasks', unit.task.fr, `${level}/${kind}/${unit.id}`);
        (unit.questions ?? []).forEach((q, i) => add(`skills-questions/${kind}`, q.fr, `${level}/${kind}/${unit.id}/${i + 1}`));
        for (const pair of unit.pairs ?? []) add('pron-pairs', [pair.a, pair.b].map(normalizeText).sort().join(' / '), `${level}/pron/${unit.id}`);
      }
    }
  }
  for (const [level, lessons] of Object.entries(lessonsByLevel)) {
    for (const lesson of lessons) {
      (lesson.quiz ?? []).forEach((q, i) => add('lesson-quiz', [q.fr, q.question].filter(Boolean).join(' | '), `${level}-${lesson.id}/q${i + 1}`));
    }
  }
  for (const story of stories) add('stories', story.title?.fr, story.id);
  return entries;
}

// Groupes de doublons : [{ group, key, text, places[] }] (au moins deux endroits).
export function findDuplicates(entries) {
  const byKey = new Map();
  for (const entry of entries) {
    const id = `${entry.group}\u0000${entry.key}`;
    const found = byKey.get(id) ?? { group: entry.group, key: entry.key, text: entry.text, places: [] };
    found.places.push(entry.place);
    byKey.set(id, found);
  }
  return [...byKey.values()].filter((dup) => dup.places.length > 1);
}

// Doublons nouveaux : ceux dont les endroits ne sont pas tous déjà connus (liste `known` de places[]).
export function newDuplicates(duplicates, known) {
  const allowed = known.map((places) => new Set(places));
  return duplicates.filter((dup) => !allowed.some((set) => dup.places.every((place) => set.has(place))));
}
