// Leçons au format complet (18 rubriques), niveau B2 : UN FICHIER PAR LEÇON dans ./b2/<id>.js
// (export default de l'enrichissement de la leçon <id>). Ce fichier les rassemble pour les scripts et les
// tests (data/lessons.js) ; l'application, elle, charge chaque leçon séparément (content-loader.js,
// loadEnrichment), pour que le téléchargement d'une leçon reste léger sur téléphone.
//
// BROUILLONS (draft: true) : à faire relire par un enseignant de FLE tamoulophone avant validation.
// Forme d'une leçon :
//   objectives[] (ta), details[{ title, ta }], rules[{ fr, ta }], formation[{ pattern, ta }],
//   examples[{ fr, ta }], comparison{ ta, items[{ fr, ta }] },
//   exercises{ easy|medium|hard: [{ type: 'choice'|'fill'|'fix'|'translate', prompt, options?, answer, explanation }] }
//     choice : answer = index de la bonne option ; autres types : answer = texte attendu (accents vérifiés), accept[] = variantes acceptées
//   summary[] (ta), conversationTips[{ fr, ta }], draft
// Règles de qualité vérifiées par npm run check:content (scripts/content-rules.mjs).
const modules = import.meta.glob('./b2/*.js', { eager: true });

export default Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [Number(path.match(/(\d+)\.js$/)[1]), module.default])
);
