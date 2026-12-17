// Audios RÉALISTES des examens blancs (compréhension de l'oral) : chaque document est lu par
// plusieurs voix Azure (une par personnage), puis ffmpeg ajoute l'ambiance du lieu :
//   gare      : carillon d'annonce (3 notes, mélodie générique) + écho de hall + bruit de foule
//   magasin   : carillon à 2 notes + léger bruit de fond
//   radio     : petit jingle au début et à la fin + son « radio » compressé
//   telephone : bip de répondeur + son filtré comme au téléphone
//   rue       : bruit de circulation lointain
//   salle     : pièce calme, très léger bruit
// Tous les sons sont FABRIQUÉS par ffmpeg (notes, bruits) : aucun extrait d'émission ou de jingle
// réel. Les textes sont des sujets ORIGINAUX, pas des sujets officiels du DELF.
//
//   npm run audio:exams -- --level A1 --dry-run   compte seulement (aucun appel, aucune clé)
//   npm run audio:exams -- --level A1             génère les audios manquants du niveau
//   options : --exam 2 (un seul examen), --remix (refait seulement l'ambiance, sans Azure)
//
// La clé Azure est lue dans env/.env.azure.local (jamais affichée). Le budget est partagé avec
// audio:generate (scripts/.audio-usage.json, limite AUDIO_MONTHLY_LIMIT, 450 000 par défaut).
// Voix brutes gardées dans exam-audio-build/ (ignoré par Git) ; audios finaux dans
// public/audio/exams/<niveau>-<examen>-<document>.mp3 + manifest.json.
import '../config/env-local-guard.js';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const buildDir = join(root, 'exam-audio-build');
const outDir = join(root, 'public', 'audio', 'exams');
const usageFile = join(root, 'scripts', '.audio-usage.json');
const secretFile = join(root, 'env', '.env.azure.local');

// ------------------------------------------------------------------ options
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] && !args[index + 1].startsWith('--') ? args[index + 1] : fallback;
};
const level = option('level', 'A1').toUpperCase();
const onlyExam = option('exam', null);
const dryRun = args.includes('--dry-run');
const remix = args.includes('--remix');
if (!['A1', 'A2', 'B1', 'B2'].includes(level)) throw new Error('--level : A1, A2, B1 ou B2');

// ------------------------------------------------------------------ voix et ambiances
// Décision du propriétaire (5/12/2026) : uniquement des voix de femme, sur tout le contenu A1–B2.
// Les clés « m » et « m2 » des données (personnages masculins) sont lues par d'autres voix de
// femme, pour que les interlocuteurs d'un dialogue restent faciles à distinguer.
export const VOICES = {
  f: 'fr-FR-DeniseNeural',
  m: 'fr-FR-BrigitteNeural',
  f2: 'fr-FR-VivienneMultilingualNeural',
  m2: 'fr-FR-CoralieNeural'
};
// Si une voix n'est pas disponible dans la région Azure : on retombe sur Denise.
const FALLBACK = { f2: 'f', m: 'f', m2: 'f' };
// Version des voix : les documents qui utilisaient une voix d'homme (clés m, m2) sont refaits.
const VOICE_SET = 'femmes';
const RATE = { A1: '-12%', A2: '-6%', B1: '0%', B2: '0%' };
const LINE_PAUSE = '700ms';

export const SOUNDS = {
  gare: { intro: [[523, 0.3], [659, 0.3], [784, 0.55]], echo: true, noise: { color: 'brown', amplitude: 0.03, lowpass: 900 } },
  magasin: { intro: [[880, 0.3], [698, 0.55]], noise: { color: 'pink', amplitude: 0.01, lowpass: 3000 } },
  radio: { intro: [[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.4]], outro: [[1047, 0.12], [784, 0.12], [523, 0.4]], compress: true },
  telephone: { intro: [[1000, 0.45]], phone: true, noise: { color: 'white', amplitude: 0.003, lowpass: 3400 } },
  rue: { noise: { color: 'brown', amplitude: 0.045, lowpass: 700 } },
  salle: { noise: { color: 'pink', amplitude: 0.006, lowpass: 2500 } }
};

// Voix d'une réplique : champ `voices` de l'exercice, sinon alternance femme / homme par personnage.
export function voiceKeyFor(exercise, line) {
  if (exercise.voices?.[line.who]) return exercise.voices[line.who];
  const speakers = [...new Set(exercise.lines.map((item) => item.who))];
  return ['f', 'm', 'f2', 'm2'][speakers.indexOf(line.who) % 4];
}

const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function examSsml(exercise, rate, useFallback = false) {
  const parts = exercise.lines.map((line) => {
    let key = voiceKeyFor(exercise, line);
    if (useFallback) key = FALLBACK[key] ?? key;
    return `<voice name="${VOICES[key]}"><prosody rate="${rate}">${escapeXml(line.fr)}</prosody><break time="${LINE_PAUSE}"/></voice>`;
  });
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="fr-FR">${parts.join('')}</speak>`;
}

// Graphe ffmpeg : [notes d'intro] + silence + voix (effets) + [notes de fin], mélangés au bruit.
export function filterGraph(sound) {
  const preset = SOUNDS[sound] ?? {};
  const format = 'aformat=sample_fmts=fltp:sample_rates=24000:channel_layouts=mono';
  const chains = [];
  const sequence = [];
  let n = 0;
  const tones = (notes) => {
    for (const [frequency, seconds] of notes) {
      const label = `t${n++}`;
      chains.push(`sine=frequency=${frequency}:duration=${seconds}:sample_rate=24000,volume=0.3,afade=t=out:st=${(seconds * 0.5).toFixed(2)}:d=${(seconds * 0.5).toFixed(2)},${format}[${label}]`);
      sequence.push(`[${label}]`);
    }
  };
  const gap = (seconds) => {
    const label = `g${n++}`;
    chains.push(`anullsrc=r=24000:cl=mono,atrim=duration=${seconds},${format}[${label}]`);
    sequence.push(`[${label}]`);
  };
  if (preset.intro) {
    tones(preset.intro);
    gap(0.6);
  }
  const effects = [];
  if (preset.phone) effects.push('highpass=f=300', 'lowpass=f=3400');
  if (preset.echo) effects.push('aecho=0.8:0.5:70:0.25');
  if (preset.compress) effects.push('acompressor=threshold=0.1:ratio=3:attack=5:release=100');
  chains.push(`[0:a]${[...effects, format].join(',')}[sp]`);
  sequence.push('[sp]');
  if (preset.outro) {
    gap(0.5);
    tones(preset.outro);
  }
  chains.push(`${sequence.join('')}concat=n=${sequence.length}:v=0:a=1[main]`);
  if (preset.noise) {
    const { color, amplitude, lowpass } = preset.noise;
    chains.push(`anoisesrc=color=${color}:amplitude=${amplitude}:sample_rate=24000,lowpass=f=${lowpass},${format}[nz]`);
    chains.push('[main][nz]amix=inputs=2:duration=first:normalize=0[out]');
  } else {
    chains.push('[main]anull[out]');
  }
  return chains.join(';');
}

export const audioId = (levelName, examId, index) => `${levelName.toLowerCase()}-${examId}-${index + 1}`;

// ------------------------------------------------------------------ outils
function readSecrets() {
  if (!existsSync(secretFile)) throw new Error('Fichier env/.env.azure.local introuvable : créez-le avec AZURE_SPEECH_KEY et AZURE_SPEECH_REGION.');
  const values = {};
  for (const line of readFileSync(secretFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (match) values[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
  if (!values.AZURE_SPEECH_KEY || !values.AZURE_SPEECH_REGION) throw new Error('AZURE_SPEECH_KEY ou AZURE_SPEECH_REGION manquant dans env/.env.azure.local.');
  return { key: values.AZURE_SPEECH_KEY, region: values.AZURE_SPEECH_REGION };
}

function readUsage() {
  try {
    return JSON.parse(readFileSync(usageFile, 'utf8'));
  } catch {
    return {};
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function synthesize(exercise, secrets) {
  let useFallback = false;
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    let response;
    try {
      response = await fetch(`https://${secrets.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': secrets.key,
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
          'User-Agent': 'french-academy-exam-audio'
        },
        body: examSsml(exercise, RATE[level], useFallback),
        signal: AbortSignal.timeout(60_000)
      });
    } catch (error) {
      console.log(`  Coupure réseau (${error.cause?.code ?? error.name}) : nouvel essai dans 20 s…`);
      await sleep(20_000);
      continue;
    }
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if (response.status === 400 && !useFallback) {
      console.log('  Une voix n’est pas disponible : nouvel essai avec les voix Denise et Henri.');
      useFallback = true;
      continue;
    }
    if (response.status === 429) {
      await sleep((Number(response.headers.get('retry-after')) || 60) * 1000);
      continue;
    }
    if (response.status === 401) throw new Error('Clé refusée (401) : vérifiez env/.env.azure.local.');
    if (response.status === 403) throw new Error('Accès refusé (403) : quota gratuit du mois épuisé ou ressource désactivée.');
    if (response.status >= 500) {
      await sleep(5000 * attempt);
      continue;
    }
    throw new Error(`Azure a répondu ${response.status}.`);
  }
  throw new Error('Trop d’échecs successifs : réessayez plus tard.');
}

function ffmpeg(input, sound, output) {
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', input, '-filter_complex', filterGraph(sound), '-map', '[out]',
    '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '64k', output], { stdio: ['ignore', 'pipe', 'pipe'] });
}

function writeManifest() {
  mkdirSync(outDir, { recursive: true });
  const files = readdirSync(outDir).filter((name) => name.endsWith('.mp3')).map((name) => name.slice(0, -4)).sort();
  writeFileSync(join(outDir, 'manifest.json'), JSON.stringify({ version: 1, files }));
  return files;
}

// ------------------------------------------------------------------ programme
async function main() {
  const module = await import(pathToFileURL(join(root, 'src', 'data', 'exams', `${level.toLowerCase()}.js`)).href);
  const jobs = [];
  for (const exam of module.default) {
    if (onlyExam && String(exam.id) !== String(onlyExam)) continue;
    exam.co.exercises.forEach((exercise, index) => {
      const id = audioId(level, exam.id, index);
      const chars = exercise.lines.reduce((sum, line) => sum + line.fr.length, 0);
      const changed = exercise.lines.some((line) => ['m', 'm2'].includes(voiceKeyFor(exercise, line)));
      const raw = join(buildDir, changed ? `${id}.${VOICE_SET}.mp3` : `${id}.mp3`);
      jobs.push({ id, exercise, chars, raw, final: join(outDir, `${id}.mp3`) });
    });
  }
  const usable = (file) => existsSync(file) && statSync(file).size > 0; // fichier vide = génération interrompue
  // À refaire : fichier final absent, ou voix changée (nouvel enregistrement brut absent).
  const todo = jobs.filter((job) => remix || !usable(job.final) || !usable(job.raw));
  const azureTodo = todo.filter((job) => !usable(job.raw));
  const chars = azureTodo.reduce((sum, job) => sum + job.chars, 0);
  console.log(`Examens ${level}${onlyExam ? ` n° ${onlyExam}` : ''} : ${jobs.length} documents audio ; à préparer : ${todo.length} ; voix Azure à créer : ${azureTodo.length} (${chars.toLocaleString('fr-FR')} caractères, une seule vitesse).`);
  if (dryRun) {
    console.log('Simulation (--dry-run) : aucun appel à Azure, aucun fichier créé.');
    return;
  }
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
  } catch {
    throw new Error('ffmpeg introuvable : lancez « winget install ffmpeg », puis ouvrez un NOUVEAU terminal.');
  }
  mkdirSync(buildDir, { recursive: true });
  mkdirSync(outDir, { recursive: true });

  const month = new Date().toISOString().slice(0, 7);
  const limit = Number(process.env.AUDIO_MONTHLY_LIMIT || 450000);
  const usage = readUsage();
  let used = usage[month] ?? 0;
  let secrets = null;
  let done = 0;
  for (const job of todo) {
    if (!usable(job.raw)) {
      if (used + job.chars > limit) {
        console.log('Limite mensuelle de caractères atteinte : relancez la commande le mois prochain.');
        break;
      }
      secrets ??= readSecrets();
      used += job.chars; // compté avant l'envoi : le compteur reste prudent
      usage[month] = used;
      writeFileSync(usageFile, JSON.stringify(usage, null, 2));
      writeFileSync(job.raw, await synthesize(job.exercise, secrets));
      await sleep(3200);
    }
    ffmpeg(job.raw, job.exercise.sound, job.final);
    done += 1;
    console.log(`  ✅ ${job.id} (${job.exercise.sound ?? 'sans ambiance'}) : ${job.exercise.title.fr}`);
  }
  const files = writeManifest();
  console.log(`Terminé : ${done} audios préparés. Manifeste : ${files.length} audios d’examen. Ce mois-ci : ${used.toLocaleString('fr-FR')} caractères envoyés.`);
}

const isMain = process.argv[1] && resolve(fileURLToPath(import.meta.url)).toLowerCase() === resolve(process.argv[1]).toLowerCase();
if (isMain) {
  main().catch((error) => {
    console.error(`Erreur : ${error.message}`);
    process.exit(1);
  });
}
