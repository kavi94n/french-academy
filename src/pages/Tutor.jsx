import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LEVEL_CODES } from '../data/levels';
import { useAuth } from '../hooks/useAuth';
import { askTutor } from '../lib/tutor';
import { canListen, canSpeak, listenFrench, speakFrench, stopSpeaking } from '../lib/speech';

const ERROR_MESSAGES = {
  daily_limit: 'இன்றைய AI பயிற்சி வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் வாருங்கள்!',
  busy: 'AI ஆசிரியர் இப்போது பிஸியாக உள்ளார். சிறிது நேரம் கழித்து முயற்சிக்கவும்.',
  tutor_unavailable: 'AI ஆசிரியரைத் தொடர்புகொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
};

const GREETING = {
  role: 'assistant',
  content: 'Bonjour ! Je m’appelle Claire. Comment tu t’appelles ?',
  tamil: 'வணக்கம்! என் பெயர் கிளேர். உன் பெயர் என்ன?'
};

function Tutor() {
  const { profile } = useAuth();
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
      setError(ERROR_MESSAGES[result.error] ?? ERROR_MESSAGES.tutor_unavailable);
      return;
    }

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
    stopListeningRef.current = listenFrench({
      onResult: (transcript) => send(transcript),
      onError: (code) => {
        if (code === 'not-allowed') setError('மைக்ரோஃபோன் அனுமதி தேவை.');
        else if (code !== 'no-speech' && code !== 'aborted') setError('குரலை அடையாளம் காண முடியவில்லை.');
      },
      onEnd: () => setListening(false)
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

        <button type="button" className="link-button" onClick={restart}>
          புதிய உரையாடல்
        </button>
      </div>

      <div className="chat-window" aria-live="polite">
        {messages.map((message, index) => (
          <div key={index} className={`chat-bubble ${message.role}`}>
            <p lang={message.role === 'assistant' ? 'fr' : undefined}>{message.content}</p>
            {message.tamil && <p className="chat-tamil">💡 {message.tamil}</p>}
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

      {error && <p className="hint error">{error}</p>}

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
            disabled={sending}
            aria-label={listening ? 'கேட்பதை நிறுத்து' : 'பிரெஞ்சில் பேசுங்கள்'}
          >
            {listening ? '⏹️' : '🎤'}
          </button>
        )}
        <input
          className="auth-input"
          type="text"
          lang="fr"
          placeholder={listening ? 'கேட்கிறது... பிரெஞ்சில் பேசுங்கள்' : 'பிரெஞ்சில் எழுதுங்கள்...'}
          value={input}
          maxLength={1000}
          onChange={(event) => setInput(event.target.value)}
          disabled={sending}
        />
        <button type="submit" className="primary-button" disabled={sending || !input.trim()}>
          அனுப்பு
        </button>
      </form>

      {!canListen && (
        <p className="hint">
          குரல் உள்ளீட்டுக்கு Chrome அல்லது Edge உலாவியைப் பயன்படுத்துங்கள்.
        </p>
      )}
    </section>
  );
}

export default Tutor;
