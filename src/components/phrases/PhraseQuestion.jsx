import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { ExerciseFeedback } from '../practice/ExerciseFeedback';
import { outcomeOf } from '../../lib/exercise-outcome';
import { shuffle } from '../../lib/exercises';
import { checkPhrase, diagnose, DIAGNOSIS, joinWords } from '../../lib/phrases';
import { AI_ERROR_MESSAGES, checkSentence, ERROR_TYPE_TA } from '../../lib/ai-check';
import { FOCUS, TYPED, TYPES } from '../../data/phrase-catalog';

// Analyse détaillée d'une phrase écrite librement (professeur IA) : la phrase de l'élève, la correction,
// chaque erreur nommée avec sa règle en tamoul, puis un autre exemple français.
function AiAnalysis({ given, analysis }) {
  return (
    <div className="phrase-ai">
      <p>✍️ உங்கள் வாக்கியம்: <span lang="fr">{given}</span></p>
      {!analysis.correct && (
        <p>✅ திருத்தம்: <strong lang="fr">{analysis.corrected}</strong> <SpeakButton text={analysis.corrected} /></p>
      )}
      {analysis.errors.length > 0 && (
        <ul className="phrase-ai-errors">
          {analysis.errors.map((error, index) => (
            <li key={index}>
              <strong>{ERROR_TYPE_TA[error.type] ?? ERROR_TYPE_TA.autre}</strong>
              {error.wrong && <> : <span lang="fr" className="phrase-wrong-words">{error.wrong}</span> → <span lang="fr">{error.right}</span></>}
              <br />{error.ta}
            </li>
          ))}
        </ul>
      )}
      {analysis.example && (
        <p className="hint">💡 இன்னொரு எடுத்துக்காட்டு: <span lang="fr">{analysis.example}</span> {analysis.example_ta && <>— {analysis.example_ta}</>}</p>
      )}
    </div>
  );
}

// Une question « construire des phrases » : l'élève construit, choisit ou écrit, vérifie, lit la
// correction complète et la règle (en tamoul), puis passe à la suivante (onNext(résultat)).
// Réponses écrites : d'abord comparées aux variantes prévues ; sinon analysées par le professeur IA
// (toute formulation correcte est acceptée) ; sans IA, l'élève compare lui-même avec les modèles.
function PhraseQuestion({ question, level = 'A1', onNext, random = Math.random }) {
  const [chips] = useState(() => shuffle((question.words ?? []).map((text, id) => ({ id, text })), random));
  const [options] = useState(() => (question.options ? shuffle(question.options, random) : []));
  const [picked, setPicked] = useState([]);
  const [choice, setChoice] = useState(null);
  const [typed, setTyped] = useState(question.wrong ?? '');
  const [check, setCheck] = useState(null);
  const [analysis, setAnalysis] = useState(null); // réponse du professeur IA
  const [pending, setPending] = useState(false);
  const [aiError, setAiError] = useState('');

  const byId = Object.fromEntries(chips.map((chip) => [chip.id, chip]));
  const isChoice = question.type === 'choice' || question.type === 'connector';
  const isTyping = TYPED.includes(question.type);
  const sentence = isChoice ? choice : isTyping ? typed : joinWords(picked.map((id) => byId[id].text));
  const ready = isChoice ? Boolean(choice) : isTyping ? Boolean(typed.trim()) && typed.trim() !== question.wrong : picked.length > 0;
  const mustUseAll = question.type === 'order';

  async function verify() {
    if (mustUseAll && picked.length !== chips.length) return;
    const local = checkPhrase(question, sentence);
    if (local.result !== 'wrong' || !isTyping) {
      setCheck(local);
      return;
    }
    setPending(true);
    const result = await checkSentence({
      level,
      task: question.task ?? question.ta ?? '',
      given: question.given ?? [],
      models: question.answers,
      answer: sentence.trim()
    });
    setPending(false);
    if (result.error) {
      setAiError(AI_ERROR_MESSAGES[result.error] ?? AI_ERROR_MESSAGES.tutor_unavailable);
      setCheck({ ...local, result: 'unchecked' });
      return;
    }
    setAnalysis(result);
    const onlyAccents = result.correct && result.errors.length > 0;
    setCheck({ result: result.correct ? (onlyAccents ? 'accents' : 'correct') : 'wrong', expected: result.corrected, matched: result.correct ? sentence.trim() : null });
  }

  const kind = check && check.result === 'wrong' && !isChoice && !analysis ? diagnose(sentence, check.expected, question.focus) : null;
  const shown = check?.matched ?? check?.expected;

  return (
    <div className="phrase-question">
      <p className="phrase-type">
        <span className="phrase-type-name">{TYPES[question.type].ta}</span>{' '}
        <span lang="fr" className="hint">({TYPES[question.type].fr} · {FOCUS[question.focus]?.fr})</span>
      </p>
      {question.ta && <p className="typing-prompt">{question.ta}</p>}

      {isChoice && (
        <>
          <p className="phrase-text" lang="fr">{question.text.split('___').map((part, index, all) => (
            <span key={index}>{part}{index < all.length - 1 && <span className="phrase-blank">{choice ?? '___'}</span>}</span>
          ))}</p>
          <div className="phrase-options" role="group" aria-label="தேர்வுகள்">
            {options.map((option) => (
              <button key={option} type="button" lang="fr" disabled={Boolean(check)}
                className={`word-chip${choice === option ? ' placed' : ''}`} aria-pressed={choice === option}
                onClick={() => setChoice(option)}>
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      {question.base && <p className="phrase-base"><span lang="fr">{question.base}</span> <SpeakButton text={question.base} /></p>}
      {question.given && (
        <p className="phrase-given">கொடுக்கப்பட்ட சொற்கள்: <span lang="fr">{question.given.join(' · ')}</span></p>
      )}
      {question.parts && (
        <ol className="phrase-parts" lang="fr">
          {question.parts.map((part) => <li key={part}>{part}</li>)}
        </ol>
      )}

      {isTyping && (
        <>
          {question.wrong && <p className="phrase-wrong"><span aria-hidden="true">✗ </span><span lang="fr">{question.wrong}</span></p>}
          <label className="phrase-fix">
            <span>{question.wrong ? 'சரியான வாக்கியம்:' : 'உங்கள் வாக்கியம் (பிரெஞ்சில்):'}</span>
            <textarea lang="fr" rows={2} value={typed} disabled={Boolean(check) || pending} spellCheck={false} autoCapitalize="sentences"
              onChange={(event) => setTyped(event.target.value)} />
          </label>
        </>
      )}

      {!isChoice && !isTyping && (
        <>
          <div className="ordering-answer" aria-label="உங்கள் வாக்கியம்" aria-live="polite">
            {picked.length === 0 && <span className="hint">…</span>}
            {picked.map((id) => (
              <button key={id} type="button" lang="fr" className="word-chip placed" disabled={Boolean(check)}
                onClick={() => setPicked(picked.filter((p) => p !== id))}>
                {byId[id].text}
              </button>
            ))}
          </div>
          <div className="ordering-bank" role="group" aria-label="சொற்கள்">
            {chips.filter((chip) => !picked.includes(chip.id)).map((chip) => (
              <button key={chip.id} type="button" lang="fr" className="word-chip" disabled={Boolean(check)}
                onClick={() => setPicked([...picked, chip.id])}>
                {chip.text}
              </button>
            ))}
          </div>
          {mustUseAll && !check && picked.length > 0 && picked.length < chips.length && (
            <p className="hint">எல்லாச் சொற்களையும் பயன்படுத்துங்கள்.</p>
          )}
        </>
      )}

      {pending && <p className="hint" role="status">🤖 AI ஆசிரியர் உங்கள் வாக்கியத்தைச் சரிபார்க்கிறார்…</p>}

      {check && check.result !== 'unchecked' && (
        <ExerciseFeedback outcome={outcomeOf(check.result)}>
          <p>
            {check.result === 'correct' && (analysis ? '✓ சரி! உங்கள் வாக்கியம் சரியானது. ' : '✓ சரி! ')}
            {check.result === 'accents' && '💡 சரி, ஆனால் உச்சரிப்புக் குறிகளைக் (accents) கவனியுங்கள்: '}
            {check.result === 'wrong' && '✗ சரியான வாக்கியம்: '}
            {!(analysis && check.result === 'wrong') && <><strong lang="fr">{shown}</strong> <SpeakButton text={shown} /></>}
          </p>
          {analysis && <AiAnalysis given={sentence} analysis={analysis} />}
          {check.result === 'wrong' && isChoice && question.why?.[choice] && <p className="phrase-why">{question.why[choice]}</p>}
          {kind && <p className="phrase-why">{DIAGNOSIS[kind] ?? DIAGNOSIS.autre}</p>}
          <p className="phrase-rule"><span aria-hidden="true">📘 </span>{question.rule}</p>
          {question.answers?.length > 1 && check.result !== 'wrong' && (
            <p className="hint">வேறு சரியான வடிவங்கள்: <span lang="fr">{question.answers.filter((a) => a !== shown).join(' / ')}</span></p>
          )}
        </ExerciseFeedback>
      )}

      {check?.result === 'unchecked' && (
        <div className="exercise-feedback almost" role="status">
          <div className="exercise-feedback-text">
            <p>{aiError}</p>
            <p>✍️ உங்கள் வாக்கியம்: <span lang="fr">{sentence}</span></p>
            <p>மாதிரி விடைகள்: {question.answers.map((answer) => <strong key={answer} lang="fr" className="phrase-model">{answer}</strong>)}</p>
            <p className="phrase-rule"><span aria-hidden="true">📘 </span>{question.rule}</p>
            <p>உங்கள் வாக்கியம் இதே பொருளுடன் சரியாக இருக்கிறதா?</p>
            <div className="phrase-actions">
              <button type="button" className="secondary-button" onClick={() => onNext('correct')}>✓ ஆம், சரி</button>
              <button type="button" className="secondary-button" onClick={() => onNext('wrong')}>✗ இல்லை</button>
            </div>
          </div>
        </div>
      )}

      {check && check.result !== 'unchecked' ? (
        <button type="button" className="primary-button cta-button next-button" onClick={() => onNext(check.result)}>அடுத்தது →</button>
      ) : !check && (
        <div className="phrase-actions">
          {!isChoice && !isTyping && picked.length > 0 && (
            <button type="button" className="secondary-button" onClick={() => setPicked([])}>↺ அழி</button>
          )}
          <button type="button" className="primary-button" disabled={!ready || pending || (mustUseAll && picked.length !== chips.length)} onClick={verify}>சரிபார்</button>
        </div>
      )}
    </div>
  );
}

export default PhraseQuestion;
