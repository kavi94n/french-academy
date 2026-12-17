import { Link, useParams } from 'react-router-dom';
import EasyReadingToggle from '../components/EasyReadingToggle';
import ReportError from '../components/ReportError';
import SpeakableText from '../components/SpeakableText';
import SpeakButton from '../components/SpeakButton';
import TamilText from '../components/TamilText';
import TOPICS from '../data/culture';
import NotFound from './NotFound';

// Culture et vie quotidienne en France : la liste (/culture) et un thème (/culture/:topicId).
function Culture() {
  const { topicId } = useParams();
  if (!topicId) return <TopicList />;
  const topic = TOPICS.find((item) => item.id === topicId);
  return topic ? <TopicView key={topic.id} topic={topic} /> : <NotFound />;
}

function TopicList() {
  return (
    <section className="section culture-page">
      <div className="section-heading">
        <span>பிரான்சில் வாழ்க்கை</span>
        <h2>🇫🇷 பிரெஞ்சுப் பண்பாடு</h2>
        <p>பிரான்சில் அன்றாட வாழ்க்கை: பழக்கங்கள், பண்டிகைகள், அலுவலகங்கள், உடல்நலம், வேலை — தமிழ் வாழ்க்கையுடன் ஒப்பிட்டு, பயனுள்ள வாக்கியங்களுடன்.</p>
      </div>
      <ul className="story-cards">
        {TOPICS.map((topic) => (
          <li key={topic.id}>
            <Link to={`/culture/${topic.id}`} className="story-card">
              <span className="story-emoji" aria-hidden="true">{topic.emoji}</span>
              <strong>{topic.title.ta}</strong>
              <span lang="fr">{topic.title.fr}</span>
              <small>{topic.phrases.length} பயனுள்ள வாக்கியங்கள்</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TopicView({ topic }) {
  const index = TOPICS.indexOf(topic);
  const next = TOPICS[index + 1];
  return (
    <article className="section culture-topic">
      <Link to="/culture" className="back-link">← எல்லாத் தலைப்புகளும்</Link>
      <header className="lesson-header">
        <span className="lesson-cover" aria-hidden="true">{topic.emoji}</span>
        <h1>{topic.title.ta}</h1>
        <h2 lang="fr">{topic.title.fr}</h2>
        <div className="lesson-tools">
          <EasyReadingToggle />
        </div>
      </header>

      <section className="lesson-block">
        <h3>📖 தெரிந்துகொள்ளுங்கள்</h3>
        {topic.text.map((paragraph) => <TamilText key={paragraph} text={paragraph} />)}
        {topic.link && (
          <p>
            🔗 <a href={topic.link.href} target="_blank" rel="noopener noreferrer">{topic.link.label}</a>
          </p>
        )}
      </section>

      <section className="lesson-block lesson-comparison">
        <h3>⚖️ நம் வாழ்க்கையுடன் ஒப்பீடு</h3>
        <TamilText text={topic.compare} />
      </section>

      <section className="lesson-block lesson-examples">
        <h3>💬 பயனுள்ள வாக்கியங்கள்</h3>
        <ul className="vocab-list">
          {topic.phrases.map((phrase) => (
            <li key={phrase.fr}>
              <SpeakButton text={phrase.fr} />
              <SpeakableText text={phrase.fr} className="vocab-fr" />
              <span className="vocab-ta">{phrase.ta}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="lesson-block story-note">
        <h3>💡 உங்களுக்குத் தெரியுமா?</h3>
        <TamilText text={topic.fact} />
      </section>

      <div className="report-error-row">
        <ReportError excerpt={topic.title.fr} />
      </div>

      {next && (
        <Link to={`/culture/${next.id}`} className="primary-button cta-button next-button story-next">
          அடுத்த தலைப்பு: {next.title.ta} →
        </Link>
      )}
    </article>
  );
}

export default Culture;
