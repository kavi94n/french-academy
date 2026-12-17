// Banque de vocabulaire A2 (15 catégories, mots nouveaux par rapport à A1). Forme des lignes : voir src/lib/vocab.js.
// Contenus ORIGINAUX, en BROUILLON tant qu'un enseignant de FLE tamoulophone ne les a pas relus.
import logement from './a2/logement.js';
import santeTravail from './a2/sante-travail.js';
import societe from './a2/societe.js';
import monde from './a2/monde.js';
import expression from './a2/expression.js';

export default {
  level: 'A2',
  categories: [...logement, ...santeTravail, ...societe, ...monde, ...expression]
};
