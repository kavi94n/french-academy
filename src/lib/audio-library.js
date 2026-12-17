// Audio français pré-enregistré (voix neuronale Azure, générée une fois par scripts/generate-audio.mjs
// et servie comme fichiers statiques depuis public/audio/fr/). Fonctions pures, partagées par
// l'application et par le script : même phrase → même clé → même fichier.
//
// Une phrase = un fichier par vitesse (normal, slow) ; sur le site publié, ces fichiers sont
// regroupés en paquets (voir PACK_BUCKETS). L'application lit les fichiers d'un texte
// seulement si TOUTES ses phrases existent ; sinon elle garde la voix du navigateur.

export const AUDIO_BASE = '/audio/fr';
export const AUDIO_MODES = ['normal', 'slow'];
export const AUDIO_MANIFEST = `${AUDIO_BASE}/manifest.json`;

// Hachage cyrb53 (53 bits) : sans collision en pratique pour quelques dizaines de milliers de phrases.
function cyrb53(text, seed = 0) {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

export function audioKey(sentence) {
  return cyrb53(String(sentence).normalize('NFC').trim()).toString(36);
}

export function audioUrl(mode, key) {
  return `${AUDIO_BASE}/${mode}/${key}.mp3`;
}

// Site publié : Cloudflare Pages accepte au plus 20 000 fichiers. Au moment du build,
// scripts/pack-audio.mjs regroupe donc les MP3 de dist/ en « paquets » (plusieurs MP3 mis bout à
// bout) : un paquet par seau, la phrase étant rangée dans le seau calculé depuis sa clé. Le
// manifeste version 2 donne, pour chaque paquet, la liste ordonnée [clé, taille en octets].
// En développement (npm run dev), public/ garde un fichier par phrase et un manifeste version 1.
export const PACK_BUCKETS = 4096;

export function packBucket(key) {
  return (parseInt(key, 36) % PACK_BUCKETS).toString(36);
}

export function packUrl(mode, bucket) {
  return `${AUDIO_BASE}/packs/${mode}/${bucket}.bin`;
}

// Manifeste → { normal: Set, slow: Set, locations? } ; tout manifeste illisible donne des ensembles
// vides. Version 2 (paquets) : `locations[mode]` associe chaque clé à { pack, offset, length }.
export function parseManifest(json) {
  const data = json && typeof json === 'object' ? json : {};
  if (data.packs && typeof data.packs === 'object') {
    const library = { locations: {} };
    for (const mode of AUDIO_MODES) {
      const keys = new Set();
      const locations = new Map();
      for (const [bucket, entries] of Object.entries(data.packs[mode] ?? {})) {
        if (!Array.isArray(entries)) continue;
        let offset = 0;
        for (const entry of entries) {
          const [key, length] = Array.isArray(entry) ? entry : [];
          if (typeof key !== 'string' || !Number.isInteger(length) || length < 0) break;
          if (length === 0) continue; // fichier vide : la voix du navigateur lira cette phrase
          keys.add(key);
          locations.set(key, { pack: packUrl(mode, bucket), offset, length });
          offset += length;
        }
      }
      library[mode] = keys;
      library.locations[mode] = locations;
    }
    return library;
  }
  const modes = data.modes ?? {};
  return Object.fromEntries(AUDIO_MODES.map((mode) => [mode, new Set(Array.isArray(modes[mode]) ? modes[mode] : [])]));
}

// Fichiers d'un texte déjà découpé en phrases, ou null s'il en manque une. Chaque élément est une
// adresse de MP3 (version 1) ou un extrait de paquet { pack, offset, length } (version 2).
export function audioFilesFor(sentences, mode, library) {
  const available = library?.[mode];
  if (!available || sentences.length === 0) return null;
  const locations = library.locations?.[mode];
  const clips = [];
  for (const sentence of sentences) {
    const key = audioKey(sentence);
    if (!available.has(key)) return null;
    clips.push(locations?.get(key) ?? audioUrl(mode, key));
  }
  return clips;
}

// Champs qui ne sont jamais lus en français (traductions et explications tamoules, identifiants,
// réglages d'affichage).
const SKIPPED_KEYS = new Set(['ta', 'tamil', 'explanation', 'intro', 'situation', 'id', 'kind', 'icon', 'color', 'hue', 'href', 'url', 'level', 'ref', 'answer']);
const TAMIL = /[஀-௿]/;
const LETTERS = /[a-zàâäçéèêëîïôöùûüÿœæ]/i;

// Toutes les chaînes françaises d'une donnée (leçon, unité, examen), sans doublon.
export function collectFrenchStrings(value, found = new Set(), key = '') {
  if (typeof value === 'string') {
    if (!TAMIL.test(value) && LETTERS.test(value) && !/https?:\/\//.test(value)) found.add(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectFrenchStrings(item, found, key));
  } else if (value && typeof value === 'object') {
    for (const [childKey, child] of Object.entries(value)) {
      if (!SKIPPED_KEYS.has(childKey)) collectFrenchStrings(child, found, childKey);
    }
  }
  return found;
}
