// Contenu complet du niveau B1 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon B1.
// Les rubriques du format complet (data/enrichments/b1/<id>.js) n'y sont PAS : chaque leçon les charge
// séparément (content-loader.js, loadEnrichment), pour garder ce fichier léger.
import original from '../original/b1';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/b1';

const contentModules = import.meta.glob('../content/b1-*.js', { eager: true });

export default buildLevel('B1', original, Object.values(contentModules).map((module) => module.default), tamilNotes);
