import registry from '../data/review-status';

// Circuit de validation des contenus (voir data/review-status.js).
export const STATUSES = ['brouillon', 'relu', 'valide', 'publie'];

export const STATUS_LABELS = {
  brouillon: { fr: 'Brouillon', ta: 'வரைவு' },
  relu: { fr: 'Relu', ta: 'சரிபார்க்கப்பட்டது' },
  valide: { fr: 'Validé', ta: 'ஒப்புதல் பெற்றது' },
  publie: { fr: 'Publié', ta: 'வெளியிடப்பட்டது' }
};

export const lessonKey = (level, id) => `${String(level).toUpperCase()}-${Number(id)}`;

// Statut d'une leçon : celui du registre s'il existe ; sinon « brouillon » (toutes les leçons actuelles
// portent draft: true), ou « publie » pour une leçon qui n'est pas marquée brouillon.
export function lessonStatus(level, lesson, source = registry) {
  const entry = source.lessons?.[lessonKey(level, lesson?.id)];
  if (entry && STATUSES.includes(entry.status)) return entry.status;
  return lesson?.draft === false || lesson?.draft === undefined ? 'publie' : 'brouillon';
}

export const isPublished = (status) => status === 'publie';

// Problèmes d'un registre : statut inconnu, leçon inexistante, relecteur ou date manquants.
// `known` : Set des clés 'A1-1'… qui existent vraiment.
export function registryProblems(source, known) {
  const problems = [];
  for (const [key, entry] of Object.entries(source.lessons ?? {})) {
    if (!/^(A1|A2|B1|B2)-\d+$/.test(key)) problems.push(`${key} : clé invalide (attendu A1-12)`);
    else if (known && !known.has(key)) problems.push(`${key} : aucune leçon avec cet identifiant`);
    if (!STATUSES.includes(entry?.status)) problems.push(`${key} : statut inconnu « ${entry?.status} »`);
    if (entry?.status !== 'brouillon' && !String(entry?.by ?? '').trim()) problems.push(`${key} : nom du relecteur manquant`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(entry?.date ?? ''))) problems.push(`${key} : date manquante ou invalide (AAAA-MM-JJ)`);
  }
  return problems;
}

// Nombre de leçons par statut, pour le suivi de la relecture.
export function statusCounts(lessonsByLevel, source = registry) {
  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const [level, lessons] of Object.entries(lessonsByLevel)) {
    for (const lesson of lessons) counts[lessonStatus(level, lesson, source)] += 1;
  }
  return counts;
}
