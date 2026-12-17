// Fabrique les vidéos d'essai A1 à partir de scripts/video/scenarios.mjs.
// Usage :
//   npm run video:make -- --dry-run            images seulement + nombre de caractères (aucun appel Azure)
//   npm run video:make -- --id a1-08           une vidéo
//   npm run video:make                         les 3 vidéos
//   npm run video:make -- --voix moi           avec VOTRE voix : un enregistrement par scène dans
//                                              video-voice/<id>/01.m4a, 02.m4a… (m4a, mp3, wav, ogg, aac, opus)
//                                              → aucun appel Azure, aucun caractère compté.
// La feuille « ce qu'il faut lire » est écrite dans video-build/<id>/a-lire.txt.
// Résultat : video-build/<id>/<id>.mp4 (+ <id>.srt pour Facebook), ignoré par Git.
//
// Outils : Playwright (déjà installé pour les tests) dessine les images ; ffmpeg et ffprobe
// (winget install ffmpeg) montent la vidéo ; Azure (offre gratuite F0) lit les textes.
// Secrets : env/.env.azure.local, jamais affiché. Le compteur mensuel est le même que pour
// l'audio des leçons (scripts/.audio-usage.json, limite 450 000 caractères).
// Une partie déjà enregistrée n'est jamais renvoyée à Azure (cache par contenu) : corriger une
// phrase ne refait que cette partie.
import '../../config/env-local-guard.js';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VIDEOS } from './scenarios.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const buildDir = join(root, 'video-build');
const cacheDir = join(buildDir, 'cache');
const usageFile = join(root, 'scripts', '.audio-usage.json');
const secretFile = join(root, 'env', '.env.azure.local');

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] && !args[index + 1].startsWith('--') ? args[index + 1] : fallback;
};
const dryRun = args.includes('--dry-run');
const ownVoice = option('voix', '') === 'moi';
const voiceDir = join(root, 'video-voice');
const AUDIO_EXTENSIONS = ['m4a', 'mp3', 'wav', 'ogg', 'aac', 'opus', 'webm', 'amr', '3gp'];
const onlyId = option('id', '');
const videos = onlyId ? VIDEOS.filter((video) => video.id === onlyId) : VIDEOS;
if (!videos.length) throw new Error(`--id inconnu. Choix : ${VIDEOS.map((video) => video.id).join(', ')}`);

// ------------------------------------------------------------------ vérification des scénarios
for (const video of VIDEOS) {
  for (const [i, part] of video.parts.entries()) {
    const where = `${video.id}, partie ${i + 1}`;
    if (!/[஀-௿]/.test(part.ta ?? '')) throw new Error(`${where} : voix tamoule manquante.`);
    if (part.pause !== undefined && !(part.pause > 0 && part.pause <= 5)) throw new Error(`${where} : pause entre 0 et 5 s.`);
    if (!part.visual?.lines?.length) throw new Error(`${where} : image vide.`);
  }
}

// ------------------------------------------------------------------ voix (SSML)
const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function readSecrets() {
  if (!existsSync(secretFile)) throw new Error('Fichier env/.env.azure.local introuvable.');
  const values = {};
  for (const line of readFileSync(secretFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (match) values[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
  if (!values.AZURE_SPEECH_KEY || !values.AZURE_SPEECH_REGION) throw new Error('AZURE_SPEECH_KEY ou AZURE_SPEECH_REGION manquant.');
  return {
    key: values.AZURE_SPEECH_KEY,
    region: values.AZURE_SPEECH_REGION,
    frVoice: values.AZURE_SPEECH_VOICE || 'fr-FR-DeniseNeural',
    taVoice: values.AZURE_TAMIL_VOICE || 'ta-IN-PallaviNeural'
  };
}

// ------------------------------------------------------------------ découpage tamoul / français
// Dans une phrase tamoule, les mots en alphabet latin sont du français : ils sont lus par la voix
// française (et non par la voix tamoule, qui les prononcerait « à l'anglaise »). La ponctuation
// (; : — « » parenthèses) devient une simple pause : elle n'est jamais prononcée.
const TAMIL = /[\u0B80-\u0BFF]/;
const LATIN = /[A-Za-zÀ-ÿŒœ]/;
const script = (text) => (TAMIL.test(text) ? 'ta' : LATIN.test(text) ? 'fr' : null);

function splitLanguages(text) {
  const pieces = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    // « -er-இல் », « nous-உடன் » : la partie latine et le suffixe tamoul sont séparés,
    // le trait d'union de liaison disparaît.
    const parts = word.split(/(?<=[A-Za-zÀ-ÿ’'])-(?=[\u0B80-\u0BFF])|(?<=[A-Za-zÀ-ÿ’'])(?=[\u0B80-\u0BFF])/);
    for (const part of parts) pieces.push({ lang: script(part), text: part });
  }
  const groups = [];
  for (const piece of pieces) {
    const last = groups.at(-1);
    if (!piece.lang || (last && last.lang === piece.lang)) {
      if (last) last.text += ` ${piece.text}`;
      else groups.push({ lang: 'ta', text: piece.text });
    } else {
      groups.push({ ...piece });
    }
  }
  return groups;
}

const PAUSE_PUNCTUATION = /[;:—–"“”«»()]/g;

function tamilSpeech(text) {
  return escapeXml(text.replace(PAUSE_PUNCTUATION, ', ').replace(/\s*,(\s*,)+/g, ',').replace(/\s+/g, ' ').replace(/^[,\s]+|[,\s]+$/g, ''));
}

// Terminaisons (« -es », « -ons ») épelées lettre par lettre ; « parl- » lu « parl » ;
// « il / elle » lu « il, elle » ; « → » devient une pause.
function frenchSpeech(text) {
  return text.replace(PAUSE_PUNCTUATION, ', ').split(/\s+/).filter(Boolean).map((token) => {
    if (token === '→') return '<break time="300ms"/>';
    if (token === '/') return ',';
    const ending = token.match(/^-([a-zéè]+)([,.;!?]*)$/i);
    if (ending) return `<say-as interpret-as="characters">${escapeXml(ending[1])}</say-as>${escapeXml(ending[2])}`;
    return escapeXml(token.replace(/-$/, '').replace(/-([,.;]+)$/, '$1'));
  }).join(' ').replace(/(\s*,)+/g, ',').replace(/^[,\s]+/, '');
}

// Voix tamoule (mots français lus par la voix française), éventuelle pause, puis phrase
// française lente (-25 %), dans une seule requête.
function ssmlFor(part, voices) {
  const voice = (name, content) => `<voice name="${name}">${content}</voice>`;
  let body = splitLanguages(part.ta).map((group) => (group.lang === 'fr'
    ? voice(voices.frVoice, `<prosody rate="-15%">${frenchSpeech(group.text)}</prosody>`)
    : voice(voices.taVoice, `<prosody rate="-10%">${tamilSpeech(group.text)}</prosody>`))).join('');
  if (part.pause) body += voice(voices.taVoice, `<break time="${Math.round(part.pause * 1000)}ms"/>`);
  if (part.fr) body += voice(voices.frVoice, `<break time="400ms"/><prosody rate="-25%">${escapeXml(part.fr)}</prosody>`);
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="ta-IN">${body}</speak>`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function synthesize(ssml, secrets) {
  for (let attempt = 1; attempt <= 10; attempt += 1) {
    let response;
    try {
      response = await fetch(`https://${secrets.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': secrets.key,
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': 'audio-48khz-96kbitrate-mono-mp3',
          'User-Agent': 'french-academy-video'
        },
        body: ssml,
        signal: AbortSignal.timeout(60_000)
      });
    } catch (error) {
      const wait = Math.min(15 * attempt, 120);
      console.log(`  Coupure réseau (${error.cause?.code ?? error.name}) : nouvel essai dans ${wait} s…`);
      await sleep(wait * 1000);
      continue;
    }
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if (response.status === 429) {
      await sleep((Number(response.headers.get('retry-after')) || 60) * 1000);
      continue;
    }
    if (response.status === 401) throw new Error('Clé refusée (401).');
    if (response.status === 403) throw new Error('Accès refusé (403) : quota gratuit épuisé ?');
    if (response.status === 400) throw new Error('Azure a refusé le texte (400) : nom de voix (AZURE_TAMIL_VOICE) à vérifier.');
    await sleep(5000 * attempt);
  }
  throw new Error('Trop d’échecs successifs : relancez plus tard, le travail déjà fait est gardé.');
}

// ------------------------------------------------------------------ images (Playwright)
// « texte fr:suite » : ce qui suit fr: est en français (bleu) ; ok: en vert ; no: barré en rouge.
function renderLine(line) {
  const match = line.match(/(^|\s)(fr|ok|no):/);
  if (!match) return escapeXml(line);
  const cut = match.index + match[1].length;
  const plain = line.slice(0, cut);
  const tagged = line.slice(cut + match[2].length + 1);
  return `${escapeXml(plain)}<span class="${match[2]}" lang="fr">${escapeXml(tagged)}</span>`;
}

function slideHtml(video, part, index) {
  const lines = part.visual.lines.map((line) => `<p class="line">${renderLine(line)}</p>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1920px; height: 1080px; font-family: 'Nirmala UI', 'Noto Sans Tamil', 'Segoe UI', sans-serif; background: #ffffff; color: #102a56; display: flex; flex-direction: column; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 28px 64px; background: #1d4ed8; color: #fff; font-size: 34px; font-weight: 700; }
  header small { font-size: 28px; font-weight: 600; opacity: .95; }
  main { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; padding: 24px 80px; text-align: center; }
  .scene { font-size: 34px; color: #1d4ed8; font-weight: 700; letter-spacing: .5px; }
  .emoji { font-family: 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif; font-size: 140px; line-height: 1.1; }
  .line { font-size: 62px; font-weight: 700; line-height: 1.25; }
  .fr { color: #1d4ed8; }
  .ok { color: #15803d; }
  .ok::before { content: '✓ '; }
  .no { color: #b91c1c; text-decoration: line-through; text-decoration-thickness: 6px; }
  .no::before { content: '✗ '; }
  footer { padding: 24px 64px 34px; background: #eff6ff; border-top: 4px solid #bfdbfe; }
  .sub-ta { font-size: 34px; line-height: 1.45; }
  .sub-fr { margin-top: 8px; font-size: 36px; font-weight: 700; color: #1d4ed8; }
  .count { position: absolute; right: 64px; top: 116px; font-size: 26px; color: #64748b; }
  </style></head><body>
  <header><span>பிரெஞ்சு அகாடமி · French Academy</span><small>${escapeXml(video.lesson)} · ${escapeXml(video.title.ta)}</small></header>
  <div class="count">${index + 1} / ${video.parts.length}</div>
  <main><p class="scene">${escapeXml(part.scene)}</p><p class="emoji">${escapeXml(part.visual.emoji)}</p>${lines}</main>
  <footer><p class="sub-ta">${escapeXml(part.ta)}</p>${part.fr ? `<p class="sub-fr" lang="fr">${escapeXml(part.fr)}</p>` : ''}</footer>
  </body></html>`;
}

async function launchBrowser() {
  const { chromium } = await import('@playwright/test');
  try {
    return await chromium.launch();
  } catch {
    return chromium.launch({ channel: 'msedge' }); // Edge est installé sur Windows
  }
}

// ------------------------------------------------------------------ ffmpeg
function tool(name, toolArgs) {
  return execFileSync(name, toolArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

function checkFfmpeg() {
  try {
    tool('ffmpeg', ['-version']);
    tool('ffprobe', ['-version']);
  } catch {
    throw new Error('ffmpeg introuvable : lancez « winget install ffmpeg », puis ouvrez un NOUVEAU terminal.');
  }
}

const duration = (file) => Number(tool('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file]).trim());

const srtTime = (seconds) => {
  const ms = Math.round(seconds * 1000);
  const pad = (n, size = 2) => String(n).padStart(size, '0');
  return `${pad(Math.floor(ms / 3_600_000))}:${pad(Math.floor(ms / 60_000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
};

// ------------------------------------------------------------------ programme
const TAIL_SECONDS = 0.8; // petit silence à la fin de chaque partie
const placeholderVoices = { taVoice: 'ta-IN-PallaviNeural', frVoice: 'fr-FR-DeniseNeural' };
const secrets = dryRun || ownVoice ? null : readSecrets();
const voices = secrets ?? placeholderVoices;

const jobs = videos.flatMap((video) => video.parts.map((part, index) => {
  const ssml = ssmlFor(part, voices);
  return { video, part, index, ssml, hash: createHash('sha256').update(ssml).digest('hex').slice(0, 16) };
}));
const recordingOf = (job) => AUDIO_EXTENSIONS.map((ext) => join(voiceDir, job.video.id, `${String(job.index + 1).padStart(2, '0')}.${ext}`)).find(existsSync);
const todo = ownVoice ? [] : jobs.filter((job) => !existsSync(join(cacheDir, `${job.hash}.mp3`)));
const todoChars = todo.reduce((sum, job) => sum + job.ssml.length, 0);
console.log(`${videos.length} vidéo(s), ${jobs.length} parties ; à enregistrer : ${todo.length} parties, ${todoChars.toLocaleString('fr-FR')} caractères (SSML compris, estimation prudente).`);

mkdirSync(cacheDir, { recursive: true });
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const job of jobs) {
    const dir = join(buildDir, job.video.id);
    mkdirSync(dir, { recursive: true });
    await page.setContent(slideHtml(job.video, job.part, job.index), { waitUntil: 'load' });
    await page.screenshot({ path: join(dir, `part-${String(job.index + 1).padStart(2, '0')}.png`) });
  }
} finally {
  await browser.close();
}
console.log(`Images créées dans video-build/<id>/part-XX.png.`);

// Feuille de lecture : ce qu'il faut dire dans chaque enregistrement.
for (const video of videos) {
  const sheet = video.parts.map((part, index) => {
    const n = String(index + 1).padStart(2, '0');
    const lines = [`${n} — ${part.scene}   (fichier : video-voice/${video.id}/${n}.m4a)`, `   TA : ${part.ta}`];
    if (part.fr) lines.push(`   FR : ${part.fr}`);
    if (part.pause) lines.push(`   (ne pas donner la réponse : le silence de ${part.pause} s est ajouté automatiquement)`);
    return lines.join('\n');
  });
  writeFileSync(join(buildDir, video.id, 'a-lire.txt'), `${video.lesson} — ${video.title.fr}\n\n${sheet.join('\n\n')}\n`);
  mkdirSync(join(voiceDir, video.id), { recursive: true });
}
console.log('Textes à lire : video-build/<id>/a-lire.txt ; dossiers pour vos enregistrements : video-voice/<id>/.');

if (ownVoice && !dryRun) {
  const missing = jobs.filter((job) => !recordingOf(job));
  if (missing.length) {
    console.log(`Enregistrements manquants (${missing.length}) :`);
    for (const job of missing) console.log(`  video-voice/${job.video.id}/${String(job.index + 1).padStart(2, '0')}.m4a  (${job.part.scene})`);
    console.log('Ajoutez-les puis relancez la même commande.');
    process.exit(1);
  }
}

if (dryRun) {
  console.log('Simulation (--dry-run) : aucun appel à Azure. Regardez les images avant de lancer la vraie fabrication.');
  process.exit(0);
}

checkFfmpeg();
const month = new Date().toISOString().slice(0, 7);
const monthlyLimit = Number(process.env.AUDIO_MONTHLY_LIMIT || 450000);
let usage = {};
try {
  usage = JSON.parse(readFileSync(usageFile, 'utf8'));
} catch {
  usage = {};
}
const used = usage[month] ?? 0;
console.log(`Ce mois-ci : ${used.toLocaleString('fr-FR')} caractères déjà envoyés ; limite du script : ${monthlyLimit.toLocaleString('fr-FR')}.`);
if (!ownVoice && used + todoChars > monthlyLimit) {
  console.log('Cette fabrication dépasserait la limite mensuelle : arrêt, rien n’est envoyé.');
  process.exit(1);
}

for (const job of todo) {
  usage[month] = (usage[month] ?? 0) + job.ssml.length; // compté avant l'envoi, par prudence
  writeFileSync(usageFile, JSON.stringify(usage, null, 2));
  console.log(`  Voix : ${job.video.id} partie ${job.index + 1}…`);
  writeFileSync(join(cacheDir, `${job.hash}.mp3`), await synthesize(job.ssml, secrets));
  await sleep(3200);
}

for (const video of videos) {
  const dir = join(buildDir, video.id);
  const list = [];
  const srt = [];
  let clock = 0;
  for (const job of jobs.filter((item) => item.video === video)) {
    const n = String(job.index + 1).padStart(2, '0');
    let audio = join(cacheDir, `${job.hash}.mp3`);
    let tail = TAIL_SECONDS;
    if (ownVoice) {
      // Votre enregistrement : blancs du début et de la fin retirés, bruit de fond atténué,
      // volume égalisé (même niveau pour toutes les scènes), puis la pause de l'exercice.
      audio = join(dir, `voice-${n}.wav`);
      tool('ffmpeg', ['-y', '-i', recordingOf(job), '-af', [
        'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15',
        'areverse', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.25', 'areverse',
        'highpass=f=80', 'afftdn=nf=-25', 'loudnorm=I=-16:TP=-1.5:LRA=11'
      ].join(','), '-ar', '48000', '-ac', '1', audio]);
      tail += job.part.pause ?? 0;
    }
    const segment = join(dir, `part-${n}.mp4`);
    const length = duration(audio) + tail;
    tool('ffmpeg', ['-y', '-loop', '1', '-framerate', '25', '-i', join(dir, `part-${n}.png`), '-i', audio,
      '-af', `apad=pad_dur=${tail}`, '-t', length.toFixed(3),
      '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-r', '25',
      '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-ac', '1', segment]);
    list.push(`file '${segment.replace(/\\/g, '/')}'`);
    srt.push(`${job.index + 1}\n${srtTime(clock)} --> ${srtTime(clock + length)}\n${job.part.ta}${job.part.fr ? `\n${job.part.fr}` : ''}\n`);
    clock += length;
  }
  writeFileSync(join(dir, 'list.txt'), `${list.join('\n')}\n`);
  writeFileSync(join(dir, `${video.id}.srt`), srt.join('\n'));
  const output = join(dir, `${video.id}.mp4`);
  tool('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', join(dir, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', output]);
  console.log(`✅ ${video.id} : video-build/${video.id}/${video.id}.mp4 (${Math.round(clock)} s) + ${video.id}.srt`);
}
