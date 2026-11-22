// Contenu complet du niveau B2 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon B2.
import original from '../original/b2';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/b2';
import enrichments from '../enrichments/b2';

const contentModules = import.meta.glob('../content/b2-*.js', { eager: true });

export default buildLevel('B2', original, Object.values(contentModules).map((module) => module.default), tamilNotes, enrichments);
