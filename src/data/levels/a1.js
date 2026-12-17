// Contenu complet du niveau A1 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon A1.
// Les rubriques du format complet (data/enrichments/a1/<id>.js) n'y sont PAS : chaque leçon les charge
// séparément (content-loader.js, loadEnrichment), pour garder ce fichier léger.
import original from '../original/a1';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/a1';

const contentModules = import.meta.glob('../content/a1-*.js', { eager: true });

export default buildLevel('A1', original, Object.values(contentModules).map((module) => module.default), tamilNotes);
