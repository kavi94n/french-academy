// Logique pure de la voix de Claire (Azure, voix « serveur ») : validation de la demande et SSML.
// Sans réseau ni Deno : testée par scripts/test-functions.mjs (Node), utilisée par claire-voice.

// Une réponse de Claire est courte (1 ou 2 phrases + une question, et une note tamoule) :
// ces bornes empêchent d'utiliser la fonction comme synthèse vocale gratuite pour de longs textes.
export const MAX_FR_CHARS = 600;
// Plus long : l’explication tamoule de la correction principale est plus complète (règle + exemple).
export const MAX_TA_CHARS = 900;
export const DEFAULT_FR_VOICE = "fr-FR-DeniseNeural";
export const DEFAULT_TA_VOICE = "ta-IN-PallaviNeural";
// Vitesse du français : légèrement ralentie pour des apprenants, sans déformer la voix.
export const FR_RATE = "-8%";

export function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Nettoie un texte : espaces normalisés, emojis et balises retirés.
function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// { fr, ta } valides, ou null (aucun texte, ou trop long). La page demande d'abord la phrase française
// seule, puis la note tamoule seule (en parallèle) : Claire commence ainsi à parler plus tôt.
export function validateVoiceRequest(body: unknown): { fr: string; ta: string } | null {
  if (!body || typeof body !== "object") return null;
  const fr = clean((body as { fr?: unknown }).fr);
  const ta = clean((body as { ta?: unknown }).ta);
  if ((!fr && !ta) || fr.length > MAX_FR_CHARS || ta.length > MAX_TA_CHARS) return null;
  return { fr, ta };
}

// Découpe un texte selon l'écriture : les passages en écriture tamoule sont lus par la voix tamoule,
// les mots français (« j'ai acheté », passé composé…) par la voix française. Une voix tamoule qui lit
// du français déforme les mots et sonne faux. Espaces et ponctuation restent avec le passage en cours.
export function scriptSegments(text: string): { lang: "fr" | "ta"; text: string }[] {
  const segments: { lang: "fr" | "ta"; text: string }[] = [];
  let pending = "";
  for (const char of text) {
    const lang = /[\u0B80-\u0BFF]/.test(char) ? "ta" : /[A-Za-zÀ-ÖØ-öø-ÿŒœ]/.test(char) ? "fr" : null;
    const last = segments[segments.length - 1];
    if (lang === null) {
      if (last) last.text += char;
      else pending += char;
    } else if (last && last.lang === lang) {
      last.text += char;
    } else {
      segments.push({ lang, text: pending + char });
      pending = "";
    }
  }
  return segments.map((s) => ({ ...s, text: s.text.trim() })).filter((s) => s.text);
}

// Voix multilingue proposée pour « une seule voix » (français et tamoul avec le même timbre).
export const MULTILINGUAL_VOICE = "fr-FR-VivienneMultilingualNeural";

// Un seul fichier audio : la phrase française (voix française), puis l'explication tamoule (voix tamoule,
// avec les mots français qu'elle cite lus par la voix française).
// Même voix pour les deux (frVoice === taVoice, voix « Multilingual » d'Azure) : un seul <voice>, et chaque
// passage indique sa langue (<lang xml:lang>) pour que la prononciation soit celle du français ou du tamoul.
export function buildClaireSsml(
  { fr, ta }: { fr: string; ta: string },
  { frVoice = DEFAULT_FR_VOICE, taVoice = DEFAULT_TA_VOICE }: { frVoice?: string; taVoice?: string } = {},
): string {
  const head = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="fr-FR">`;
  if (frVoice === taVoice) {
    const french = (text: string, pause = "") =>
      `${pause}<lang xml:lang="fr-FR"><prosody rate="${FR_RATE}">${escapeXml(text)}</prosody></lang>`;
    const parts = [fr ? french(fr) : ""];
    scriptSegments(ta).forEach((segment, index) => {
      const pause = index === 0 && fr ? `<break time="400ms"/>` : "";
      parts.push(segment.lang === "ta" ? `${pause}<lang xml:lang="ta-IN">${escapeXml(segment.text)}</lang>` : french(segment.text, pause));
    });
    return `${head}<voice name="${escapeXml(frVoice)}">${parts.join("")}</voice></speak>`;
  }
  const frenchVoice = (text: string, pause = "") =>
    `<voice name="${escapeXml(frVoice)}">${pause}<prosody rate="${FR_RATE}">${escapeXml(text)}</prosody></voice>`;
  const french = fr ? frenchVoice(fr) : "";
  // Explication tamoule : UNE seule voix (la voix tamoule) du début à la fin, y compris les mots français
  // qu'elle cite (« Je viens du Sri Lanka »), pour ne pas changer de voix au milieu d'une phrase.
  // La bonne prononciation française s'entend dans la phrase française de Claire.
  if (/[\u0B80-\u0BFF]/.test(ta)) {
    const pause = fr ? `<break time="400ms"/>` : "";
    return `${head}${french}<voice name="${escapeXml(taVoice)}">${pause}${escapeXml(ta)}</voice></speak>`;
  }
  const tamil = scriptSegments(ta)
    .map((segment, index) => {
      const pause = index === 0 && fr ? `<break time="400ms"/>` : "";
      return segment.lang === "ta"
        ? `<voice name="${escapeXml(taVoice)}">${pause}${escapeXml(segment.text)}</voice>`
        : frenchVoice(segment.text, pause);
    })
    .join("");
  return `${head}${french}${tamil}</speak>`;
}
