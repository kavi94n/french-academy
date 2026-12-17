// Supabase Edge Function : la voix de Claire (Azure Speech, voix « serveur » identique pour tous les élèves).
// Reçoit { fr, ta } (phrase française de Claire + note tamoule) et renvoie un MP3.
// Secrets (posés par le responsable, jamais dans le code ni dans le navigateur) :
//   supabase secrets set AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=...
// Optionnels : CLAIRE_FR_VOICE (défaut fr-FR-DeniseNeural), CLAIRE_TA_VOICE (défaut ta-IN-PallaviNeural).
// Sécurité : élève connecté (JWT), formule avec professeur IA, textes courts, origines CORS limitées.
// Aucun audio n'est enregistré : le fichier est renvoyé directement au navigateur.

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders as buildCors, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";
import { buildClaireSsml, DEFAULT_FR_VOICE, DEFAULT_TA_VOICE, validateVoiceRequest } from "../_shared/claire-voice.ts";

const ALLOWED_ORIGINS = parseAllowedOrigins(Deno.env.get("ALLOWED_ORIGINS"));
const AZURE_KEY = Deno.env.get("AZURE_SPEECH_KEY");
const AZURE_REGION = Deno.env.get("AZURE_SPEECH_REGION");
// CLAIRE_VOICE (facultatif) : UNE voix multilingue pour le français ET le tamoul, par exemple
// fr-FR-VivienneMultilingualNeural. Vide ou absent : deux voix (Denise pour le français, Pallavi pour le tamoul).
const ONE_VOICE = (Deno.env.get("CLAIRE_VOICE") ?? "").trim();
const FR_VOICE = ONE_VOICE || Deno.env.get("CLAIRE_FR_VOICE") || DEFAULT_FR_VOICE;
const TA_VOICE = ONE_VOICE || Deno.env.get("CLAIRE_TA_VOICE") || DEFAULT_TA_VOICE;

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const corsHeaders = buildCors(origin, ALLOWED_ORIGINS);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (!isAllowedOrigin(origin, ALLOWED_ORIGINS)) return json({ error: "origin_not_allowed" }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!AZURE_KEY || !AZURE_REGION || !/^[a-z0-9]+$/.test(AZURE_REGION)) return json({ error: "voice_disabled" }, 503);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "Not authenticated" }, 401);
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } },
  );
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return json({ error: "Not authenticated" }, 401);

  // Seuls les élèves dont la formule inclut le professeur IA ont droit à sa voix.
  const { data: rights, error: rightsError } = await supabase.rpc("my_entitlements");
  if (rightsError) return json({ error: "usage_check_failed" }, 500);
  const entitlements = Array.isArray(rights) ? rights[0] : rights;
  if (!entitlements || !(entitlements.tutor_daily_limit > 0)) return json({ error: "no_tutor" }, 403);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const request = validateVoiceRequest(body);
  if (!request) return json({ error: "invalid_text" }, 400);

  let azure: Response;
  try {
    azure = await fetch(`https://${AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": AZURE_KEY,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "french-academy-claire",
      },
      body: buildClaireSsml(request, { frVoice: FR_VOICE, taVoice: TA_VOICE }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    console.error("Azure injoignable :", (error as Error).name);
    return json({ error: "voice_unavailable" }, 502);
  }
  if (!azure.ok) {
    console.error(`Azure TTS ${azure.status}`);
    return json({ error: azure.status === 429 ? "busy" : "voice_unavailable" }, azure.status === 429 ? 503 : 502);
  }

  // Mesure (journal) : nombre de caractères synthétisés, pour suivre le coût réel.
  console.log(`claire-voice caracteres=${request.fr.length + request.ta.length}`);
  // MP3 envoyé en « application/octet-stream » : supabase.functions.invoke() le rend alors tel quel
  // (Blob) au navigateur, qui le relit en audio/mpeg.
  return new Response(azure.body, {
    headers: { ...corsHeaders, "Content-Type": "application/octet-stream", "Cache-Control": "no-store" },
  });
});
