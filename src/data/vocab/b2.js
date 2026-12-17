// Banque de vocabulaire B2 (15 catégories, mots nouveaux par rapport à A1, A2 et B1). Forme des lignes : voir src/lib/vocab.js.
// Contenus ORIGINAUX, en BROUILLON tant qu'un enseignant de FLE tamoulophone ne les a pas relus.
import pro from './b2/pro.js';
import savoirs from './b2/savoirs.js';
import societe from './b2/societe.js';
import esprit from './b2/esprit.js';
import langue from './b2/langue.js';

export default {
  level: 'B2',
  categories: [...pro, ...savoirs, ...societe, ...esprit, ...langue]
};
