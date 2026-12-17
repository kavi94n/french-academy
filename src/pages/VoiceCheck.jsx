import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  bestVoice,
  canSpeak,
  FRENCH,
  frenchVoices,
  getPreferredVoiceName,
  onVoicesChanged,
  setPreferredVoiceName,
  speakFrench,
  stopSpeaking,
  voiceQuality
} from '../lib/speech';
import { LISTENING_CHECKS, VOICE_SAMPLES } from '../data/voice-samples';

const QUALITY = {
  natural: { icon: '🌟', ta: 'இயல்பான, மனிதக் குரல் போன்றது' },
  standard: { icon: '👍', ta: 'தெளிவானது, சற்று இயந்திரத்தனமானது' },
  basic: { icon: '⚠️', ta: 'இயந்திரக் குரல் போல ஒலிக்கும்' },
  none: { icon: '—', ta: 'பிரெஞ்சுக் குரல் இல்லை' }
};

const ANSWERS = ['ஆம்', 'ஓரளவு', 'இல்லை'];

function voiceLabel(voice) {
  return `${voice.name} (${voice.lang.replace('_', '-')})`;
}

// Page de test de la voix française : voix utilisée et sa qualité, conseils pour obtenir une voix
// naturelle, écoute de chaque voix installée, choix de la voix, grille d'écoute à remplir.
function VoiceCheck() {
  const [voices, setVoices] = useState(() => frenchVoices());
  const [preferred, setPreferred] = useState(() => getPreferredVoiceName());
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const unsubscribe = onVoicesChanged(() => setVoices(frenchVoices()));
    return () => {
      unsubscribe();
      stopSpeaking();
    };
  }, []);

  const current = voices.find((voice) => voice.name === preferred) ?? bestVoice(FRENCH);
  const quality = QUALITY[voiceQuality(current)];
  const hasNatural = voices.some((voice) => voiceQuality(voice) === 'natural');
  const answered = Object.keys(answers).length;

  function choose(name) {
    setPreferredVoiceName(name);
    setPreferred(name);
  }

  return (
    <section className="section voice-check">
      <Link to="/tableau-de-bord" className="back-link">← என் முன்னேற்றம்</Link>
      <h1>பிரெஞ்சுக் குரல் சோதனை</h1>
      <p>
        பாடங்களில் பிரெஞ்சு வாசிப்பது உங்கள் சாதனத்தில் உள்ள குரல். அதன் தரம் உலாவியையும் சாதனத்தையும் பொறுத்தது. இங்கே குரலைக் கேட்டு, மிக இயல்பான குரலைத் தேர்ந்தெடுங்கள்.
      </p>

      {!canSpeak ? (
        <p className="hint error" role="alert">இந்த உலாவியால் பிரெஞ்சைச் சத்தமாகப் படிக்க முடியாது. Microsoft Edge, Chrome அல்லது Safari பயன்படுத்துங்கள்.</p>
      ) : (
        <>
          <div className="lesson-block">
            <h2>இப்போது பயன்படும் குரல்</h2>
            <p>
              <strong>{current ? voiceLabel(current) : 'பிரெஞ்சுக் குரல் இல்லை'}</strong>
              <br />
              <span className={`voice-quality ${voiceQuality(current)}`}>{quality.icon} {quality.ta}</span>
            </p>
          </div>

          {!hasNatural && (
            <div className="lesson-block voice-advice" role="note">
              <h2>இயல்பான குரலைப் பெறுவது எப்படி</h2>
              <p>இந்தச் சாதனத்தில் இயல்பான (நரம்பியல் வலைப்பின்னல்) பிரெஞ்சுக் குரல் இல்லை. இலவசமாகப் பெற:</p>
              <ul>
                <li><strong>கணினி (Windows):</strong> இந்தத் தளத்தை Microsoft Edge உலாவியில் திறந்தால் "Microsoft Denise Online (Natural)", "Microsoft Henri Online (Natural)" போன்ற இயல்பான குரல்கள் கிடைக்கும் (இணைய இணைப்பு தேவை).</li>
                <li><strong>Android:</strong> Chrome உலாவியைப் பயன்படுத்துங்கள்; "Google" பிரெஞ்சுக் குரல் தெளிவானது.</li>
                <li><strong>iPhone, iPad:</strong> அமைப்புகளில் அணுகல்தன்மை → பேசப்படும் உள்ளடக்கம் → குரல்கள் → பிரெஞ்சு என்பதில் "மேம்படுத்தப்பட்ட" அல்லது "பிரீமியம்" குரலைப் பதிவிறக்குங்கள்.</li>
              </ul>
            </div>
          )}

          <div className="lesson-block">
            <h2>மாதிரி வாக்கியங்கள்</h2>
            <ul className="skill-phrases">
              {VOICE_SAMPLES.map((sample) => (
                <li key={sample.fr}>
                  <span lang="fr"><strong>{sample.fr}</strong></span>
                  <br />
                  <span className="hint">{sample.ta}</span>
                  <br />
                  <button type="button" className="secondary-button" onClick={() => speakFrench(sample.fr, { mode: 'slow', voice: current })}>🐢 மெதுவாக</button>{' '}
                  <button type="button" className="secondary-button" onClick={() => speakFrench(sample.fr, { mode: 'normal', voice: current })}>▶️ இயல்பாக</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lesson-block">
            <h2>நிறுவப்பட்ட பிரெஞ்சுக் குரல்கள் ({voices.length})</h2>
            <p className="hint">ஒவ்வொன்றையும் கேட்டு, உங்களுக்கு மிகத் தெளிவாகவும் இயல்பாகவும் தோன்றுவதைத் தேர்ந்தெடுங்கள். உங்கள் தேர்வு இந்த உலாவியில் மட்டும் நினைவில் வைக்கப்படும்.</p>
            <fieldset className="voice-list">
              <legend className="hint">பாடங்களுக்கான குரல்</legend>
              <label>
                <input type="radio" name="voice" checked={!preferred} onChange={() => choose(null)} /> தானியங்கித் தேர்வு (மிகச் சிறந்த குரல்)
              </label>
              {voices.map((voice) => {
                const q = QUALITY[voiceQuality(voice)];
                return (
                  <div className="voice-row" key={voice.name}>
                    <label>
                      <input type="radio" name="voice" checked={preferred === voice.name} onChange={() => choose(voice.name)} /> {voiceLabel(voice)}{' '}
                      <span className="hint small">{q.icon} {q.ta}</span>
                    </label>
                    <button type="button" className="secondary-button" aria-label={`${voice.name} கேளுங்கள்`} onClick={() => speakFrench(VOICE_SAMPLES[0].fr, { mode: 'slow', voice })}>
                      🔊
                    </button>
                  </div>
                );
              })}
            </fieldset>
          </div>

          <div className="lesson-block">
            <h2>கேட்டு மதிப்பிடுங்கள்</h2>
            <p className="hint">மாதிரி வாக்கியங்களை மெதுவாகவும் இயல்பாகவும் கேட்ட பிறகு பதில் சொல்லுங்கள். உங்கள் பதில்கள் இந்தப் பக்கத்தில் மட்டுமே இருக்கும்; எங்கும் அனுப்பப்படுவதில்லை.</p>
            {LISTENING_CHECKS.map((question, index) => (
              <fieldset className="self-grid-row" key={question}>
                <legend>{question}</legend>
                {ANSWERS.map((answer) => (
                  <label key={answer} className="self-grid-choice">
                    <input type="radio" name={`check-${index}`} checked={answers[index] === answer} onChange={() => setAnswers((prev) => ({ ...prev, [index]: answer }))} /> {answer}
                  </label>
                ))}
              </fieldset>
            ))}
            {answered === LISTENING_CHECKS.length && (
              <p className="hint" role="status">
                {Object.values(answers).every((answer) => answer === 'ஆம்')
                  ? '✓ இந்தக் குரல் கற்றலுக்கு ஏற்றது.'
                  : 'இந்தக் குரல் முழுமையாகத் திருப்தி தரவில்லை. வேறொரு குரலை முயலுங்கள் அல்லது மேலே உள்ள அறிவுரையைப் பின்பற்றுங்கள்.'}
                {current && <> · <span lang="fr">{voiceLabel(current)}</span></>}
              </p>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default VoiceCheck;
