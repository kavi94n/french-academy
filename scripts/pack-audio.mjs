// Regroupe les MP3 des phrases (dist/audio/fr/normal et slow) en paquets, après le build.
// Raison : Cloudflare Pages refuse un déploiement de plus de 20 000 fichiers, et il y a un MP3 par
// phrase et par vitesse (plus de 30 000). Les fichiers de public/ ne sont jamais modifiés : seul le
// dossier dist/ (copie publiée) est transformé. Voir PACK_BUCKETS dans src/lib/audio-library.js.
//
// Usage : node scripts/pack-audio.mjs [dossier du build, par défaut dist]
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUDIO_MODES, PACK_BUCKETS, packBucket } from '../src/lib/audio-library.js';

const MAX_FILES = 20000;

function countFiles(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return total;
}

export function packAudio(distDir) {
  const audioDir = join(distDir, 'audio', 'fr');
  const manifestPath = join(audioDir, 'manifest.json');
  if (!existsSync(manifestPath)) {
    console.log('Audio : aucun manifeste dans le build, rien à regrouper.');
    return null;
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest.version === 2) {
    console.log('Audio : déjà regroupé.');
    return manifest;
  }
  const packed = { version: 2, voice: manifest.voice, buckets: PACK_BUCKETS, packs: {} };
  let clips = 0;
  let packs = 0;
  for (const mode of AUDIO_MODES) {
    const sourceDir = join(audioDir, mode);
    const buckets = new Map();
    for (const key of [...(manifest.modes?.[mode] ?? [])].sort()) {
      const file = join(sourceDir, `${key}.mp3`);
      if (!existsSync(file)) continue;
      const data = readFileSync(file);
      if (data.length === 0) continue; // MP3 vide (génération interrompue) : non publié
      const bucket = packBucket(key);
      if (!buckets.has(bucket)) buckets.set(bucket, []);
      buckets.get(bucket).push({ key, data });
    }
    const outDir = join(audioDir, 'packs', mode);
    mkdirSync(outDir, { recursive: true });
    packed.packs[mode] = {};
    for (const [bucket, items] of buckets) {
      writeFileSync(join(outDir, `${bucket}.bin`), Buffer.concat(items.map((item) => item.data)));
      packed.packs[mode][bucket] = items.map((item) => [item.key, item.data.length]);
      clips += items.length;
      packs += 1;
    }
    rmSync(sourceDir, { recursive: true, force: true });
  }
  writeFileSync(manifestPath, JSON.stringify(packed));
  const total = countFiles(distDir);
  console.log(`Audio : ${clips} phrases regroupées en ${packs} paquets. Build : ${total} fichiers (limite Cloudflare : ${MAX_FILES}).`);
  if (total > MAX_FILES) {
    console.error('Trop de fichiers pour Cloudflare Pages : déploiement impossible.');
    process.exitCode = 1;
  }
  return packed;
}

if (process.argv[1] && resolve(fileURLToPath(import.meta.url)) === resolve(process.argv[1])) {
  packAudio(resolve(process.argv[2] ?? 'dist'));
}
