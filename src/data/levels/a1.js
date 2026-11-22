// Contenu complet du niveau A1 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon A1.
import original from '../original/a1';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/a1';
import enrichments from '../enrichments/a1';

const contentModules = import.meta.glob('../content/a1-*.js', { eager: true });

export default buildLevel('A1', original, Object.values(contentModules).map((module) => module.default), tamilNotes, enrichments);
