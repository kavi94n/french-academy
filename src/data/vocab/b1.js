// Banque de vocabulaire B1 (15 catégories, mots nouveaux par rapport à A1 et A2). Forme des lignes : voir src/lib/vocab.js.
// Contenus ORIGINAUX, en BROUILLON tant qu'un enseignant de FLE tamoulophone ne les a pas relus.
import travail from './b1/travail.js';
import societe from './b1/societe.js';
import culture from './b1/culture.js';
import vie from './b1/vie.js';
import langue from './b1/langue.js';

export default {
  level: 'B1',
  categories: [...travail, ...societe, ...culture, ...vie, ...langue]
};
