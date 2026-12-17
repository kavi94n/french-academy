// Audios réalistes des examens blancs (npm run audio:exams) : un MP3 par document de compréhension
// de l'oral, listé dans /audio/exams/manifest.json. Sans manifeste (pas encore généré, hors ligne),
// la liste est vide et la voix du navigateur lit le texte comme avant.
let loading = null;

export const examAudioId = (level, examId, index) => `${String(level).toLowerCase()}-${examId}-${index + 1}`;
export const examAudioUrl = (id) => `/audio/exams/${id}.mp3`;

export function parseExamManifest(data) {
  return new Set(Array.isArray(data?.files) ? data.files.filter((name) => typeof name === 'string') : []);
}

export function loadExamAudio() {
  loading ??= (async () => {
    try {
      const response = await fetch('/audio/exams/manifest.json', { cache: 'no-cache' });
      return response.ok ? parseExamManifest(await response.json()) : new Set();
    } catch {
      return new Set();
    }
  })();
  return loading;
}

// Pour les tests : oublie le manifeste déjà chargé.
export function resetExamAudio() {
  loading = null;
}
