// Conversation vocale continue avec le professeur IA, comme entre deux personnes :
//   l'élève parle → le micro détecte la fin de son intervention → envoi → Claire réfléchit →
//   Claire parle → le micro se rouvre tout seul → l'élève parle à nouveau…
// Un seul geste : le bouton micro pour commencer (et pour quitter). Logique pure : la reconnaissance
// (`listen`), la voix (`speak`) et l'envoi (`onTranscript`) sont fournis par la page.
//
// États : 'idle' (arrêté), 'listening' (le micro écoute), 'thinking' (attente de la réponse),
// 'speaking' (Claire parle), 'your-turn' (iPhone seulement, voir `tapToTalk`).
//
// Écho : le micro n'est JAMAIS ouvert pendant que Claire parle. Il se rouvre `resumeDelayMs` après
// la fin de sa voix, pour que la fin du son ne soit pas prise pour la réponse de l'élève.
// Pas de réponse en double : une écoute ne livre qu'un seul texte, et rien n'est envoyé pendant que
// Claire réfléchit ou parle.
// Pas de micro ouvert pour rien : après `maxSilences` écoutes de suite sans aucune parole (environ
// 10 s chacune), la conversation se met en pause ; le bouton micro la reprend.
export const MAX_SILENCES = 2;

// Erreurs de reconnaissance qui arrêtent la conversation (micro refusé, absent, service indisponible).
const FATAL = new Set(['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'unsupported', 'language-not-supported']);
// Refus d'ouvrir le micro sans geste de l'élève (Safari sur iPhone).
const NEEDS_TAP = new Set(['not-allowed', 'service-not-allowed']);

// `tapToTalk` (iPhone / iPad) : Safari peut refuser d'ouvrir le micro sans un toucher. La boucle essaie
// quand même de le rouvrir toute seule ; si Safari refuse, elle attend dans 'your-turn' que la page
// appelle listenNow() depuis le bouton micro, et ne réessaie plus seule ensuite.
// `onInterrupt` : coupe la voix de Claire quand l'élève l'interrompt (interrupt()).
export function createVoiceLoop({ listen, speak, onTranscript, onState, onStop, onInterrupt, maxSilences = MAX_SILENCES, resumeDelayMs = 0, tapToTalk = false }) {
  let active = false;
  let speaking = false;
  // Each reply gets a number: the end of an interrupted reply must not reopen the microphone twice.
  let speakTurn = 0;
  // Each listening gets a number: a listening cancelled by repeat() or stop() delivers nothing.
  let listenTurn = 0;
  // What Claire said last (any value: the page's speak() decides how to say it), for repeat().
  let lastSaid = null;
  let stopListening = null;
  let silences = 0;
  let resumeTimer = null;
  // iPhone: Safari refused to open the microphone without a tap; from then on, each turn waits for it.
  let manualOnly = false;

  const setState = (state) => onState?.(state);

  function stop(reason = 'user') {
    if (!active) return;
    active = false;
    speaking = false;
    speakTurn += 1;
    listenTurn += 1;
    clearTimeout(resumeTimer);
    const pending = stopListening;
    stopListening = null;
    pending?.();
    setState('idle');
    onStop?.(reason);
  }

  // `byTap`: opened from the learner's tap (always allowed), or automatically (may be refused on iPhone).
  function startListening(byTap = false) {
    if (!active || stopListening) return;
    setState('listening');
    let heard = false;
    let failed = false;
    let refusedWithoutTap = false;
    const turn = ++listenTurn;
    const current = () => active && turn === listenTurn;
    stopListening = listen({
      onResult: (text) => {
        if (!current() || heard) return; // one text per listening: never two replies
        const said = String(text ?? '').trim();
        if (!said) return;
        heard = true;
        silences = 0;
        setState('thinking');
        onTranscript(said);
      },
      onError: (code) => {
        if (!current()) return;
        if (tapToTalk && !byTap && NEEDS_TAP.has(code)) {
          refusedWithoutTap = true;
          return;
        }
        if (FATAL.has(code)) {
          failed = true;
          stop(code);
        }
      },
      onEnd: () => {
        if (turn !== listenTurn) return; // cancelled
        stopListening = null;
        if (!active || heard || failed) return;
        if (refusedWithoutTap) {
          manualOnly = true;
          setState('your-turn');
          return;
        }
        if (manualOnly) {
          setState('your-turn');
          return;
        }
        silences += 1;
        if (silences >= maxSilences) stop('no-speech');
        else startListening();
      }
    });
  }

  // After Claire: the microphone reopens by itself (after a short pause, so that it does not hear the
  // end of her voice), or, on an iPhone that refused it, waits for the learner's tap.
  function afterSpeaking() {
    if (!active) return;
    if (manualOnly) {
      setState('your-turn');
      return;
    }
    clearTimeout(resumeTimer);
    if (resumeDelayMs > 0) resumeTimer = setTimeout(() => startListening(), resumeDelayMs);
    else startListening();
  }

  // Claire speaks; the microphone stays closed until she has finished.
  function say(text) {
    if (!active) return;
    lastSaid = text;
    const turn = ++speakTurn;
    speaking = true;
    setState('speaking');
    const done = () => {
      if (turn !== speakTurn) return; // reply interrupted or conversation stopped
      speaking = false;
      afterSpeaking();
    };
    const started = speak(text, done);
    if (!started) done();
  }

  return {
    // `greeting` : what Claire says first (new conversation). `last` : her last turn (resumed
    // conversation, for repeat()). The call must come from the learner's tap (microphone button).
    start(greeting, { last = null } = {}) {
      if (active) return;
      active = true;
      silences = 0;
      lastSaid = last;
      if (greeting) say(greeting);
      else startListening(true);
    },
    // The learner tapped the microphone button while the loop waits for it (iPhone).
    listenNow: () => {
      if (active && !speaking && !stopListening) startListening(true);
    },
    stop: () => stop('user'),
    // Claire's reply has arrived: she says it, then the microphone reopens.
    replied: (text) => say(text),
    // The learner has finished: send what was heard now, without waiting for the silence.
    finishTurn: () => stopListening?.(),
    // A reply that could not be obtained (daily limit…): the conversation stops, the page shows why.
    failed: (reason) => stop(reason ?? 'error'),
    // « 🔁 » : Claire says her last turn again (no new request to the AI), then the microphone reopens.
    repeat: () => {
      if (!active || speaking || lastSaid === null) return;
      listenTurn += 1; // what the microphone heard meanwhile is dropped
      const pending = stopListening;
      stopListening = null;
      pending?.();
      say(lastSaid);
    },
    // The learner cuts Claire off: her voice stops and the microphone opens at once.
    interrupt: () => {
      if (!active || !speaking) return;
      speakTurn += 1;
      speaking = false;
      onInterrupt?.();
      startListening(true);
    },
    isActive: () => active
  };
}
