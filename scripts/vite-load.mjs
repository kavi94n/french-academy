// Loads project modules (lessons, progress.js…) for the scripts and tests, WITHOUT Vite.
// Why: on the Windows development computer, Vite's module runner hangs at random on a file and gives up
// after its fixed 60 s ("transport invoke timed out"), even after a restart. Plain Node never had that
// problem, so Node loads the files itself, taught the three Vite habits that our data files use:
//   - import.meta.glob('./dir/*.js', { eager: true })  -> static imports of the matching files;
//   - imports without extension ('./original/a1')       -> '.js', '.jsx' or '/index.js';
//   - imports of .json files                            -> the JSON as the default export.
// Only the module graph of src/ and scripts/ is concerned; node_modules are loaded as usual.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const projectUrl = pathToFileURL(projectRoot).href;
// Aliases of the current loader: [{ find: RegExp, replacement: absolute path }].
let aliases = [];

const GLOB = /import\.meta\.glob\(\s*(['"])([^'"]+)\1\s*(,\s*\{\s*eager\s*:\s*true\s*\})?\s*\)/g;

// import.meta.glob -> imports + an object { './dir/file.js': module, … }, like Vite with eager: true.
export function expandGlobs(source, filePath) {
  const imports = [];
  let count = 0;
  const code = source.replace(GLOB, (match, quote, pattern, eager) => {
    if (!eager) throw new Error(`${filePath} : import.meta.glob sans { eager: true } n'est pas pris en charge hors de Vite`);
    const m = pattern.match(/^(\.{1,2}\/(?:[^*]+\/)?)\*(\.[a-z]+)$/);
    if (!m) throw new Error(`${filePath} : motif import.meta.glob non pris en charge : ${pattern}`);
    const [, dir, ext] = m;
    const files = readdirSync(join(dirname(filePath), dir)).filter((name) => name.endsWith(ext)).sort();
    const entries = files.map((name) => {
      const id = `__glob_${count++}`;
      imports.push(`import * as ${id} from ${JSON.stringify(dir + name)};`);
      return `${JSON.stringify(dir + name)}: ${id}`;
    });
    return `{ ${entries.join(', ')} }`;
  });
  return imports.length ? `${imports.join('\n')}\n${code}` : code;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    for (const alias of aliases) {
      if (alias.find.test(specifier)) return nextResolve(pathToFileURL(alias.replacement).href, context);
    }
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      const parent = context.parentURL ?? '';
      if (!specifier.startsWith('.') || !parent.startsWith(projectUrl)) throw error;
      const base = new URL(specifier, parent);
      for (const suffix of ['.js', '.jsx', '/index.js']) {
        const candidate = new URL(base.href + suffix);
        if (existsSync(fileURLToPath(candidate))) return nextResolve(candidate.href, context);
      }
      throw error;
    }
  },
  load(url, context, nextLoad) {
    if (url.startsWith(projectUrl) && !url.includes('/node_modules/')) {
      const filePath = fileURLToPath(url);
      if (url.endsWith('.json')) {
        return { format: 'module', source: `export default ${readFileSync(filePath, 'utf8')};`, shortCircuit: true };
      }
      if (url.endsWith('.js') || url.endsWith('.mjs')) {
        const source = readFileSync(filePath, 'utf8');
        if (source.includes('import.meta.glob')) {
          return { format: 'module', source: expandGlobs(source, filePath), shortCircuit: true };
        }
      }
    }
    return nextLoad(url, context);
  }
});

// Same use as before (when it was Vite): const modules = await openModules(); await modules.load('/src/data/lessons.js').
// `resolve.alias` replaces a module by another one (e.g. ../supabase by a fake, in test:security).
export async function openModules({ resolve } = {}) {
  aliases = resolve?.alias ?? [];
  const load = (path) => import(pathToFileURL(join(projectRoot, path)).href);
  return {
    load,
    // For renderLessonIndex(), written for a Vite server.
    server: () => ({ ssrLoadModule: load }),
    close: async () => {
      aliases = [];
    }
  };
}
