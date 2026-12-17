import { Link, useNavigate } from 'react-router-dom';
import EasyReadingToggle from '../components/EasyReadingToggle';
import { resetWelcome } from '../lib/welcome';

// Guide d'utilisation pour les débutants complets : chaque bouton important montré tel qu'il apparaît,
// avec une explication courte en tamoul. Les exemples sont des images non cliquables (aria-hidden).
const SECTIONS = [
  {
    id: 'niveau',
    icon: '📚',
    title: 'நிலையைத் தேர்ந்தெடுப்பது',
    points: [
      'பாடங்கள் பக்கத்தில் A1, A2, B1, B2 என நான்கு அட்டைகள் உள்ளன. ஒரு அட்டையை ஒருமுறை அழுத்தினால் அந்த நிலை திறக்கும்.',
      'புதிதாகத் தொடங்குபவர்கள் A1-இலிருந்து தொடங்குங்கள்.',
      'நிலை தெரியவில்லையா? « 🤔 என் நிலை தெரியவில்லை » பொத்தானை அழுத்தி 3 கேள்விகளுக்குப் பதில் சொல்லுங்கள்.'
    ],
    sample: <span className="card-cta">தொடங்குங்கள் →</span>
  },
  {
    id: 'lecon',
    icon: '🎯',
    title: 'ஒரு பாடத்தைச் செய்வது',
    points: [
      'ஒவ்வொரு பாடத்திலும் 4 படிகள்: 1. கற்போம், 2. சொற்கள், 3. பயிற்சி, 4. வினாடி வினா.',
      'மேலே உள்ள படிகளின் பட்டை நீங்கள் எங்கே இருக்கிறீர்கள் என்று காட்டும். ஒரு படியை அழுத்தினால் அங்கே செல்லலாம்.',
      'ஒவ்வொரு படியின் கீழும் உள்ள பச்சைப் பொத்தான் அடுத்த படிக்குக் கொண்டு செல்லும்.'
    ],
    sample: <span className="primary-button cta-button">அடுத்த படி: சொற்கள் →</span>
  },
  {
    id: 'exercices',
    icon: '✅',
    title: 'பயிற்சிகளும் வண்ணங்களும்',
    points: [
      'ஒரு பயிற்சி வகையை (அட்டைகள், பொருத்துக, கேட்டு அறிக…) ஒருமுறை அழுத்தினால் அது தொடங்கும்.',
      'ஒவ்வொரு பதிலுக்குப் பிறகும் ஒரு வண்ணச் செய்தி வரும்: பச்சை = சரி, மஞ்சள் = கிட்டத்தட்ட சரி (உச்சரிப்புக் குறி மட்டும்), ஆரஞ்சு = மீண்டும் பார்க்க வேண்டியது.',
      'தவறு செய்தால் பயப்பட வேண்டாம்: சரியான விடை காட்டப்படும், மீண்டும் முயலலாம்.'
    ],
    sample: (
      <span className="help-samples">
        <span className="exercise-feedback correct"><span className="exercise-feedback-icon">🎉</span><span>✓ சரி!</span></span>
        <span className="exercise-feedback almost"><span className="exercise-feedback-icon">💡</span><span>≈ கிட்டத்தட்ட சரி</span></span>
        <span className="exercise-feedback wrong"><span className="exercise-feedback-icon">🔁</span><span>✗ சரியான விடை: …</span></span>
      </span>
    )
  },
  {
    id: 'ecouter',
    icon: '🔊',
    title: 'பிரெஞ்சைக் கேட்பது',
    points: [
      '🔊 பொத்தானை அழுத்தினால் பிரெஞ்சு வாக்கியம் படிக்கப்படும். மீண்டும் அழுத்தினால் நிற்கும்.',
      '« மெதுவாக » முறையைத் தேர்ந்தெடுத்தால் தெளிவாக, மெதுவாகக் கேட்கலாம்.',
      'குரல் கேட்கவில்லை என்றால் கைபேசியின் ஒலி அளவைச் சரிபாருங்கள், பிறகு குரல் சோதனைப் பக்கத்தைத் திறவுங்கள்.'
    ],
    link: { to: '/voix', label: '🔊 குரலைச் சோதிக்க' }
  },
  {
    id: 'tuteur',
    icon: '🎙️',
    title: 'AI ஆசிரியர்',
    points: [
      'AI ஆசிரியர் உங்களுடன் பிரெஞ்சில் பேசுவார்; இலக்கண விளக்கங்கள் தமிழில் வரும்.',
      'உங்கள் நிலைக்கு (A1 முதல் B2 வரை) ஏற்றபடி எளிய அல்லது கடினமான சொற்களைப் பயன்படுத்துவார்.',
      'ஆசிரியரைப் பயன்படுத்தக் கணக்கில் உள்நுழைய வேண்டும்.'
    ],
    link: { to: '/tuteur', label: '🎙️ AI ஆசிரியர்' }
  },
  {
    id: 'telephone',
    icon: '📱',
    title: 'கைபேசியில்',
    points: [
      'திரையின் கீழே 5 பொத்தான்கள் எப்போதும் இருக்கும்: முகப்பு, பாடங்கள், தொடர், முன்னேற்றம், ஆசிரியர்.',
      'நடுவில் உள்ள பச்சை « ▶ தொடர் » பொத்தான் நீங்கள் நிறுத்திய பாடத்திற்கே நேரடியாகக் கொண்டு செல்லும்.',
      'மற்ற பக்கங்களுக்கு மேலே உள்ள ☰ பொத்தானை அழுத்துங்கள்.'
    ]
  },
  {
    id: 'compte',
    icon: '👤',
    title: 'கணக்கும் முன்னேற்றமும்',
    points: [
      'கணக்கு உருவாக்கினால் உங்கள் முன்னேற்றம் சேமிக்கப்படும்.',
      'கணினியிலோ கைபேசியிலோ — எதில் உள்நுழைந்தாலும் அதே முன்னேற்றம் கிடைக்கும்.',
      '« முன்னேற்றம் » பக்கத்தில் முடித்த பாடங்களும் மதிப்பெண்களும் தெரியும்.'
    ],
    link: { to: '/inscription', label: 'இலவசமாகப் பதிவு செய்ய' }
  }
];

const FAQ = [
  { q: 'பணம் செலுத்த வேண்டுமா?', a: 'சந்தா பக்கத்தில் தற்போதைய இலவச அணுகல் விவரங்கள் உள்ளன. அனுமதியின்றி எந்தக் கட்டணமும் எடுக்கப்படாது.', to: '/abonnement', label: 'சந்தா' },
  { q: 'தவறாக ஒரு பாடத்தைத் திறந்துவிட்டேன், என்ன செய்வது?', a: 'கீழே உள்ள « பாடங்கள் » பொத்தானை அழுத்தி வேறு பாடத்தைத் தேர்ந்தெடுங்கள். எதுவும் இழக்கப்படாது.' },
  { q: 'மாதிரித் தேர்வுகள் அதிகாரப்பூர்வ DELF தேர்வுகளா?', a: 'இல்லை. அவை DELF வடிவத்தைப் போன்ற பயிற்சித் தேர்வுகள் மட்டுமே; நாங்களே உருவாக்கியவை.' },
  { q: 'என் உச்சரிப்பை மதிப்பெண் போட்டுச் சொல்லுமா?', a: 'இல்லை. உலாவி என்ன புரிந்துகொண்டது என்பதைக் காட்டி, ஒலிகளுக்கான ஆலோசனைகளைத் தரும். அது உச்சரிப்பு மதிப்பெண் அல்ல.' }
];

function Help() {
  const navigate = useNavigate();

  function showWelcome() {
    resetWelcome();
    navigate('/');
  }

  return (
    <section className="help section">
      <div className="section-heading">
        <span>உதவி</span>
        <h2>❓ எப்படிப் பயன்படுத்துவது?</h2>
        <p>பிரெஞ்சு அகாடமியை எளிதாகப் பயன்படுத்த ஒரு சிறு வழிகாட்டி.</p>
      </div>

      <div className="lesson-block help-easy-reading">
        <p>படிப்பது கடினமாக இருக்கிறதா? இந்த முறையில் எழுத்துகள் இடைவெளியுடன் தெரியும், படிக்கும் வரி வண்ணத்தில் காட்டப்படும், தமிழ் விளக்கங்களையும் கேட்கலாம்.</p>
        <EasyReadingToggle />
      </div>

      <nav className="help-index" aria-label="வழிகாட்டியின் பகுதிகள்">
        {SECTIONS.map((section) => (
          <a key={section.id} href={`#aide-${section.id}`} className="help-chip">
            <span aria-hidden="true">{section.icon}</span> {section.title}
          </a>
        ))}
      </nav>

      {SECTIONS.map((section, index) => (
        <article key={section.id} id={`aide-${section.id}`} className="help-card lesson-block">
          <h3>
            <span className="lesson-step-number" aria-hidden="true">{index + 1}</span>{' '}
            <span aria-hidden="true">{section.icon}</span> {section.title}
          </h3>
          <ul className="help-points">
            {section.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          {section.sample && (
            <div className="help-sample">
              <p className="hint small">இப்படித் தெரியும்:</p>
              <div aria-hidden="true" className="help-sample-box">{section.sample}</div>
            </div>
          )}
          {section.link && <Link to={section.link.to} className="secondary-button">{section.link.label} →</Link>}
        </article>
      ))}

      <article className="help-card lesson-block" id="aide-questions">
        <h3>💬 அடிக்கடி கேட்கப்படும் கேள்விகள்</h3>
        {FAQ.map((item) => (
          <details key={item.q} className="help-faq">
            <summary>{item.q}</summary>
            <p>{item.a} {item.to && <Link to={item.to}>{item.label} →</Link>}</p>
          </details>
        ))}
      </article>

      <div className="help-actions">
        <Link to="/cours/A1/1" className="primary-button cta-button">▶ முதல் பாடத்தைத் தொடங்குங்கள்</Link>
        <button type="button" className="secondary-button" onClick={showWelcome}>👋 வரவேற்பு வழிகாட்டியை மீண்டும் காட்டு</button>
      </div>
    </section>
  );
}

export default Help;
