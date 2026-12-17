// Génère src/data/glossary.json : le dictionnaire au toucher (mot français → sens tamoul),
// tiré des listes de vocabulaire de toutes les leçons. Les mots-outils sont dans
// src/data/glossary-core.js et les formes des verbes viennent du conjugueur (calculées dans
// l'application) : ils ne sont pas répétés ici.
// Run: npm run build:glossary        (écrit le fichier)
//      vérifié par src/data/glossary.test.js (le fichier doit être à jour)
import { readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dataDir = fileURLToPath(new URL('../src/data/', import.meta.url));
const LEVELS = ['a1', 'a2', 'b1', 'b2'];
const ARTICLE = /^(?:le |la |les |l'|un |une |des |du |de la |de l'|se |s'|mon |ma |mes |ton |ta |tes |son |sa |ses |notre |nos |votre |vos |ce |cet |cette |ces )/i;
const WORD = /^[\p{L}][\p{L}'-]*$/u;

export const normalizeWord = (word) => word.toLowerCase().replace(/[’‘]/g, "'").trim();

// « indien(ne) » → indien, indienne ; « content(e) » → content, contente.
function variants(word) {
  const match = word.match(/^(.+?)\((\p{L}+)\)$/u);
  return match ? [match[1], match[1] + match[2]] : [word];
}

// « கோடைக்காலம் (é) » → கோடைக்காலம் ; « ஒரு பூ », « அந்த வீடு » → பூ, வீடு (l'article est déjà en français).
const cleanTamil = (ta) => ta.replace(/\s*\([\p{Script=Latin}\s,]+\)\s*$/u, '').replace(/^(?:ஒரு|அந்த|சில)\s+/u, '').replace(/[.!?]+$/, '').trim();

function split(fr, ta, separator) {
  const frParts = fr.split(separator);
  const taParts = ta.split(separator);
  if (frParts.length === 1) return [[fr, ta]];
  if (taParts.length === frParts.length) return frParts.map((part, i) => [part, taParts[i]]);
  if (taParts.length === 1) return frParts.map((part) => [part, ta]); // formes d'un même mot
  return [];
}

export async function collectGlossary() {
  const entries = {};
  for (const level of LEVELS) {
    const files = [`original/${level}.js`, ...readdirSync(`${dataDir}content`).filter((name) => name.startsWith(`${level}-`)).sort().map((name) => `content/${name}`)];
    for (const file of files) {
      const lessons = (await import(pathToFileURL(dataDir + file).href)).default;
      for (const lesson of lessons) {
        for (const item of lesson.vocabulary ?? []) {
          const fr = item.fr.replace(/[’‘]/g, "'");
          for (const [frDash, taDash] of split(fr, item.ta, ' — ')) {
            for (const [frPart, taPart] of split(frDash, taDash, ' / ')) {
              const bare = frPart.trim().replace(/[.!?,;:]+$/, '').replace(ARTICLE, '').trim();
              for (const word of variants(bare)) {
                if (!WORD.test(word)) continue;
                const key = normalizeWord(word);
                const ta = cleanTamil(taPart);
                if (!entries[key] && /[\u0B80-\u0BFF]/.test(ta)) entries[key] = [ta, frPart.trim().replace(/[.!?,;:]+$/, ''), level.toUpperCase()];
              }
            }
          }
        }
      }
    }
  }
  return Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b, 'fr')));
}

export async function renderGlossary() {
  return `${JSON.stringify(await collectGlossary())}\n`;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const content = await renderGlossary();
  writeFileSync(new URL('../src/data/glossary.json', import.meta.url), content);
  console.log(`Écrit : src/data/glossary.json (${Object.keys(JSON.parse(content)).length} mots)`);
}
