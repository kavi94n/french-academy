import SpeakableText from '../SpeakableText';
import SpeakButton from '../SpeakButton';
import TamilText from '../TamilText';
import { isPublished, lessonStatus, STATUS_LABELS } from '../../lib/content-status';

// Rubriques du format complet (data/enrichments/<niveau>.js). Chaque rubrique n'apparaît que si la
// leçon la contient : les leçons non encore enrichies s'affichent comme avant.

// Mention de relecture (circuit brouillon → relu → validé → publié, voir data/review-status.js) :
// absente seulement pour une leçon publiée.
export function DraftNotice({ lesson, level }) {
  const status = lessonStatus(level ?? '', lesson);
  if (isPublished(status)) return null;
  if (status === 'brouillon') {
    return (
      <p className="draft-notice" role="note">
        📝 வரைவுப் பாடம்: தமிழ் ஆசிரியரின் சரிபார்ப்புக்குக் காத்திருக்கிறது.
      </p>
    );
  }
  return (
    <p className="draft-notice" role="note">
      🔎 சரிபார்ப்பு நடைபெறுகிறது ({STATUS_LABELS[status].ta} · <span lang="fr">{STATUS_LABELS[status].fr}</span>): விரைவில் வெளியிடப்படும்.
    </p>
  );
}

export function Objectives({ lesson }) {
  if (!lesson.objectives?.length) return null;
  return (
    <section className="lesson-block lesson-objectives">
      <h3>🎯 இந்தப் பாடத்தின் நோக்கங்கள்</h3>
      <ul>{lesson.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

export function Details({ lesson }) {
  if (!lesson.details?.length) return null;
  return (
    <section className="lesson-block lesson-details">
      <h3>📚 விரிவான விளக்கம்</h3>
      {lesson.details.map((part) => (
        <div key={part.title}>
          <h4>{part.title}</h4>
          <TamilText text={part.ta} />
        </div>
      ))}
    </section>
  );
}

export function RulesAndFormation({ lesson }) {
  if (!lesson.rules?.length && !lesson.formation?.length) return null;
  return (
    <section className="lesson-block lesson-rules">
      {lesson.rules?.length > 0 && (
        <>
          <h3>📏 விதிகளும் அமைப்புகளும்</h3>
          <ul className="rule-list">
            {lesson.rules.map((rule) => (
              <li key={rule.fr}>
                <strong lang="fr">{rule.fr}</strong> <SpeakButton text={rule.fr} />
                <small>{rule.ta}</small>
              </li>
            ))}
          </ul>
        </>
      )}
      {lesson.formation?.length > 0 && (
        <>
          <h4>🧱 வாக்கிய அமைப்பு</h4>
          <ul className="rule-list">
            {lesson.formation.map((item) => (
              <li key={item.pattern}>
                <code lang="fr">{item.pattern}</code>
                <small>{item.ta}</small>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export function Examples({ lesson }) {
  if (!lesson.examples?.length) return null;
  return (
    <section className="lesson-block lesson-examples">
      <h3>💬 எடுத்துக்காட்டுகள்</h3>
      <ul className="vocab-list">
        {lesson.examples.map((example) => (
          <li key={example.fr}>
            <SpeakButton text={example.fr} />
            <SpeakableText text={example.fr} className="vocab-fr" />
            <span className="vocab-ta">{example.ta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Comparison({ lesson }) {
  if (!lesson.comparison) return null;
  return (
    <section className="lesson-block lesson-comparison">
      <h3>⚖️ ஒத்த கருத்துகளுடன் ஒப்பீடு</h3>
      <p>{lesson.comparison.ta}</p>
      {lesson.comparison.items?.length > 0 && (
        <ul className="rule-list">
          {lesson.comparison.items.map((item) => (
            <li key={item.fr}>
              <strong lang="fr">{item.fr}</strong>
              <small>{item.ta}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Summary({ lesson }) {
  if (!lesson.summary?.length) return null;
  return (
    <section className="lesson-block lesson-summary">
      <h3>📌 சுருக்கம்</h3>
      <ul>{lesson.summary.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

export function ConversationTips({ lesson }) {
  if (!lesson.conversationTips?.length) return null;
  return (
    <section className="lesson-block lesson-tips">
      <h3>🗨️ உண்மையான உரையாடலில் பயன்படுத்த</h3>
      <ul className="vocab-list">
        {lesson.conversationTips.map((tip) => (
          <li key={tip.fr}>
            <SpeakButton text={tip.fr} />
            <SpeakableText text={tip.fr} className="vocab-fr" />
            <span className="vocab-ta">{tip.ta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
