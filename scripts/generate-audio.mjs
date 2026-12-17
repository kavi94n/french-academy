// Génère l'audio français pré-enregistré (voix neuronale Azure) dans public/audio/fr/.
// Usage :
//   npm run audio:generate -- --level A1 --dry-run   compte seulement (aucun appel, aucune clé)
//   npm run audio:generate -- --level A1             génère A1 (vitesses normale et lente)
//   options : --mode normal|slow|both, --max-chars 100000,
//             --only a1/1.js   (seulement les fichiers de données dont le chemin contient ce texte)
//
// Secrets : la clé est lue dans env/.env.azure.local (ignoré par Git, jamais chargé par Vite) :
//   AZURE_SPEECH_KEY=...
//   AZURE_SPEECH_REGION=francecentral
//   AZURE_SPEECH_VOICE=fr-FR-DeniseNeural   (facultatif)
// La clé n'est jamais affichée ni écrite ailleurs. Le site ne reçoit que les fichiers MP3.
//
// Budget : offre gratuite F0 (500 000 caractères par mois). Le script compte ce qu'il envoie dans
// scripts/.audio-usage.json et s'arrête à AUDIO_MONTHLY_LIMIT (450 000 par défaut, marge de
// sécurité). Il reprend là où il s'est arrêté : un fichier déjà présent n'est jamais régénéré.
import '../config/env-local-guard.js';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { AUDIO_MODES, audioKey, collectFrenchStrings } from '../src/lib/audio-library.js';
import { splitSentences } from '../src/lib/speech.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dataDir = join(root, 'src', 'data');
const outDir = join(root, 'public', 'audio', 'fr');
const usageFile = join(root, 'scripts', '.audio-usage.json');
const secretFile = join(root, 'env', '.env.azure.local');

// ------------------------------------------------------------------ options
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] && !args[index + 1].startsWith('--') ? args[index + 1] : fallback;
};
const level = option('level', 'A1').toUpperCase();
const modeOption = option('mode', 'both');
const modes = modeOption === 'both' ? AUDIO_MODES : [modeOption];
const dryRun = args.includes('--dry-run');
const only = option('only', '').replace(/\\/g, '/').toLowerCase();
if (!['A1', 'A2', 'B1', 'B2', 'ALL'].includes(level)) throw new Error('--level : A1, A2, B1, B2 ou ALL');
if (!modes.every((mode) => AUDIO_MODES.includes(mode))) throw new Error('--mode : normal, slow ou both');

// ------------------------------------------------------------------ phrases à enregistrer
function dataFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return dataFiles(path);
    return name.endsWith('.js') && !name.includes('.test.') ? [path] : [];
  });
}

function matchesLevel(path) {
  if (level === 'ALL' && !only) return true;
  const rel = relative(dataDir, path).replace(/\\/g, '/').toLowerCase();
  if (only && !rel.includes(only)) return false;
  return new RegExp(`(^|/)${level.toLowerCase()}([/.-])`).test(rel);
}

async function collectSentences() {
  const strings = new Set();
  const skipped = [];
  for (const path of dataFiles(dataDir).filter(matchesLevel)) {
    if (readFileSync(path, 'utf8').includes('import.meta')) continue; // chargeurs Vite : pas de contenu
    try {
      const module = await import(pathToFileURL(path).href);
      collectFrenchStrings(module.default, strings);
    } catch (error) {
      skipped.push(`${relative(root, path)} (${error.message.split('\n')[0]})`);
    }
  }
  const sentences = new Map();
  for (const text of strings) for (const sentence of splitSentences(text)) sentences.set(audioKey(sentence), sentence);
  return { sentences, skipped };
}

// ------------------------------------------------------------------ secrets, budget
function readSecrets() {
  if (!existsSync(secretFile)) {
    throw new Error('Fichier env/.env.azure.local introuvable : créez-le avec AZURE_SPEECH_KEY et AZURE_SPEECH_REGION.');
  }
  const values = {};
  for (const line of readFileSync(secretFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (match) values[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
  if (!values.AZURE_SPEECH_KEY || !values.AZURE_SPEECH_REGION) {
    throw new Error('AZURE_SPEECH_KEY ou AZURE_SPEECH_REGION manquant dans env/.env.azure.local.');
  }
  return { key: values.AZURE_SPEECH_KEY, region: values.AZURE_SPEECH_REGION, voice: values.AZURE_SPEECH_VOICE || 'fr-FR-DeniseNeural' };
}

const month = new Date().toISOString().slice(0, 7);
const monthlyLimit = Number(process.env.AUDIO_MONTHLY_LIMIT || 450000);
function readUsage() {
  try {
    return JSON.parse(readFileSync(usageFile, 'utf8'));
  } catch {
    return {};
  }
}

// ------------------------------------------------------------------ Azure
const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const PROSODY = { normal: '-5%', slow: '-25%' };

function ssml(sentence, mode, voice) {
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="fr-FR"><voice name="${voice}"><prosody rate="${PROSODY[mode]}">${escapeXml(sentence)}</prosody></voice></speak>`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const PAUSE_MS = Number(process.env.AUDIO_PAUSE_MS || 3200); // offre gratuite : environ 20 requêtes par minute

// Coupure réseau (ECONNRESET, délai dépassé…) : on attend puis on réessaie, au lieu de s'arrêter.
const NETWORK_RETRIES = 8;
const REQUEST_TIMEOUT_MS = 30_000;

// onAttempt(chars) : appelé à chaque envoi, même s'il échoue ensuite, pour que le compteur mensuel
// reste prudent (une requête coupée a peut-être été comptée par Azure).
async function synthesize(sentence, mode, secrets, onAttempt = () => {}) {
  let networkFailures = 0;
  for (let attempt = 1; attempt <= 6 + NETWORK_RETRIES; attempt += 1) {
    let response;
    let audio;
    try {
      onAttempt(sentence.length);
      response = await fetch(`https://${secrets.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': secrets.key,
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
          'User-Agent': 'french-academy-audio'
        },
        body: ssml(sentence, mode, secrets.voice),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
      });
      if (response.ok) audio = Buffer.from(await response.arrayBuffer());
    } catch (error) {
      networkFailures += 1;
      if (networkFailures > NETWORK_RETRIES) {
        throw new Error(`Réseau instable (${error.cause?.code ?? error.name}) : relancez la même commande plus tard, elle reprendra où elle s'est arrêtée.`);
      }
      const wait = Math.min(15 * networkFailures, 120);
      console.log(`  Coupure réseau (${error.cause?.code ?? error.name}) : nouvel essai dans ${wait} s (${networkFailures}/${NETWORK_RETRIES})…`);
      await sleep(wait * 1000);
      continue;
    }
    if (audio) return audio;
    if (response.status === 429) {
      const wait = Number(response.headers.get('retry-after')) || 60;
      console.log(`  Limite de débit atteinte : pause de ${wait} s…`);
      await sleep(wait * 1000);
      continue;
    }
    if (response.status === 401) throw new Error('Clé refusée (401) : vérifiez AZURE_SPEECH_KEY et AZURE_SPEECH_REGION.');
    if (response.status === 403) throw new Error('Accès refusé (403) : quota gratuit du mois épuisé ou ressource désactivée.');
    if (response.status >= 500) {
      await sleep(5000 * attempt);
      continue;
    }
    throw new Error(`Azure a répondu ${response.status}.`);
  }
  throw new Error('Trop d’échecs successifs : réessayez plus tard.');
}

// Manifeste reconstruit à partir des fichiers réellement présents.
function writeManifest(voice) {
  const manifest = { version: 1, voice, modes: {} };
  for (const mode of AUDIO_MODES) {
    const dir = join(outDir, mode);
    manifest.modes[mode] = existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith('.mp3')).map((name) => name.slice(0, -4)).sort() : [];
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest));
  return manifest;
}

// ------------------------------------------------------------------ programme
const { sentences, skipped } = await collectSentences();
for (const line of skipped) console.log(`Ignoré : ${line}`);

// Phrase par phrase, les deux vitesses ensemble : une phrase générée est tout de suite disponible
// en lent et en normal.
const todo = [];
for (const [key, sentence] of sentences) {
  for (const mode of modes) {
    // Fichier absent ou vide (génération interrompue) : à (re)générer.
    const file = join(outDir, mode, `${key}.mp3`);
    if (!existsSync(file) || statSync(file).size === 0) todo.push({ mode, key, sentence });
  }
}
const todoChars = todo.reduce((sum, item) => sum + item.sentence.length, 0);
console.log(`Niveau ${level}${only ? ` (fichiers « ${only} »)` : ''} : ${sentences.size} phrases uniques ; à générer : ${todo.length} fichiers, ${todoChars.toLocaleString('fr-FR')} caractères (${modes.join(' + ')}).`);
console.log(`Durée de génération estimée : environ ${Math.ceil((todo.length * PAUSE_MS) / 60000)} minutes.`);

if (dryRun) {
  console.log('Simulation (--dry-run) : aucun appel à Azure.');
  process.exit(0);
}

const secrets = readSecrets();
const usage = readUsage();
let used = usage[month] ?? 0;
const maxChars = Math.min(Number(option('max-chars', Infinity)), monthlyLimit - used);
console.log(`Ce mois-ci : ${used.toLocaleString('fr-FR')} caractères déjà envoyés ; limite du script : ${monthlyLimit.toLocaleString('fr-FR')}.`);
if (maxChars <= 0) {
  console.log('Limite mensuelle atteinte : reprenez le mois prochain.');
  process.exit(0);
}

let done = 0;
let sentChars = 0;
// Ctrl+C : le manifeste est écrit avant de quitter, pour que les fichiers déjà créés servent.
process.on('SIGINT', () => {
  writeManifest(secrets.voice);
  console.log(`\nArrêté : ${done} fichiers créés. Relancez la même commande pour continuer.`);
  process.exit(130);
});
let failure = null;
try {
  for (const item of todo) {
    if (sentChars + item.sentence.length > maxChars) {
      console.log('Limite de caractères atteinte pour cette fois : relancez la commande le mois prochain pour continuer.');
      break;
    }
    const audio = await synthesize(item.sentence, item.mode, secrets, (chars) => {
      sentChars += chars;
      used += chars;
      usage[month] = used;
      writeFileSync(usageFile, JSON.stringify(usage, null, 2));
    });
    mkdirSync(join(outDir, item.mode), { recursive: true });
    writeFileSync(join(outDir, item.mode, `${item.key}.mp3`), audio);
    done += 1;
    if (done % 25 === 0) {
      writeManifest(secrets.voice); // l'application voit déjà ces fichiers, même si l'on arrête ensuite
      console.log(`  ${done} / ${todo.length} fichiers…`);
    }
    await sleep(PAUSE_MS);
  }
} catch (error) {
  failure = error;
} finally {
  const manifest = writeManifest(secrets.voice);
  console.log(`${failure ? 'Arrêté' : 'Terminé'} : ${done} fichiers créés (${sentChars.toLocaleString('fr-FR')} caractères envoyés). Manifeste : ${manifest.modes.normal.length} phrases normales, ${manifest.modes.slow.length} lentes.`);
}
if (failure) {
  console.error(`Erreur : ${failure.message}`);
  console.error('Les fichiers déjà créés sont gardés. Relancez la même commande pour continuer.');
  process.exit(1);
}
