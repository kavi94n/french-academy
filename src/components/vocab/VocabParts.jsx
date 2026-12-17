import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { ExerciseProgress } from '../practice/ExerciseFeedback';
import SaveStatus from '../skills/SaveStatus';
import VocabQuestion from './VocabQuestion';
import { headline, POS, VOCAB_PASS, withArticle } from '../../lib/vocab';
import { WORD_STATUS as STATUS } from '../../lib/vocab-progress';

// Fiche d'un mot : image, article, genre, pluriel, phonétique, tamoul, audio, exemple traduit.
export function VocabWordCard({ word, status, level }) {
  const nature = POS[word.pos] ?? POS.x;
  return (
    <li className="lexique-card vocab-card">
      <span className="lexique-img" aria-hidden="true">{word.img ?? '📝'}</span>
      <div className="vocab-card-body">
        <p className="vocab-headword">
          <strong lang="fr">{headline(word)}</strong> <SpeakButton text={withArticle(word.fr, word.article)} level={level} />
          {status && <span className={`vocab-status ${status}`}>{STATUS[status].icon} {STATUS[status].ta}</span>}
        </p>
        <p className="vocab-ta">{word.ta}</p>
        <p className="hint">
          {word.ipa && <span lang="fr" className="vocab-ipa">/{word.ipa}/</span>}
          {' · '}{nature.ta} <span lang="fr">({word.pluralOnly ? `${nature.fr}, pluriel` : nature.fr})</span>
          {word.plural && <> · பன்மை: <span lang="fr">{withArticle(word.plural, 'les')}</span></>}
        </p>
        <p className="vocab-example">
          <span lang="fr">{word.ex.fr}</span> <SpeakButton text={word.ex.fr} level={level} />
          <br /><span className="hint">{word.ex.ta}</span>
        </p>
      </div>
    </li>
  );
}

// Séance d'exercices : une question par mot ; chaque réponse est enregistrée (record), puis le score
// de la séance (onFinish). Fin : score, mots à revoir, recommencer.
export function VocabSession({ questions, record, onFinish, saveState, onRestart, children }) {
  const [answers, setAnswers] = useState([]);
  const done = answers.length >= questions.length;
  const score = answers.filter(Boolean).length;

  function next(right) {
    record(questions[answers.length].key, right);
    const all = [...answers, right];
    setAnswers(all);
    if (all.length === questions.length) onFinish(all.filter(Boolean).length, all.length);
  }

  if (done) {
    const missed = questions.filter((_, index) => !answers[index]);
    return (
      <div className="practice-done vocab-done" role="status">
        <h2>🎉 மதிப்பெண்: {score} / {questions.length}</h2>
        <SaveStatus result={{ score, total: questions.length }} pass={VOCAB_PASS} saveState={saveState} />
        {missed.length > 0 && (
          <>
            <p>🔁 இந்தச் சொற்கள் 10 நிமிடங்களில் மீண்டும் வரும் (மீள்பார்வை):</p>
            <ul className="vocab-missed">
              {missed.map((question) => (
                <li key={question.key}><strong lang="fr">{headline(question.word)}</strong> = {question.word.ta}</li>
              ))}
            </ul>
          </>
        )}
        <div className="practice-done-actions">
          <button type="button" className="secondary-button" onClick={onRestart}><span aria-hidden="true">🔁 </span>புதிய சுற்று</button>
          {children}
        </div>
      </div>
    );
  }

  return (
    <>
      <ExerciseProgress value={answers.length} total={questions.length} />
      <VocabQuestion key={answers.length} question={questions[answers.length]} onNext={next} />
    </>
  );
}
