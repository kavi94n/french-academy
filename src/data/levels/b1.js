// Contenu complet du niveau B1 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon B1.
import original from '../original/b1';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/b1';
import enrichments from '../enrichments/b1';

const contentModules = import.meta.glob('../content/b1-*.js', { eager: true });

export default buildLevel('B1', original, Object.values(contentModules).map((module) => module.default), tamilNotes, enrichments);
