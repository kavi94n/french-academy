// @vitest-environment node
// Garde-fou du découpage : l'application ne doit jamais importer data/lessons.js (tout le contenu d'un
// coup), réservé aux scripts et aux tests. Sinon les 209 leçons reviennent dans le bundle principal.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const src = fileURLToPath(new URL('..', import.meta.url));

function appFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'test' ? [] : appFiles(path);
    return /\.(js|jsx)$/.test(name) && !/\.test\.(js|jsx)$/.test(name) ? [path] : [];
  });
}

describe('découpage du contenu', () => {
  it('aucun fichier de l’application n’importe data/lessons.js', () => {
    const offenders = appFiles(src)
      .filter((path) => !path.endsWith(join('data', 'lessons.js')))
      .filter((path) => /from\s+['"][./]*(?:data\/)?lessons(?:\.js)?['"]/.test(readFileSync(path, 'utf8')))
      .map((path) => relative(src, path));
    expect(offenders).toEqual([]);
  });

  it('les rubriques du format complet sont chargées leçon par leçon, jamais avec le niveau', () => {
    const loader = readFileSync(join(src, 'data', 'content-loader.js'), 'utf8');
    expect(loader).toContain("import.meta.glob('./enrichments/*/*.js')");
    expect(loader).not.toMatch(/enrichments\/\*\/\*\.js'\s*,\s*\{\s*eager/);
    for (const level of ['a1', 'a2', 'b1', 'b2']) {
      const chunk = readFileSync(join(src, 'data', 'levels', `${level}.js`), 'utf8');
      expect(chunk).not.toMatch(/from\s+['"][./]*enrichments/);
    }
  });

  it('les niveaux sont chargés à la demande (imports dynamiques)', () => {
    const loader = readFileSync(join(src, 'data', 'content-loader.js'), 'utf8');
    for (const level of ['a1', 'a2', 'b1', 'b2']) {
      expect(loader).toContain(`import('./levels/${level}.js')`);
    }
  });
});
