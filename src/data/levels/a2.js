// Contenu complet du niveau A2 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon A2.
import original from '../original/a2';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/a2';
import enrichments from '../enrichments/a2';

const contentModules = import.meta.glob('../content/a2-*.js', { eager: true });

export default buildLevel('A2', original, Object.values(contentModules).map((module) => module.default), tamilNotes, enrichments);
