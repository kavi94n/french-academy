// Contenu complet du niveau B2 (leçons d'origine + programme), chargé à la demande par content-loader.js.
// Vite en fait un fichier séparé : il n'est téléchargé qu'à l'ouverture d'une leçon B2.
// Les rubriques du format complet (data/enrichments/b2/<id>.js) n'y sont PAS : chaque leçon les charge
// séparément (content-loader.js, loadEnrichment), pour garder ce fichier léger.
import original from '../original/b2';
import { buildLevel } from '../level-data';
import tamilNotes from '../tamil-notes/b2';

const contentModules = import.meta.glob('../content/b2-*.js', { eager: true });

export default buildLevel('B2', original, Object.values(contentModules).map((module) => module.default), tamilNotes);
