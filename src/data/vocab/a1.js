// Banque de vocabulaire A1 (15 catégories). Forme des lignes : voir src/lib/vocab.js.
// Contenus ORIGINAUX, en BROUILLON tant qu'un enseignant de FLE tamoulophone ne les a pas relus.
import personnes from './a1/personnes.js';
import maison from './a1/maison.js';
import ville from './a1/ville.js';
import ecole from './a1/ecole.js';
import services from './a1/services.js';
import verbes from './a1/verbes.js';

export default {
  level: 'A1',
  categories: [...personnes, ...maison, ...ville, ...ecole, ...services, ...verbes]
};
