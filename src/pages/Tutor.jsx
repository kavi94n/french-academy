import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import { LEVEL_CODES } from '../data/levels';
import { useAuth } from '../hooks/useAuth';
import { apiHistory, askTutor, openingFor, tutorEnabled } from '../lib/tutor';
import RepeatWords from '../components/skills/RepeatWords';
import { getSituation, SITUATIONS } from '../data/situations';
import { sayClaire, stopClaire } from '../lib/claire-voice';
import { canListen, canSpeak, FRENCH, listenConversation, needsTapToTalk, primeAudio, primeSpeech, speechErrorMessage, stopSpeaking, TAMIL } from '../lib/speech';
import { createVoiceLoop } from '../lib/voice-loop';

const ERROR_MESSAGES = {
  daily_limit: 'இன்றைய AI பயிற்சி வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் வாருங்கள்!',
  origin_not_allowed: 'AI ஆசிரியர் இந்தத் தளத்திலிருந்து அணுக முடியாது.',
  busy: 'AI ஆசிரியர் இப்போது பிஸியாக உள்ளார். சிறிது நேரம் கழித்து முயற்சிக்கவும்.',
  tutor_unavailable: 'AI ஆசிரியரைத் தொடர்புகொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
};

// Conversation vocale continue : UN SEUL bouton, le micro. Ce qu'il affiche à chaque étape, et ce
// qu'il fait quand on le touche (commencer ; sur iPhone, parler ; sinon quitter la conversation).
const MIC_LABEL = {
  idle: '🎙️ பேசத் தொடங்கு',
  listening: '🎤 கேட்கிறேன்… பேசுங்கள்',
  thinking: '🤔 Claire யோசிக்கிறார்…',
  speaking: '🔊 Claire பேசுகிறார்…',
  'your-turn': '🎤 அழுத்திப் பேசுங்கள்'
};

const MIC_HINT = {
  idle: 'ஒருமுறை அழுத்தினால் போதும்: உரையாடல் தானாகவே தொடரும். முதல் முறை உலாவி அனுமதி கேட்கும்: «Autoriser» / «Allow» அழுத்துங்கள்.',
  listening: 'நிதானமாகப் பேசுங்கள், யோசிக்க நேரம் எடுத்துக்கொள்ளலாம். நீங்கள் முடித்ததும் Claire பதில் சொல்வார். உரையாடலை முடிக்க மைக்ரோஃபோனை அழுத்துங்கள்.',
  thinking: 'உரையாடலை முடிக்க மைக்ரோஃபோனை அழுத்துங்கள்.',
  speaking: 'Claire பேசி முடித்ததும் மைக்ரோஃபோன் தானாகத் திறக்கும். உரையாடலை முடிக்க அழுத்துங்கள்.',
  'your-turn': 'இந்த உலாவியில் (iPhone) ஒவ்வொரு முறையும் மைக்ரோஃபோனை ஒருமுறை அழுத்திப் பேச வேண்டும்.'
};

// About 10 s per listening: after 18 listenings without a word (about 3 minutes), the conversation
// pauses by itself, so that the microphone never stays open for nothing.
const MAX_SILENT_LISTENINGS = 18;

const VOICE_STOP_MESSAGES = {
  'no-speech': 'சில நிமிடங்களாக உங்கள் குரல் கேட்கவில்லை, அதனால் உரையாடல் இடைநிறுத்தப்பட்டது. தொடர மைக்ரோஃபோனை அழுத்துங்கள்.'
};

// Errors that end the conversation; any other one (network, busy…) is said by Claire, and the
// conversation goes on, at most MAX_ERRORS_IN_A_ROW times in a row.
const STOPPING_ERRORS = new Set(['daily_limit', 'origin_not_allowed', 'tutor_disabled']);
const MAX_ERRORS_IN_A_ROW = 2;
const RETRY_LINE = { fr: 'Pardon, j’ai eu un petit problème de connexion. Tu peux répéter, s’il te plaît ?' };

const MIC_ERRORS = new Set(['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'unsupported', 'language-not-supported']);

// The conversation survives a reload of the page (same tab only, nothing leaves the device).
const STORAGE_KEY = 'fa-tutor-conversation-v1';
const MAX_STORED = 40;

function loadConversation(topic) {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? 'null');
    if (saved && saved.topic === topic && Array.isArray(saved.messages) && typeof saved.opening === 'string') return saved;
  } catch {
    // No storage (private mode, tests): a new conversation.
  }
  return null;
}

function saveConversation(value) {
  try {
    if (value) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage full or unavailable: the conversation is simply not kept.
  }
}

// What Claire says, in the order the learner hears it.
const spokenTurn = (message) => ({ fr: message.content, ta: message.tamilSpoken || message.tamil || '', q: message.question ?? '' });

function lastOf(messages, role) {
  for (let i = messages.length - 1; i >= 0; i -= 1) if (messages[i].role === role) return messages[i];
  return null;
}

function Tutor() {
  const { profile, entitlements, refreshEntitlements } = useAuth();
  const [searchParams] = useSearchParams();

  const paramLevel = searchParams.get('niveau');
  const topic = searchParams.get('sujet') ?? '';
  // Simulation orale (?situation=gare) : Claire joue un personnage.
  const situation = getSituation(searchParams.get('situation'));
  const scenario = situation?.id ?? null;
  const conversationKey = scenario ? `situation:${scenario}` : topic;

  // Niveau de départ seulement (profil ou lien d'une leçon) : Claire s'adapte ensuite d'elle-même.
  const level = LEVEL_CODES.includes(paramLevel) ? paramLevel : profile?.current_level ?? 'A1';
  const [restored] = useState(() => loadConversation(conversationKey));
  // Claire's opening line: the one of a resumed conversation, otherwise one that matches the level.
  const opening = restored?.opening ?? openingFor(level, topic, scenario);
  const [messages, setMessages] = useState(() => restored?.messages ?? []);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [error, setError] = useState('');
  const [showMore, setShowMore] = useState(false);

  const [voiceState, setVoiceState] = useState('idle');
  const [liveText, setLiveText] = useState('');

  const voiceLoopRef = useRef(null);
  const errorsInRow = useRef(0);
  // Les rappels de la conversation vocale lisent toujours les dernières valeurs (envoi, niveau, langue).
  const latest = useRef({});

  useEffect(
    () => () => {
      voiceLoopRef.current?.stop();
      stopClaire();
      stopSpeaking();
    },
    []
  );

  useEffect(() => {
    saveConversation(messages.length ? { topic: conversationKey, opening, messages: messages.slice(-MAX_STORED) } : null);
  }, [messages, conversationKey, opening]);

  async function send(text) {
    const content = text.trim();
    if (!content || sending) return;

    setError('');
    setInput('');
    const history = [...messages, { role: 'user', content }];
    setMessages(history);
    setSending(true);

    // Streaming: Claire starts with her French reaction as soon as it is written (about 2 s before the
    // whole reply); her Tamil note and her question follow when they arrive (`more`).
    let finishEarly = null;
    const onFrench = (fr) => {
      setMessages((prev) => [...prev, { role: 'assistant', content: fr, question: '', tamil: '', correction: '' }]);
      const loop = voiceLoopRef.current?.isActive() ? voiceLoopRef.current : null;
      if (!loop && !autoSpeak) {
        finishEarly = () => {};
        return;
      }
      const more = new Promise((resolve) => {
        finishEarly = resolve;
      });
      if (loop) loop.replied({ fr, more });
      else sayClaire({ fr, more });
    };

    const result = await askTutor({
      // Claire's opening line goes first: she knows which question the learner is answering.
      messages: apiHistory([{ role: 'assistant', content: opening }, ...history]),
      level,
      topic,
      ...(scenario ? { scenario } : {}),
      onFrench
    });

    setSending(false);
    const voiceLoop = voiceLoopRef.current?.isActive() ? voiceLoopRef.current : null;

    if (result.error) {
      setError(result.error);
      if (result.error === 'daily_limit') refreshEntitlements?.();
      errorsInRow.current += 1;
      if (voiceLoop && !STOPPING_ERRORS.has(result.error) && errorsInRow.current <= MAX_ERRORS_IN_A_ROW) {
        // Passing problem (network, busy): the sentence was not understood by Claire; she asks for it
        // again and the conversation goes on (the unanswered sentence leaves the history).
        setMessages((prev) => prev.slice(0, -1));
        voiceLoop.replied(RETRY_LINE);
      } else {
        voiceLoop?.failed(result.error);
      }
      return;
    }
    errorsInRow.current = 0;
    refreshEntitlements?.(); // compteur du jour (lu côté serveur)

    const reply = { role: 'assistant', content: result.french, question: result.question, tamil: result.tamil, correction: result.correction };
    if (result.tamilSpoken) reply.tamilSpoken = result.tamilSpoken;
    if (finishEarly) {
      // Claire is already saying her reaction: the bubble is completed, and she goes on with the rest.
      setMessages((prev) => [...prev.slice(0, -1), reply]);
      finishEarly({ fr: result.rest ?? '', ta: result.tamilSpoken || result.tamil, q: result.question });
      return;
    }
    setMessages((prev) => [...prev, reply]);
    // Réaction (et correction) en français, explication tamoule, puis la question en français, en dernier.
    if (voiceLoop) voiceLoop.replied(spokenTurn(reply));
    else if (autoSpeak) sayClaire(spokenTurn(reply));
  }

  useEffect(() => {
    latest.current = { send };
  });

  // Un seul bouton : Claire parle, le micro s'ouvre seul, la phrase entendue est envoyée, etc.
  function startVoice() {
    stopClaire();
    stopSpeaking();
    primeSpeech(); // iPhone : la voix doit être « réveillée » par ce toucher
    primeAudio(); // idem pour la voix « serveur » de Claire (fichier audio)
    setError('');
    errorsInRow.current = 0;
    voiceLoopRef.current = createVoiceLoop({
      // L'élève parle français ; Claire explique les fautes en tamoul (pas de choix de langue ni de niveau à faire).
      // End of the learner's turn: a silence of 2 s after a sentence that sounds complete, 3.5 s after a
      // hesitation or an unfinished sentence (« je suis allé… euh… ») — see turnSilenceMs().
      listen: (handlers) => {
        setLiveText('');
        return listenConversation({ ...handlers, lang: FRENCH, onPartial: setLiveText });
      },
      maxSilences: MAX_SILENT_LISTENINGS,
      // The microphone opens 0.6 s after Claire's last word: it never hears her voice (echo).
      resumeDelayMs: 600,
      tapToTalk: needsTapToTalk,
      // Claire dit sa réaction en français, l'explication tamoule, puis sa question en français :
      // voix « serveur » Azure si elle est activée, sinon les voix du navigateur (src/lib/claire-voice.js).
      speak: (turn, onEnd) => sayClaire({ ...turn, onEnd }),
      onTranscript: (text) => latest.current.send(text),
      onState: setVoiceState,
      onStop: (reason) => {
        // Les erreurs du professeur (limite du jour, réseau…) sont déjà affichées par send().
        if (VOICE_STOP_MESSAGES[reason]) setError(VOICE_STOP_MESSAGES[reason]);
        else if (MIC_ERRORS.has(reason)) setError(speechErrorMessage(reason));
      }
    });
    const previous = lastOf(messages, 'assistant');
    // New conversation: Claire greets. Resumed conversation: the learner answers her last question.
    voiceLoopRef.current.start(messages.length ? null : { fr: opening }, { last: previous ? spokenTurn(previous) : { fr: opening } });
  }

  // The microphone button: start the conversation; on an iPhone that asks for it, speak; otherwise
  // leave the conversation.
  function onMicrophone() {
    if (voiceState === 'idle' || !voiceLoopRef.current?.isActive()) startVoice();
    else if (voiceState === 'your-turn') voiceLoopRef.current.listenNow();
    else stopVoice();
  }

  function stopVoice() {
    voiceLoopRef.current?.stop();
    stopClaire();
    stopSpeaking();
  }

  function restart() {
    voiceLoopRef.current?.stop();
    stopClaire();
    stopSpeaking();
    setMessages([]);
    setError('');
  }

  const claire = lastOf(messages, 'assistant') ?? { role: 'assistant', content: opening };
  const learner = lastOf(messages, 'user');
  const active = voiceState !== 'idle';

  const textForm = (
    <form
      className="chat-input"
      onSubmit={(event) => {
        event.preventDefault();
        send(input);
      }}
    >
      <input
        className="auth-input"
        type="text"
        lang="fr"
        placeholder="பிரெஞ்சில் (அல்லது தமிழில்) எழுதுங்கள்..."
        value={input}
        maxLength={1000}
        onChange={(event) => setInput(event.target.value)}
        disabled={sending || !tutorEnabled || active}
      />
      <button type="submit" className="primary-button" disabled={sending || !input.trim() || !tutorEnabled || active}>
        அனுப்பு
      </button>
    </form>
  );

  return (
    <section className="tutor section">
      <div className="section-heading">
        <span>🎙️ AI குரல் ஆசிரியர்</span>
        <h2>Madame Claire உடன் பேசுங்கள்</h2>
        {topic && (
          <p>
            தலைப்பு: <strong>{topic}</strong>
          </p>
        )}
        {situation && (
          <p className="tutor-situation">
            {situation.emoji} சூழல்: <strong lang="fr">{situation.fr}</strong> ({situation.ta}) — நீங்கள்: {situation.you}.{' '}
            Claire ஒரு பாத்திரமாகப் பேசுவார்; நீங்கள் பேசி முடித்ததும் பதிலளிப்பார், தவறுகளைத் தமிழில் விளக்குவார்.{' '}
            <Link to={`/tuteur?niveau=${level}`}>சூழலை முடி</Link>
          </p>
        )}
      </div>

      {!situation && messages.length === 0 && (
        <details className="tutor-situations">
          <summary>🎭 உண்மையான சூழல்களில் பேசிப் பழகுங்கள் (உணவகம், ரயில் நிலையம், மருத்துவர், பிரிஃபெக்சர்…)</summary>
          <ul>
            {SITUATIONS.map((item) => (
              <li key={item.id}>
                <Link to={`/tuteur?niveau=${level}&situation=${item.id}`}>
                  {item.emoji} <span lang="fr">{item.fr}</span> <span className="hint">({item.ta})</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}

      {!tutorEnabled && (
        <div className="subscription-banner free" role="status">
          <span>🛠️ AI ஆசிரியர் விரைவில் தொடங்கும். அதுவரை பாடங்களில் உள்ள பயிற்சிகளையும் உச்சரிப்புப் பயிற்சியையும் பயன்படுத்துங்கள்.</span>
          <Link to="/cours">பாடங்கள்</Link>
        </div>
      )}

      {/* Sous-titres : la dernière phrase de Claire (français + aide tamoule) et la dernière phrase de l'élève. */}
      <div className={`voice-stage ${voiceState}`} aria-live="polite">
        <div className="subtitle claire">
          <p className="subtitle-who">Claire</p>
          {/* « … » while Claire is thinking; with streaming, her reaction shows as soon as she says it. */}
          {sending && messages[messages.length - 1]?.role !== 'assistant' ? (
            <p className="subtitle-fr typing">…</p>
          ) : (
            <>
              <p className="subtitle-fr" lang="fr">
                {claire?.content}
                {canSpeak && !active && claire && (
                  <button
                    type="button"
                    className="speak-button"
                    onClick={() => sayClaire(spokenTurn(claire))}
                    aria-label="மீண்டும் கேளுங்கள்"
                  >
                    🔊
                  </button>
                )}
              </p>
              {claire?.correction && (
                <>
                  <p className="chat-fix">
                    ✅ சரியான வடிவம்: <span lang="fr">« {claire.correction} »</span>{' '}
                    <SpeakButton text={claire.correction} />
                  </p>
                  {canListen && voiceState === 'idle' && (
                    <div className="tutor-repeat">
                      <p className="hint small">🔁 திருத்திய வாக்கியத்தைக் கேட்டு, நீங்களும் சொல்லிப் பாருங்கள்:</p>
                      <RepeatWords key={claire.correction} items={[{ fr: claire.correction, ta: '' }]} level={level} />
                    </div>
                  )}
                </>
              )}
              {claire?.tamil && <p className="subtitle-ta">💡 {claire.tamil}</p>}
              {claire?.question && (
                <p className="subtitle-fr subtitle-question" lang="fr">
                  {claire.question}
                </p>
              )}
            </>
          )}
        </div>

        {voiceState === 'listening' && (
          <div className="subtitle learner">
            <p className="subtitle-who">நீங்கள்</p>
            <p className="subtitle-me" lang="fr">{liveText || '…'}</p>
          </div>
        )}

        {learner && voiceState !== 'listening' && (
          <div className="subtitle learner">
            <p className="subtitle-who">நீங்கள்</p>
            <p className="subtitle-me">{learner.content}</p>
          </div>
        )}

        {/* Un seul bouton : commencer, puis (iPhone) parler, ou quitter la conversation. */}
        {canListen && (
          <>
            <button
              type="button"
              className={`voice-big mic ${voiceState}`}
              onClick={onMicrophone}
              disabled={!active && (!tutorEnabled || sending)}
              aria-pressed={active}
            >
              {MIC_LABEL[voiceState] ?? MIC_LABEL.idle}
            </button>
            <p className="hint small" role="status">{MIC_HINT[voiceState] ?? MIC_HINT.idle}</p>
          </>
        )}

        {entitlements && (
          <span className="tutor-quota" role="status">
            இன்று: {entitlements.tutor_used_today} / {entitlements.tutor_daily_limit}
          </span>
        )}
      </div>

      {error && (
        <p className="hint error" role="alert">
          {ERROR_MESSAGES[error] ?? (error.includes('_') ? ERROR_MESSAGES.tutor_unavailable : error)}
          {error === 'daily_limit' && entitlements?.plan_id === 'free' && (
            <> <Link to="/abonnement">பிரீமியத்தில் நாளுக்கு அதிகச் செய்திகள் →</Link></>
          )}
        </p>
      )}

      {/* Sans reconnaissance vocale (certains navigateurs) : on écrit. */}
      {!canListen && (
        <>
          {textForm}
          <p className="hint">குரல் உரையாடலுக்கு Chrome, Edge அல்லது Safari உலாவியைப் பயன்படுத்துங்கள்.</p>
        </>
      )}

      <details className="tutor-more" open={showMore} onToggle={(event) => setShowMore(event.currentTarget.open)}>
        <summary>📜 உரையாடல் வரலாறு</summary>
        {showMore && (
          <>
            <div className="tutor-toolbar">
              {canSpeak && !canListen && (
                <label>
                  <input
                    type="checkbox"
                    checked={autoSpeak}
                    onChange={(event) => {
                      setAutoSpeak(event.target.checked);
                      if (!event.target.checked) stopSpeaking();
                    }}
                  />{' '}
                  பதில்களை உரக்கப் படி
                </label>
              )}
              <button type="button" className="link-button" onClick={restart}>
                புதிய உரையாடல்
              </button>
            </div>

            <div className="chat-window">
              <div className="chat-bubble assistant">
                <p lang="fr">{opening}</p>
              </div>
              {messages.map((message, index) => (
                <div key={index} className={`chat-bubble ${message.role}`}>
                  <p lang={message.role === 'assistant' ? 'fr' : undefined}>{message.content}</p>
                  {message.correction && <p className="chat-fix" lang="fr">✅ {message.correction}</p>}
                  {message.tamil && (
                    <p className="chat-tamil">
                      💡 {message.tamil} <SpeakButton text={message.tamil} lang={TAMIL} />
                    </p>
                  )}
                  {message.question && <p lang="fr"><strong>{message.question}</strong></p>}
                </div>
              ))}
            </div>

            {canListen && textForm}
          </>
        )}
      </details>

      {canListen && (
        <p className="hint small">உங்கள் குரல் உலாவியின் குரல் அடையாளச் சேவையால் செயலாக்கப்படும்; உரை மட்டுமே AI ஆசிரியருக்கு அனுப்பப்படும்.</p>
      )}
    </section>
  );
}

export default Tutor;
