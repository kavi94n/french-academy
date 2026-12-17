import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { ExerciseFeedback } from '../practice/ExerciseFeedback';
import { joinWords } from '../../lib/phrases';
import { EXERCISES, headline, isRight, withArticle } from '../../lib/vocab';

// Consigne affichée au-dessus de la question.
function Prompt({ question }) {
  const { type, prompt, word } = question;
  if (type === 'translate') {
    return <p className="vocab-prompt"><span lang="fr">{prompt}</span> <SpeakButton text={prompt} /></p>;
  }
  if (type === 'image') return <p className="vocab-prompt vocab-image" role="img" aria-label="படம்">{prompt}</p>;
  if (type === 'article' || type === 'plural') {
    return <p className="vocab-prompt" lang="fr">{prompt} <span className="hint" lang="ta">({word.ta})</span></p>;
  }
  if (type === 'complete') {
    return (
      <>
        <p className="vocab-prompt vocab-sentence" lang="fr">{prompt}</p>
        <p className="hint">{question.hint}</p>
      </>
    );
  }
  if (type === 'definition') return <p className="vocab-prompt vocab-sentence" lang="fr">« {prompt} »</p>;
  return <p className="vocab-prompt">{prompt}</p>; // reverse, build : tamoul
}

// Une question de vocabulaire : choisir (ou construire), vérifier, voir la fiche du mot, continuer.
function VocabQuestion({ question, onNext }) {
  const [given, setGiven] = useState(null);
  const [picked, setPicked] = useState([]);
  const [checked, setChecked] = useState(false);
  const { type, word } = question;
  const isBuild = type === 'build';
  const chips = isBuild ? question.words.map((text, id) => ({ id, text })) : [];
  const answer = isBuild ? picked.map((id) => chips[id].text) : given;
  const right = checked && isRight(question, answer);

  return (
    <div className="vocab-question">
      <p className="phrase-type">
        <span className="phrase-type-name">{EXERCISES[type].ta}</span> <span lang="fr" className="hint">({EXERCISES[type].fr})</span>
      </p>
      <Prompt question={question} />

      {!isBuild && (
        <div className="phrase-options vocab-options" role="group" aria-label="தேர்வுகள்">
          {question.options.map((option) => {
            const state = checked ? (option === question.answer ? ' right' : option === given ? ' wrong' : '') : given === option ? ' placed' : '';
            return (
              <button key={option} type="button" className={`word-chip${state}`} disabled={checked} aria-pressed={given === option}
                lang={type === 'translate' ? 'ta' : 'fr'} onClick={() => setGiven(option)}>
                {option}
              </button>
            );
          })}
        </div>
      )}

      {isBuild && (
        <>
          <div className="ordering-answer" aria-label="உங்கள் வாக்கியம்" aria-live="polite">
            {picked.length === 0 && <span className="hint">…</span>}
            {picked.map((id) => (
              <button key={id} type="button" lang="fr" className="word-chip placed" disabled={checked}
                onClick={() => setPicked(picked.filter((p) => p !== id))}>{chips[id].text}</button>
            ))}
          </div>
          <div className="ordering-bank" role="group" aria-label="சொற்கள்">
            {chips.filter((chip) => !picked.includes(chip.id)).map((chip) => (
              <button key={chip.id} type="button" lang="fr" className="word-chip" disabled={checked}
                onClick={() => setPicked([...picked, chip.id])}>{chip.text}</button>
            ))}
          </div>
        </>
      )}

      {checked && (
        <ExerciseFeedback outcome={right ? 'correct' : 'wrong'}>
          <p>
            {right ? '✓ சரி! ' : '✗ சரியான விடை: '}
            <strong lang={type === 'translate' ? 'ta' : 'fr'}>{isBuild ? question.answer : question.answer}</strong>
            {!right && isBuild && <span className="hint"> (நீங்கள்: <span lang="fr">{joinWords(answer)}</span>)</span>}
          </p>
          <p className="vocab-recap">
            <strong lang="fr">{headline(word)}</strong> <SpeakButton text={withArticle(word.fr, word.article)} /> = {word.ta}
            {word.plural && <span className="hint" lang="fr"> · பன்மை: {withArticle(word.plural, 'les')}</span>}
          </p>
          <p className="hint"><span lang="fr">{word.ex.fr}</span> — {word.ex.ta}</p>
        </ExerciseFeedback>
      )}

      {checked ? (
        <button type="button" className="primary-button cta-button next-button" onClick={() => onNext(right)}>அடுத்தது →</button>
      ) : (
        <div className="phrase-actions">
          {isBuild && picked.length > 0 && <button type="button" className="secondary-button" onClick={() => setPicked([])}>↺ அழி</button>}
          <button type="button" className="primary-button" onClick={() => setChecked(true)}
            disabled={isBuild ? picked.length !== chips.length : given === null}>சரிபார்</button>
        </div>
      )}
    </div>
  );
}

export default VocabQuestion;
