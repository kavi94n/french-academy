import supabase from '../supabase';
import { playClip, speakFrench, speakTamil } from './speech';

// Claire's voice. With VITE_CLAIRE_VOICE=azure, the claire-voice function (Azure, key kept on the
// server) returns one MP3 per part of her turn, with the same voice for every learner. Without it, or
// if the server voice fails, the browser's voices read the text (as before).
export const claireVoiceEnabled = import.meta.env.VITE_CLAIRE_VOICE === 'azure';

// Reading speed of the browser fallback (whole sentences, see Tutor).
const BROWSER_MODE = 'normal';

let turn = 0;

// MP3 of Claire's reply as an object URL, or null (voice disabled, network, quota...).
export async function fetchClaireAudio({ fr, ta = '' }) {
  try {
    const { data, error } = await supabase.functions.invoke('claire-voice', { body: { fr, ta } });
    if (error || !(data instanceof Blob) || data.size === 0) return null;
    return URL.createObjectURL(new Blob([data], { type: 'audio/mpeg' }));
  } catch {
    return null;
  }
}

// Claire's turn, in the order the learner hears it: her French reaction (and kind correction), the Tamil
// explanation, then her question, always in French and always last.
function partsOf({ fr, ta = '', q = '' }) {
  return [
    fr && { lang: 'fr', text: fr },
    ta && { lang: 'ta', text: ta },
    q && { lang: 'fr', text: q }
  ].filter(Boolean);
}

// Browser voice for one part. Returns false when the device cannot say it.
function sayPartWithBrowser(part, onEnd) {
  return part.lang === 'ta' ? speakTamil(part.text, { onEnd }) : speakFrench(part.text, { mode: BROWSER_MODE, onEnd });
}

// Browser voices for the parts from `index` on; a part the device cannot say is skipped.
function sayWithBrowser(parts, onEnd, index = 0, isCurrent = () => true) {
  if (!isCurrent()) return false;
  if (index >= parts.length) {
    onEnd?.();
    return true;
  }
  const next = () => sayWithBrowser(parts, onEnd, index + 1, isCurrent);
  if (sayPartWithBrowser(parts[index], next)) return true;
  return index + 1 < parts.length ? next() : false;
}

// Claire says her turn. Returns true when something will be heard (onEnd is then called at the end),
// false when nothing can be heard (the caller goes on at once).
// `more` (optional, streaming): a promise of the rest of her turn ({ fr, ta, q }, or null), given while
// she is already saying `fr`. Its audio is requested as soon as it arrives, and said right after.
// Server voice: every part is requested at once (short requests, same number of characters): Claire
// starts as soon as the first part is ready, and the next ones are usually ready when she reaches them.
// A part the server cannot give is said by the browser's voice.
export function sayClaire({ fr, ta = '', q = '', more = null, onEnd }) {
  const parts = partsOf({ fr, ta, q });
  if (!parts.length && !more) return false;
  const id = ++turn;
  const stale = () => id !== turn;
  const restParts = more ? Promise.resolve(more).then((extra) => partsOf(extra ?? {}), () => []) : null;

  if (!claireVoiceEnabled) {
    // stopClaire() also ends a reading by the browser's voices before its next part.
    if (!restParts) return sayWithBrowser(parts, onEnd, 0, () => !stale());
    const sayRest = async () => {
      const extra = await restParts;
      if (stale()) return;
      if (!sayWithBrowser(extra, onEnd, 0, () => !stale())) onEnd?.();
    };
    if (!sayWithBrowser(parts, sayRest, 0, () => !stale())) sayRest();
    return true;
  }

  const fetchPart = (part) => fetchClaireAudio(part.lang === 'ta' ? { fr: '', ta: part.text } : { fr: part.text });
  const audios = parts.map(fetchPart);
  // The rest of the turn: its audio is requested as soon as its text is known.
  const restReady = restParts?.then((extra) => (stale() ? [] : extra.map((part) => ({ part, audio: fetchPart(part) }))));
  let merged = !restReady;
  let restAdded = !restReady;
  const dropFrom = (index) => {
    audios.slice(index).forEach((audio) => audio.then((url) => url && URL.revokeObjectURL(url)));
    if (!merged) {
      merged = true;
      restReady.then((items) => items.forEach(({ audio }) => audio.then((url) => url && URL.revokeObjectURL(url))));
    }
  };
  // Adds the rest of the turn once it is known; false when there is nothing more to say.
  const mergeRest = async () => {
    if (merged) return false;
    merged = true;
    const items = await restReady;
    restAdded = true;
    items.forEach(({ part, audio }) => {
      parts.push(part);
      audios.push(audio);
    });
    return items.length > 0;
  };

  (async () => {
    for (let index = 0; index < parts.length || (await mergeRest()); index += 1) {
      const url = await audios[index];
      if (stale()) {
        if (url) URL.revokeObjectURL(url);
        dropFrom(index + 1);
        return;
      }
      let result = 'error';
      if (url) {
        result = await playClip(url);
        URL.revokeObjectURL(url);
      }
      if (result === 'stopped' || stale()) {
        dropFrom(index + 1);
        return;
      }
      if (result === 'error') {
        // This part by the browser's voice, then the rest by the browser too.
        const needRest = !restAdded;
        dropFrom(index + 1);
        const rest = parts.slice(index);
        const sayRest = async () => {
          const extra = needRest ? await restParts : [];
          if (stale()) return;
          if (!sayWithBrowser(extra, onEnd, 0, () => !stale())) onEnd?.();
        };
        if (!sayWithBrowser(rest, sayRest, 0, () => !stale())) sayRest();
        return;
      }
    }
    if (!stale()) onEnd?.();
  })();
  return true;
}

// Cancels a reply still being prepared (the conversation was stopped).
export function stopClaire() {
  turn += 1;
}
