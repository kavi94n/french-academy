import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import { LEVEL_CODES } from '../data/levels';
import { useAuth } from '../hooks/useAuth';
import { askTutor, tutorEnabled } from '../lib/tutor';
import { canListen, canSpeak, FRENCH, listen, speakFrench, speechErrorMessage, stopSpeaking, TAMIL } from '../lib/speech';

const ERROR_MESSAGES = {
  daily_limit: 'இன்றைய AI பயிற்சி வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் வாருங்கள்!',
  origin_not_allowed: 'AI ஆசிரியர் இந்தத் தளத்திலிருந்து அணுக முடியாது.',
  busy: 'AI ஆசிரியர் இப்போது பிஸியாக உள்ளார். சிறிது நேரம் கழித்து முயற்சிக்கவும்.',
  tutor_unavailable: 'AI ஆசிரியரைத் தொடர்புகொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
};

const GREETING = {
  role: 'assistant',
  content: 'Bonjour ! Je m’appelle Claire. Comment tu t’appelles ?',
  tamil: 'வணக்கம்! என் பெயர் கிளேர். உன் பெயர் என்ன?'
};

function Tutor() {
  const { profile, entitlements, refreshEntitlements } = useAuth();
  const [searchParams] = useSearchParams();

  const paramLevel = searchParams.get('niveau');
  const topic = searchParams.get('sujet') ?? '';

  const [level, setLevel] = useState(
    LEVEL_CODES.includes(paramLevel) ? paramLevel : profile?.current_level ?? 'A1'
  );
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [error, setError] = useState('');
  const [micLang, setMicLang] = useState(FRENCH);

  const stopListeningRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, sending]);

  useEffect(
    () => () => {
      stopSpeaking();
      stopListeningRef.current?.();
    },
    []
  );

  async function send(text) {
    const content = text.trim();
    if (!content || sending) return;

    setError('');
    setInput('');
    const history = [...messages, { role: 'user', content }];
    setMessages(history);
    setSending(true);

    const result = await askTutor({
      // The greeting is local; the API conversation must start with the learner.
      messages: history
        .filter((message) => message !== GREETING)
        .map(({ role, content: body }) => ({ role, content: body })),
      level,
      topic
    });

    setSending(false);

    if (result.error) {
      setError(result.error);
      if (result.error === 'daily_limit') refreshEntitlements?.();
      return;
    }
    refreshEntitlements?.(); // compteur du jour (lu côté serveur)

    setMessages((prev) => [
      ...prev,
      { role: 'assistant', content: result.french, tamil: result.tamil }
    ]);
    if (autoSpeak) speakFrench(result.french);
  }

  function toggleListening() {
    if (listening) {
      stopListeningRef.current?.();
      return;
    }
    stopSpeaking();
    setError('');
    setListening(true);
    let answered = false;
    stopListeningRef.current = listen({
      lang: micLang,
      onResult: (transcript) => {
        answered = true;
        send(transcript);
      },
      onError: (code) => {
        answered = true;
        if (code !== 'aborted') setError(speechErrorMessage(code));
      },
      onEnd: () => {
        setListening(false);
        if (!answered) setError(speechErrorMessage('no-speech'));
      }
    });
  }

  function restart() {
    stopSpeaking();
    setMessages([GREETING]);
    setError('');
  }

  return (
    <section className="tutor section">
      <div className="section-heading">
        <span>🎙️ AI குரல் ஆசிரியர்</span>
        <h2>Madame Claire உடன் பேசுங்கள்</h2>
        <p>
          பிரெஞ்சில் பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள். தவறுகளைத் தமிழில் விளக்குவார்.
          {topic && (
            <>
              <br />
              தலைப்பு: <strong>{topic}</strong>
            </>
          )}
        </p>
      </div>

      <div className="tutor-toolbar">
        <label>
          நிலை:{' '}
          <select value={level} onChange={(event) => setLevel(event.target.value)}>
            {LEVEL_CODES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </label>

        {canSpeak && (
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

        {canListen && (
          <label>
            மைக்:{' '}
            <select value={micLang} onChange={(event) => setMicLang(event.target.value)} aria-label="பேசும் மொழி">
              <option value={FRENCH}>பிரெஞ்சு</option>
              <option value={TAMIL}>தமிழ்</option>
            </select>
          </label>
        )}

        {entitlements && (
          <span className="tutor-quota" role="status">
            இன்று: {entitlements.tutor_used_today} / {entitlements.tutor_daily_limit}
          </span>
        )}

        <button type="button" className="link-button" onClick={restart}>
          புதிய உரையாடல்
        </button>
      </div>

      {!tutorEnabled && (
        <div className="subscription-banner free" role="status">
          <span>🛠️ AI ஆசிரியர் விரைவில் தொடங்கும். அதுவரை பாடங்களில் உள்ள பயிற்சிகளையும் உச்சரிப்புப் பயிற்சியையும் பயன்படுத்துங்கள்.</span>
          <Link to="/cours">பாடங்கள்</Link>
        </div>
      )}

      <div className="chat-window" aria-live="polite">
        {messages.map((message, index) => (
          <div key={index} className={`chat-bubble ${message.role}`}>
            <p lang={message.role === 'assistant' ? 'fr' : undefined}>{message.content}</p>
            {message.tamil && (
              <p className="chat-tamil">
                💡 {message.tamil} <SpeakButton text={message.tamil} lang={TAMIL} />
              </p>
            )}
            {message.role === 'assistant' && canSpeak && (
              <button
                type="button"
                className="speak-button"
                onClick={() => speakFrench(message.content)}
                aria-label="மீண்டும் கேளுங்கள்"
              >
                🔊
              </button>
            )}
          </div>
        ))}
        {sending && <div className="chat-bubble assistant typing">...</div>}
        <div ref={endRef} />
      </div>

      {error && (
        <p className="hint error" role="alert">
          {ERROR_MESSAGES[error] ?? (error.includes('_') ? ERROR_MESSAGES.tutor_unavailable : error)}
          {error === 'daily_limit' && entitlements?.plan_id === 'free' && (
            <> <Link to="/abonnement">பிரீமியத்தில் நாளுக்கு அதிகச் செய்திகள் →</Link></>
          )}
        </p>
      )}

      <form
        className="chat-input"
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
      >
        {canListen && (
          <button
            type="button"
            className={`mic-button ${listening ? 'listening' : ''}`}
            onClick={toggleListening}
            disabled={sending || !tutorEnabled}
            aria-label={listening ? 'கேட்பதை நிறுத்து' : micLang === TAMIL ? 'தமிழில் பேசுங்கள்' : 'பிரெஞ்சில் பேசுங்கள்'}
          >
            {listening ? '⏹️' : '🎤'}
          </button>
        )}
        <input
          className="auth-input"
          type="text"
          lang="fr"
          placeholder={listening ? 'கேட்கிறது...' : 'பிரெஞ்சில் (அல்லது தமிழில்) எழுதுங்கள்...'}
          value={input}
          maxLength={1000}
          onChange={(event) => setInput(event.target.value)}
          disabled={sending || !tutorEnabled}
        />
        <button type="submit" className="primary-button" disabled={sending || !input.trim() || !tutorEnabled}>
          அனுப்பு
        </button>
      </form>

      {!canListen && (
        <p className="hint">
          குரல் உள்ளீட்டுக்கு Chrome அல்லது Edge உலாவியைப் பயன்படுத்துங்கள்.
        </p>
      )}
      {canListen && (
        <p className="hint small">மைக்கைப் பயன்படுத்தும்போது உங்கள் குரல் உலாவியின் குரல் அடையாளச் சேவையால் செயலாக்கப்படும்; உரை மட்டுமே AI ஆசிரியருக்கு அனுப்பப்படும்.</p>
      )}
    </section>
  );
}

export default Tutor;
