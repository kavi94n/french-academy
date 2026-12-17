// B2 – Vocabulaire (programme topics not covered by the original lessons).

export default [
  {
    id: 30,
    cover: '🏛️',
    title: 'அரசியலும் நிறுவனங்களும்',
    french: 'Politique et institutions',
    description: 'பிரெஞ்சு அரசியல் அமைப்பு, தேர்தல்கள், ஜனநாயகம்.',
    explanation: [
      'பிரான்ஸ் ஒரு குடியரசு (la Ve République): le président de la République (ஜனாதிபதி — 5 ஆண்டு), le Premier ministre, le gouvernement, le Parlement = l’Assemblée nationale + le Sénat.',
      'தேர்தல்கள்: une élection, un scrutin (வாக்கெடுப்பு), un candidat, une campagne électorale, le suffrage universel, s’abstenir (வாக்களிக்காமல் இருத்தல்), un référendum.',
      'விவாதத்துக்கு: la démocratie, la laïcité (மதச்சார்பின்மை), une réforme, adopter / voter une loi, la majorité / l’opposition.'
    ],
    vocabulary: [
      { emoji: '🗳️', fr: 'une élection présidentielle', ta: 'ஜனாதிபதித் தேர்தல்' },
      { emoji: '🏛️', fr: 'l’Assemblée nationale', ta: 'தேசிய சட்டமன்றம்' },
      { emoji: '📜', fr: 'adopter une loi', ta: 'சட்டம் இயற்றுதல்' },
      { emoji: '🙅', fr: 's’abstenir', ta: 'வாக்களிக்காமல் விலகுதல்' },
      { emoji: '⚖️', fr: 'la laïcité', ta: 'மதச்சார்பின்மை' },
      { emoji: '🔄', fr: 'une réforme', ta: 'சீர்திருத்தம்' },
      { emoji: '🎙️', fr: 'une campagne électorale', ta: 'தேர்தல் பிரச்சாரம்' },
      { emoji: '🤝', fr: 'la majorité / l’opposition', ta: 'பெரும்பான்மை / எதிர்க்கட்சி' }
    ],
    quiz: [
      { question: '"la laïcité" —', options: ['மதச்சார்பின்மை', 'சட்டம்', 'வரி'], answer: 0 },
      { fr: '« s’abstenir » (à une élection) —', question: '"s’abstenir" (தேர்தலில்) —', options: ['வாக்களித்தல்', 'வாக்களிக்காமல் இருத்தல்', 'போட்டியிடுதல்'], answer: 1 },
      { fr: 'La durée du mandat du président français —', question: 'பிரெஞ்சு ஜனாதிபதி பதவிக்காலம் —', options: ['4 ஆண்டுகள்', '5 ஆண்டுகள்', '7 ஆண்டுகள்'], answer: 1 }
    ]
  },
  {
    id: 31,
    cover: '🌐',
    title: 'பொருளாதாரமும் உலகமயமாக்கலும்',
    french: 'Économie et mondialisation',
    description: 'உலக வர்த்தகம், பன்னாட்டு நிறுவனங்கள், நன்மை தீமைகள்.',
    explanation: [
      'சொற்கள்: la mondialisation, le commerce international, une multinationale, les échanges, l’exportation / l’importation, la délocalisation (உற்பத்தியை வெளிநாட்டுக்கு மாற்றுதல்).',
      'பொருளாதாரக் குறியீடுகள்: le PIB (மொத்த உள்நாட்டு உற்பத்தி), la croissance, la récession, le taux de chômage, la dette publique (பொதுக் கடன்).',
      'விவாதம்: "D’un côté, la mondialisation favorise les échanges ; de l’autre, elle accroît les inégalités." (accroître = அதிகரித்தல்)'
    ],
    vocabulary: [
      { emoji: '🌐', fr: 'la mondialisation', ta: 'உலகமயமாக்கல்' },
      { emoji: '🏢', fr: 'une multinationale', ta: 'பன்னாட்டு நிறுவனம்' },
      { emoji: '🚢', fr: 'l’exportation', ta: 'ஏற்றுமதி' },
      { emoji: '🏭', fr: 'la délocalisation', ta: 'உற்பத்தி இடமாற்றம்' },
      { emoji: '📊', fr: 'le PIB', ta: 'மொத்த உள்நாட்டு உற்பத்தி' },
      { emoji: '📉', fr: 'la récession', ta: 'பொருளாதார மந்தநிலை' },
      { emoji: '💳', fr: 'la dette publique', ta: 'பொதுக் கடன்' },
      { emoji: '⚖️', fr: 'accroître les inégalités', ta: 'சமத்துவமின்மையை அதிகரித்தல்' }
    ],
    quiz: [
      { question: '"la délocalisation" —', options: ['உற்பத்தியை வெளிநாட்டுக்கு மாற்றுதல்', 'வீடு மாற்றம்', 'ஏற்றுமதி'], answer: 0 },
      { question: '"le PIB" =', options: ['மொத்த உள்நாட்டு உற்பத்தி', 'வரி', 'பணவீக்கம்'], answer: 0 },
      { question: '"accroître" —', options: ['குறைத்தல்', 'அதிகரித்தல்', 'நிறுத்துதல்'], answer: 1 }
    ]
  },
  {
    id: 32,
    cover: '🔬',
    title: 'அறிவியலும் கண்டுபிடிப்புகளும்',
    french: 'Sciences et innovations',
    description: 'ஆராய்ச்சி, கண்டுபிடிப்பு, அறிவியல் முன்னேற்றம்.',
    explanation: [
      'ஆராய்ச்சி: la recherche, un chercheur / une chercheuse, un laboratoire, une expérience (சோதனை — அனுபவமும் கூட!), une hypothèse, des résultats.',
      'கண்டுபிடிப்பு: une découverte (கண்டறிதல் — இருப்பதை) ≠ une invention (புதிதாக உருவாக்குதல்), une innovation, un brevet (காப்புரிமை).',
      'துறைகள்: la médecine, la génétique, l’astronomie, les nanotechnologies, la conquête spatiale (விண்வெளி ஆய்வு). "Grâce aux progrès scientifiques, ..."'
    ],
    vocabulary: [
      { emoji: '🧪', fr: 'mener une expérience', ta: 'சோதனை நடத்துதல்' },
      { emoji: '👩‍🔬', fr: 'une chercheuse', ta: 'ஆராய்ச்சியாளர்' },
      { emoji: '💡', fr: 'une découverte', ta: 'கண்டுபிடிப்பு (இருப்பதை)' },
      { emoji: '⚙️', fr: 'une invention', ta: 'புதிய கண்டுபிடிப்பு (உருவாக்கம்)' },
      { emoji: '📄', fr: 'déposer un brevet', ta: 'காப்புரிமை பதிவு செய்தல்' },
      { emoji: '🧬', fr: 'la génétique', ta: 'மரபியல்' },
      { emoji: '🚀', fr: 'la conquête spatiale', ta: 'விண்வெளி ஆய்வு' },
      { emoji: '📈', fr: 'le progrès scientifique', ta: 'அறிவியல் முன்னேற்றம்' }
    ],
    quiz: [
      { fr: 'Une création nouvelle (comme le téléphone) —', question: 'புதிதாக உருவாக்கப்பட்டது (தொலைபேசி போல) —', options: ['une découverte', 'une invention', 'une hypothèse'], answer: 1 },
      { question: '"un brevet" —', options: ['காப்புரிமை', 'சான்றிதழ்', 'ஆய்வகம்'], answer: 0 },
      { question: '"mener une expérience" —', options: ['அனுபவம் பெறுதல் மட்டும்', 'சோதனை நடத்துதல்', 'பயணம் செய்தல்'], answer: 1 }
    ]
  },
  {
    id: 33,
    cover: '🤖',
    title: 'செயற்கை நுண்ணறிவும் டிஜிட்டல் உலகமும்',
    french: 'Intelligence artificielle et numérique',
    description: 'AI இன் சவால்கள், டிஜிட்டல் மாற்றம், நெறிமுறைகள்.',
    explanation: [
      'சொற்கள்: le numérique (எண்ணிமம்), la transformation numérique, l’apprentissage automatique (இயந்திரக் கற்றல்), les mégadonnées (பெருந்தரவு), un modèle de langage.',
      'சவால்கள்: les biais algorithmiques (வழிமுறைச் சார்பு), la protection des données (RGPD), la fracture numérique (டிஜிட்டல் இடைவெளி), la désinformation, l’éthique.',
      'நுணுக்கமான கருத்து: "Si l’IA présente des avantages indéniables, elle soulève néanmoins des questions éthiques." (soulever des questions = கேள்விகளை எழுப்புதல்)'
    ],
    vocabulary: [
      { emoji: '💻', fr: 'le numérique', ta: 'டிஜிட்டல் துறை' },
      { emoji: '🧠', fr: 'l’apprentissage automatique', ta: 'இயந்திரக் கற்றல்' },
      { emoji: '🗃️', fr: 'les mégadonnées', ta: 'பெருந்தரவு' },
      { emoji: '⚖️', fr: 'les biais algorithmiques', ta: 'வழிமுறைச் சார்புகள்' },
      { emoji: '🔐', fr: 'la protection des données', ta: 'தரவுப் பாதுகாப்பு' },
      { emoji: '🌉', fr: 'la fracture numérique', ta: 'டிஜிட்டல் இடைவெளி' },
      { emoji: '❓', fr: 'soulever des questions éthiques', ta: 'நெறிமுறைக் கேள்விகளை எழுப்புதல்' },
      { emoji: '👁️', fr: 'la surveillance de masse', ta: 'பெருமளவிலான கண்காணிப்பு' }
    ],
    quiz: [
      { question: '"la fracture numérique" —', options: ['உடைந்த கணினி', 'டிஜிட்டல் இடைவெளி (வசதியுள்ளோர்/இல்லாதோர்)', 'இணையத் தாக்குதல்'], answer: 1 },
      { question: '"soulever une question" —', options: ['கேள்வியை எழுப்புதல்', 'கேள்விக்குப் பதிலளித்தல்', 'கேள்வியைத் தவிர்த்தல்'], answer: 0 },
      { question: '"l’apprentissage automatique" =', options: ['இயந்திரக் கற்றல்', 'தானியங்கிக் கார்', 'இணைய வகுப்பு'], answer: 0 }
    ]
  },
  {
    id: 34,
    cover: '🧭',
    title: 'நெறிமுறையும் சமூகமும்',
    french: 'Éthique et société',
    description: 'அறம், உரிமைகள், சமூக விவாதங்கள்.',
    explanation: [
      'அடிப்படைச் சொற்கள்: l’éthique, la morale, les valeurs (மதிப்பீடுகள்), le respect, la dignité (கண்ணியம்), la responsabilité, la liberté individuelle.',
      'விவாதத் தலைப்புகள்: la bioéthique, l’euthanasie, l’expérimentation animale (விலங்குச் சோதனை), le clonage, la vie privée.',
      'நுணுக்கமான நிலைப்பாடு: "Il convient de distinguer..." "Cela pose un problème moral." "On ne peut nier que..." (... என்பதை மறுக்க முடியாது)'
    ],
    vocabulary: [
      { emoji: '🧭', fr: 'les valeurs', ta: 'மதிப்பீடுகள்' },
      { emoji: '🙇', fr: 'la dignité humaine', ta: 'மனித கண்ணியம்' },
      { emoji: '🐁', fr: 'l’expérimentation animale', ta: 'விலங்குச் சோதனை' },
      { emoji: '🧬', fr: 'la bioéthique', ta: 'உயிர் நெறிமுறைகள்' },
      { emoji: '🕊️', fr: 'la liberté individuelle', ta: 'தனிமனித சுதந்திரம்' },
      { emoji: '🤔', fr: 'un dilemme moral', ta: 'அறச் சங்கடம்' },
      { emoji: '🚫', fr: 'On ne peut nier que...', ta: '... என்பதை மறுக்க முடியாது' },
      { emoji: '📏', fr: 'fixer des limites', ta: 'வரம்புகளை நிர்ணயித்தல்' }
    ],
    quiz: [
      { question: '"un dilemme moral" —', options: ['அறச் சங்கடம்', 'சட்டப் பிரச்சினை', 'மருத்துவப் பரிசோதனை'], answer: 0 },
      { question: '"la dignité" —', options: ['கண்ணியம்', 'செல்வம்', 'வலிமை'], answer: 0 },
      { question: '"On ne peut nier que..." —', options: ['... என்பதை மறுக்க முடியாது', '... என்பதை ஏற்க முடியாது', '... என்று சொல்ல முடியாது'], answer: 0 }
    ]
  },
  {
    id: 35,
    cover: '🌡️',
    title: 'சுற்றுச்சூழல் சவால்கள்',
    french: 'Enjeux environnementaux',
    description: 'காலநிலை நெருக்கடி, பல்லுயிர், ஆற்றல் மாற்றம்.',
    explanation: [
      'சவால்கள்: la crise climatique, la biodiversité (பல்லுயிர்ப் பெருக்கம்), l’extinction des espèces, l’épuisement des ressources (வள அழிவு), la montée des eaux (கடல் மட்ட உயர்வு).',
      'தீர்வுகள்: la transition énergétique (ஆற்றல் மாற்றம்), la neutralité carbone, l’économie circulaire (சுழற்சிப் பொருளாதாரம்), la sobriété (மிதமான நுகர்வு).',
      'நுணுக்கம்: "un enjeu" = முக்கியமான சவால் / பணயம். "Les enjeux sont considérables." "Il est urgent d’agir."'
    ],
    vocabulary: [
      { emoji: '🦋', fr: 'la biodiversité', ta: 'பல்லுயிர்ப் பெருக்கம்' },
      { emoji: '🐼', fr: 'les espèces menacées', ta: 'அழியும் நிலையிலுள்ள இனங்கள்' },
      { emoji: '🌊', fr: 'la montée des eaux', ta: 'கடல் மட்ட உயர்வு' },
      { emoji: '🔋', fr: 'la transition énergétique', ta: 'ஆற்றல் மாற்றம்' },
      { emoji: '⚖️', fr: 'la neutralité carbone', ta: 'கார்பன் சமநிலை' },
      { emoji: '🔁', fr: 'l’économie circulaire', ta: 'சுழற்சிப் பொருளாதாரம்' },
      { emoji: '⛏️', fr: 'l’épuisement des ressources', ta: 'வள அழிவு' },
      { emoji: '🎯', fr: 'un enjeu majeur', ta: 'முக்கியச் சவால்' }
    ],
    quiz: [
      { question: '"un enjeu" —', options: ['விளையாட்டு', 'முக்கியச் சவால் / பணயம்', 'தீர்வு'], answer: 1 },
      { question: '"la montée des eaux" —', options: ['கடல் மட்ட உயர்வு', 'மலை ஏற்றம்', 'மழைப்பொழிவு'], answer: 0 },
      { question: '"l’économie circulaire" —', options: ['சுழற்சிப் பொருளாதாரம்', 'உலகப் பொருளாதாரம்', 'நாணயச் சுழற்சி'], answer: 0 }
    ]
  },
  {
    id: 36,
    cover: '🎓',
    title: 'கல்வியும் சம வாய்ப்பும்',
    french: 'Éducation et égalité des chances',
    description: 'கல்வி அமைப்பு, சமத்துவமின்மை, சீர்திருத்தங்கள்.',
    explanation: [
      'சொற்கள்: l’égalité des chances (சம வாய்ப்பு), la réussite scolaire, l’échec scolaire (கல்வித் தோல்வி), le décrochage scolaire (படிப்பை இடைநிறுத்துதல்), l’ascenseur social (சமூக முன்னேற்ற ஏணி).',
      'பிரச்சினைகள்: les inégalités sociales, le milieu socio-économique, l’accès à l’enseignement supérieur, les frais de scolarité (கல்விக் கட்டணம்).',
      'கொள்கைகள்: l’école gratuite et obligatoire, les bourses, l’éducation prioritaire, le soutien scolaire (கூடுதல் வகுப்பு).'
    ],
    vocabulary: [
      { emoji: '⚖️', fr: 'l’égalité des chances', ta: 'சம வாய்ப்பு' },
      { emoji: '🚪', fr: 'le décrochage scolaire', ta: 'படிப்பை இடைநிறுத்துதல்' },
      { emoji: '🛗', fr: 'l’ascenseur social', ta: 'சமூக முன்னேற்ற ஏணி' },
      { emoji: '🏘️', fr: 'le milieu socio-économique', ta: 'சமூகப் பொருளாதாரப் பின்னணி' },
      { emoji: '💶', fr: 'les frais de scolarité', ta: 'கல்விக் கட்டணம்' },
      { emoji: '📚', fr: 'le soutien scolaire', ta: 'கூடுதல் கல்வி உதவி' },
      { emoji: '🎓', fr: 'l’enseignement supérieur', ta: 'உயர்கல்வி' },
      { emoji: '✅', fr: 'la réussite scolaire', ta: 'கல்வி வெற்றி' }
    ],
    quiz: [
      { question: '"le décrochage scolaire" —', options: ['பள்ளிச் சுற்றுலா', 'படிப்பை இடைநிறுத்துதல்', 'தேர்வு முடிவு'], answer: 1 },
      { question: '"l’ascenseur social" —', options: ['கட்டடத்தின் லிஃப்ட்', 'சமூக முன்னேற்ற வாய்ப்பு', 'சமூக ஊடகம்'], answer: 1 },
      { question: '"les frais de scolarité" —', options: ['கல்விக் கட்டணம்', 'பள்ளிச் சீருடை', 'பள்ளி உணவு'], answer: 0 }
    ]
  },
  {
    id: 37,
    cover: '📜',
    title: 'சட்டமும் குடியுரிமையும்',
    french: 'Droit et citoyenneté',
    description: 'உரிமைகள், கடமைகள், குடிமக்கள் பங்கேற்பு.',
    explanation: [
      'சொற்கள்: le droit (சட்டம் / உரிமை), les droits de l’homme, la Constitution, un citoyen, la citoyenneté, la Déclaration des droits de l’homme et du citoyen (1789).',
      'நீதி அமைப்பு: porter plainte, un procès, être jugé, être condamné à (தண்டிக்கப்படுதல்), être acquitté (விடுவிக்கப்படுதல்), faire appel (மேல்முறையீடு).',
      'குடிமக்கள் பங்கேற்பு: le devoir civique, s’engager, la désobéissance civile, une pétition, la liberté d’expression.'
    ],
    vocabulary: [
      { emoji: '📜', fr: 'la Constitution', ta: 'அரசியலமைப்புச் சட்டம்' },
      { emoji: '🧑‍🤝‍🧑', fr: 'la citoyenneté', ta: 'குடியுரிமை' },
      { emoji: '🗣️', fr: 'la liberté d’expression', ta: 'கருத்துச் சுதந்திரம்' },
      { emoji: '⚖️', fr: 'être condamné à une amende', ta: 'அபராதம் விதிக்கப்படுதல்' },
      { emoji: '🕊️', fr: 'être acquitté', ta: 'விடுவிக்கப்படுதல்' },
      { emoji: '🔁', fr: 'faire appel', ta: 'மேல்முறையீடு செய்தல்' },
      { emoji: '✍️', fr: 'signer une pétition', ta: 'மனுவில் கையொப்பமிடுதல்' },
      { emoji: '🗳️', fr: 'le devoir civique', ta: 'குடிமைக் கடமை' }
    ],
    quiz: [
      { question: '"être acquitté" —', options: ['தண்டிக்கப்படுதல்', 'விடுவிக்கப்படுதல்', 'கைது செய்யப்படுதல்'], answer: 1 },
      { fr: '« faire appel » (au tribunal) —', question: '"faire appel" (நீதிமன்றம்) —', options: ['தொலைபேசி அழைப்பு', 'மேல்முறையீடு', 'சாட்சி சொல்லுதல்'], answer: 1 },
      { question: '"la liberté d’expression" —', options: ['கருத்துச் சுதந்திரம்', 'பயணச் சுதந்திரம்', 'மதச் சுதந்திரம்'], answer: 0 }
    ]
  },
  {
    id: 38,
    cover: '🔄',
    title: 'வேலையும் தொழில்முறை மாற்றங்களும்',
    french: 'Travail et transformations professionnelles',
    description: 'தொலைவேலை, தானியக்கம், புதிய தொழில்கள், வேலை-வாழ்க்கை சமநிலை.',
    explanation: [
      'மாற்றங்கள்: le télétravail, le travail hybride, l’automatisation des tâches, l’ubérisation (தளம் சார்ந்த வேலை), les nouveaux métiers, la reconversion professionnelle (தொழில் மாற்றம்).',
      'நலன்: l’équilibre vie professionnelle / vie privée, l’épuisement professionnel ou le burn-out (உழைப்புச் சோர்வு), le droit à la déconnexion (வேலை நேரத்துக்குப் பின் இணைப்பைத் துண்டிக்கும் உரிமை).',
      'தொழில் வாழ்க்கை: un CDI / CDD, un travailleur indépendant (சுயதொழில் செய்பவர்), la précarité (நிலையற்ற வேலை), la retraite (ஓய்வு).'
    ],
    vocabulary: [
      { emoji: '🏠', fr: 'le travail hybride', ta: 'கலப்பு வேலை முறை' },
      { emoji: '🔄', fr: 'la reconversion professionnelle', ta: 'தொழில் மாற்றம்' },
      { emoji: '🔥', fr: 'le burn-out', ta: 'உழைப்புச் சோர்வு' },
      { emoji: '📵', fr: 'le droit à la déconnexion', ta: 'இணைப்பைத் துண்டிக்கும் உரிமை' },
      { emoji: '⚖️', fr: 'l’équilibre vie pro / vie perso', ta: 'வேலை-வாழ்க்கை சமநிலை' },
      { emoji: '🧑‍💻', fr: 'un travailleur indépendant', ta: 'சுயதொழில் செய்பவர்' },
      { emoji: '🌫️', fr: 'la précarité', ta: 'நிலையற்ற வேலை' },
      { emoji: '👴', fr: 'partir à la retraite', ta: 'ஓய்வு பெறுதல்' }
    ],
    quiz: [
      { question: '"la reconversion professionnelle" —', options: ['பதவி உயர்வு', 'தொழில் மாற்றம்', 'ஓய்வு'], answer: 1 },
      { question: '"la précarité" —', options: ['நிலையற்ற தன்மை', 'துல்லியம்', 'பாதுகாப்பு'], answer: 0 },
      { question: '"partir à la retraite" —', options: ['விடுமுறைக்குச் செல்லுதல்', 'ஓய்வு பெறுதல்', 'ராஜினாமா செய்தல்'], answer: 1 }
    ]
  },
  {
    id: 39,
    cover: '🕵️',
    title: 'ஊடகங்களும் தவறான தகவல்களும்',
    french: 'Médias et désinformation',
    description: 'போலிச் செய்திகள், சதிக் கோட்பாடுகள், ஊடகக் கல்வி.',
    explanation: [
      'சொற்கள்: la désinformation (திட்டமிட்ட தவறான தகவல்), une infox (போலிச் செய்தி), une rumeur, la théorie du complot (சதிக் கோட்பாடு), la manipulation.',
      'ஊடகம்: la liberté de la presse, l’indépendance des médias, un journaliste d’investigation, une source fiable (நம்பகமான ஆதாரம்), la vérification des faits (உண்மை சரிபார்ப்பு).',
      'ஊடகக் கல்வி: "l’éducation aux médias", développer son esprit critique (விமர்சனச் சிந்தனை), croiser les sources (பல ஆதாரங்களை ஒப்பிடுதல்).'
    ],
    vocabulary: [
      { emoji: '⚠️', fr: 'une infox', ta: 'போலிச் செய்தி' },
      { emoji: '🗯️', fr: 'une rumeur', ta: 'வதந்தி' },
      { emoji: '🕸️', fr: 'la théorie du complot', ta: 'சதிக் கோட்பாடு' },
      { emoji: '✅', fr: 'une source fiable', ta: 'நம்பகமான ஆதாரம்' },
      { emoji: '🔍', fr: 'vérifier les faits', ta: 'உண்மைகளைச் சரிபார்த்தல்' },
      { emoji: '🔀', fr: 'croiser les sources', ta: 'பல ஆதாரங்களை ஒப்பிடுதல்' },
      { emoji: '🧠', fr: 'l’esprit critique', ta: 'விமர்சனச் சிந்தனை' },
      { emoji: '📰', fr: 'la liberté de la presse', ta: 'பத்திரிகைச் சுதந்திரம்' }
    ],
    quiz: [
      { question: '"une infox" —', options: ['போலிச் செய்தி', 'தகவல் மையம்', 'செய்தித்தாள்'], answer: 0 },
      { question: '"croiser les sources" —', options: ['ஆதாரங்களை நீக்குதல்', 'பல ஆதாரங்களை ஒப்பிடுதல்', 'ஆதாரத்தை மறைத்தல்'], answer: 1 },
      { question: '"une source fiable" —', options: ['நம்பகமான ஆதாரம்', 'பழைய ஆதாரம்', 'ரகசிய ஆதாரம்'], answer: 0 }
    ]
  },
  {
    id: 40,
    cover: '🏰',
    title: 'பண்பாடும் பாரம்பரியமும்',
    french: 'Culture et patrimoine',
    description: 'பாரம்பரியச் சின்னங்கள், அருங்காட்சியகங்கள், பண்பாட்டுப் பாதுகாப்பு.',
    explanation: [
      'சொற்கள்: le patrimoine (பாரம்பரியம்), un monument historique, le patrimoine mondial de l’UNESCO, un site classé, la restauration (புனரமைப்பு).',
      'பண்பாட்டு வாழ்க்கை: un musée, une exposition (கண்காட்சி), un vernissage (கண்காட்சித் திறப்பு), les Journées du patrimoine (செப்டம்பரில் இலவச அனுமதி).',
      'பாதுகாப்பு: préserver, sauvegarder, transmettre aux générations futures, le patrimoine immatériel (தொட்டுணர முடியாத பாரம்பரியம் — மொழி, இசை, சமையல்).'
    ],
    vocabulary: [
      { emoji: '🏛️', fr: 'le patrimoine', ta: 'பாரம்பரியம்' },
      { emoji: '🗿', fr: 'un monument historique', ta: 'வரலாற்றுச் சின்னம்' },
      { emoji: '🌍', fr: 'le patrimoine mondial', ta: 'உலகப் பாரம்பரியம்' },
      { emoji: '🛠️', fr: 'la restauration', ta: 'புனரமைப்பு' },
      { emoji: '🖼️', fr: 'une exposition', ta: 'கண்காட்சி' },
      { emoji: '🛕', fr: 'le temple de Thanjavur', ta: 'தஞ்சைப் பெரிய கோயில்' },
      { emoji: '🎶', fr: 'le patrimoine immatériel', ta: 'தொட்டுணர முடியாத பாரம்பரியம்' },
      { emoji: '🛡️', fr: 'préserver', ta: 'பாதுகாத்தல்' }
    ],
    quiz: [
      { question: '"le patrimoine" —', options: ['பாரம்பரியம்', 'தந்தை', 'நாடு'], answer: 0 },
      { question: '"une exposition" —', options: ['கண்காட்சி', 'விளக்கம்', 'வெடிப்பு'], answer: 0 },
      { fr: 'La cuisine, la musique, la langue —', question: 'சமையல், இசை, மொழி —', options: ['le patrimoine matériel', 'le patrimoine immatériel'], answer: 1 }
    ]
  },
  {
    id: 41,
    cover: '📚',
    title: 'இலக்கியமும் கலைகளும்',
    french: 'Littérature et arts',
    description: 'நூல்கள், கலை வடிவங்கள், விமர்சனம்.',
    explanation: [
      'இலக்கியம்: un roman (நாவல்), une nouvelle (சிறுகதை), un poème / la poésie, une pièce de théâtre, un essai (கட்டுரை நூல்), un auteur, un personnage (கதாபாத்திரம்), l’intrigue (கதைக்கரு).',
      'கலைகள்: la peinture, la sculpture, la photographie, le cinéma (le septième art), une œuvre d’art (கலைப்படைப்பு), un chef-d’œuvre (தலைசிறந்த படைப்பு).',
      'விமர்சனம் செய்ய: "L’intrigue est captivante." "Le style de l’auteur est sobre / lyrique." "Cette œuvre m’a profondément touché."'
    ],
    vocabulary: [
      { emoji: '📕', fr: 'un roman', ta: 'நாவல்' },
      { emoji: '📄', fr: 'une nouvelle', ta: 'சிறுகதை (செய்தி மட்டுமல்ல!)' },
      { emoji: '🎭', fr: 'une pièce de théâtre', ta: 'நாடகம்' },
      { emoji: '🧑‍🎨', fr: 'une œuvre d’art', ta: 'கலைப்படைப்பு' },
      { emoji: '🏆', fr: 'un chef-d’œuvre', ta: 'தலைசிறந்த படைப்பு' },
      { emoji: '🧩', fr: 'l’intrigue', ta: 'கதைக்கரு' },
      { emoji: '👤', fr: 'le personnage principal', ta: 'முக்கியக் கதாபாத்திரம்' },
      { emoji: '🎬', fr: 'le septième art', ta: 'ஏழாவது கலை (சினிமா)' }
    ],
    quiz: [
      { fr: '« une nouvelle » (en littérature) —', question: '"une nouvelle" (இலக்கியம்) —', options: ['சிறுகதை', 'நாவல்', 'கவிதை'], answer: 0 },
      { question: '"un chef-d’œuvre" —', options: ['சமையல்காரரின் உணவு', 'தலைசிறந்த படைப்பு', 'முதல் படைப்பு'], answer: 1 },
      { question: '"le septième art" —', options: ['ஓவியம்', 'சினிமா', 'இசை'], answer: 1 }
    ]
  },
  {
    id: 42,
    cover: '🧠',
    title: 'உளவியலும் நடத்தையும்',
    french: 'Psychologie et comportement',
    description: 'குணநலன்கள், மனநலம், நடத்தைகள்.',
    explanation: [
      'குணநலன்கள்: extraverti / introverti, sûr de soi (தன்னம்பிக்கையுள்ள), timide, susceptible (எளிதில் புண்படும்), têtu (பிடிவாதமான), bienveillant (அன்பான).',
      'மனநலம்: la santé mentale, l’anxiété (கவலை), la dépression, l’estime de soi (சுயமதிப்பு), la résilience (மீண்டெழும் திறன்), consulter un psychologue.',
      'நடத்தை: réagir, se comporter, avoir tendance à (... செய்யும் போக்கு), un trait de caractère, l’influence du groupe.'
    ],
    vocabulary: [
      { emoji: '🗣️', fr: 'extraverti(e) / introverti(e)', ta: 'புறமுகமான / அகமுகமான' },
      { emoji: '💪', fr: 'sûr(e) de soi', ta: 'தன்னம்பிக்கையுள்ள' },
      { emoji: '🫏', fr: 'têtu(e)', ta: 'பிடிவாதமான' },
      { emoji: '🥀', fr: 'susceptible', ta: 'எளிதில் புண்படும்' },
      { emoji: '🪞', fr: 'l’estime de soi', ta: 'சுயமதிப்பு' },
      { emoji: '🌱', fr: 'la résilience', ta: 'மீண்டெழும் திறன்' },
      { emoji: '😟', fr: 'l’anxiété', ta: 'மனப்பதற்றம்' },
      { emoji: '➡️', fr: 'avoir tendance à', ta: '... செய்யும் போக்கு' }
    ],
    quiz: [
      { fr: '« susceptible » (en français) —', question: '"susceptible" (பிரெஞ்சில்) —', options: ['சந்தேகத்துக்குரிய', 'எளிதில் புண்படும்', 'சாத்தியமான'], answer: 1 },
      { question: '"têtu" —', options: ['பிடிவாதமான', 'புத்திசாலி', 'சோம்பலான'], answer: 0 },
      { question: '"la résilience" —', options: ['எதிர்ப்பு', 'மீண்டெழும் திறன்', 'ஓய்வு'], answer: 1 }
    ]
  },
  {
    id: 43,
    cover: '🌏',
    title: 'சர்வதேச உறவுகள்',
    french: 'Relations internationales',
    description: 'ராஜதந்திரம், ஒப்பந்தங்கள், உலக அமைப்புகள்.',
    explanation: [
      'சொற்கள்: la diplomatie, un ambassadeur / une ambassade, un traité (ஒப்பந்தம்), un accord, un sommet (உச்சி மாநாடு), les négociations.',
      'அமைப்புகள்: l’ONU (ஐக்கிய நாடுகள்), l’Union européenne (l’UE), l’OTAN (வட அட்லாண்டிக் ஒப்பந்த அமைப்பு), l’OMS (உலக சுகாதார நிறுவனம்), la Francophonie (பிரெஞ்சு பேசும் நாடுகள் அமைப்பு).',
      'பிரச்சினைகள்: un conflit, des sanctions, les réfugiés, l’aide humanitaire, maintenir la paix, une coopération bilatérale (இருதரப்பு ஒத்துழைப்பு).'
    ],
    vocabulary: [
      { emoji: '🤝', fr: 'la diplomatie', ta: 'ராஜதந்திரம்' },
      { emoji: '🏢', fr: 'une ambassade', ta: 'தூதரகம்' },
      { emoji: '📜', fr: 'signer un traité', ta: 'ஒப்பந்தத்தில் கையொப்பமிடுதல்' },
      { emoji: '🏔️', fr: 'un sommet international', ta: 'சர்வதேச உச்சி மாநாடு' },
      { emoji: '🇺🇳', fr: 'l’ONU', ta: 'ஐக்கிய நாடுகள் சபை' },
      { emoji: '🗣️', fr: 'la Francophonie', ta: 'பிரெஞ்சு மொழி நாடுகள் அமைப்பு' },
      { emoji: '📦', fr: 'l’aide humanitaire', ta: 'மனிதாபிமான உதவி' },
      { emoji: '🕊️', fr: 'maintenir la paix', ta: 'அமைதியைப் பேணுதல்' }
    ],
    quiz: [
      { fr: '« un sommet » (en politique) —', question: '"un sommet" (அரசியல்) —', options: ['மலை உச்சி மட்டும்', 'உச்சி மாநாடு', 'தேர்தல்'], answer: 1 },
      { question: '"l’ONU" =', options: ['ஐக்கிய நாடுகள் சபை', 'ஐரோப்பிய ஒன்றியம்', 'உலக சுகாதார அமைப்பு'], answer: 0 },
      { question: '"une ambassade" —', options: ['தூதரகம்', 'தூதர்', 'ஒப்பந்தம்'], answer: 0 }
    ]
  },
  {
    id: 44,
    cover: '🎙️',
    title: 'சமூக விவாதங்கள்',
    french: 'Débats de société',
    description: 'விவாதத்தில் பங்கேற்றல், குறுக்கிடுதல், மறுத்தல்.',
    explanation: [
      'விவாதத் தலைப்புகள்: le droit de vote à 16 ans, la semaine de quatre jours, l’interdiction des téléphones à l’école, le revenu universel.',
      'பங்கேற்க: prendre la parole (பேச வாய்ப்பு எடுத்தல்), "Permettez-moi d’intervenir...", "Si je peux me permettre...", "Je voudrais rebondir sur ce que vous avez dit." (நீங்கள் சொன்னதைத் தொடர்ந்து...)',
      'மறுக்க / நுணுக்கம்: "Je ne partage pas votre point de vue." "C’est un argument recevable, mais..." "Il faut nuancer." "Tout dépend de ce qu’on entend par..."'
    ],
    vocabulary: [
      { emoji: '🙋', fr: 'prendre la parole', ta: 'பேச வாய்ப்பு எடுத்தல்' },
      { emoji: '✋', fr: 'Permettez-moi d’intervenir.', ta: 'குறுக்கிட அனுமதியுங்கள்.' },
      { emoji: '🏀', fr: 'rebondir sur une idée', ta: 'ஒரு கருத்தைத் தொடர்ந்து பேசுதல்' },
      { emoji: '🙅', fr: 'Je ne partage pas votre avis.', ta: 'உங்கள் கருத்தோடு உடன்படவில்லை.' },
      { emoji: '👌', fr: 'un argument recevable', ta: 'ஏற்கத்தக்க வாதம்' },
      { emoji: '🎚️', fr: 'Il faut nuancer.', ta: 'நுணுக்கமாகப் பார்க்க வேண்டும்.' },
      { emoji: '💶', fr: 'le revenu universel', ta: 'அனைவருக்குமான அடிப்படை வருமானம்' },
      { emoji: '📆', fr: 'la semaine de quatre jours', ta: 'நான்கு நாள் வேலை வாரம்' }
    ],
    quiz: [
      { question: '"Il faut nuancer" —', options: ['நுணுக்கமாகப் பார்க்க வேண்டும்', 'முழுமையாக மறுக்க வேண்டும்', 'விவாதத்தை நிறுத்த வேண்டும்'], answer: 0 },
      { fr: '« rebondir sur… » (dans un débat) —', question: '"rebondir sur..." (விவாதத்தில்) —', options: ['குதித்தல்', 'ஒரு கருத்தைத் தொடர்ந்து பேசுதல்', 'விலகுதல்'], answer: 1 },
      { fr: 'Pour refuser poliment —', question: 'மரியாதையாக மறுக்க —', options: ['T’as tort !', 'Je ne partage pas votre point de vue.', 'N’importe quoi !'], answer: 1 }
    ]
  },
  {
    id: 45,
    cover: '🎨',
    title: 'நுணுக்கமான ஒத்த சொற்களும் எதிர்ச் சொற்களும்',
    french: 'Synonymes et antonymes nuancés',
    description: 'ஒரே பொருள் — வெவ்வேறு தீவிரம், நடை.',
    explanation: [
      'ஒத்த சொற்கள் முழுமையாகச் சமமானவை அல்ல — தீவிரம், நடை, சூழல் வேறுபடும்: peur < crainte < angoisse < terreur; aimer < apprécier < adorer.',
      'எதிர்ச் சொற்கள் முன்னொட்டுகளுடன்: in- / im- / il- / ir- (possible → impossible, légal → illégal), dé- / dés- (faire → défaire, accord → désaccord), mal- (honnête → malhonnête).',
      'சூழல் சார்ந்த எதிர்ச் சொல்: "un vin léger" ↔ "un vin corsé", ஆனால் "un sac léger" ↔ "un sac lourd".'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'பயத்தின் தீவிர அளவு',
        items: [
          { emoji: '😐', fr: 'l’inquiétude', ta: 'கவலை' },
          { emoji: '😟', fr: 'la crainte', ta: 'அச்சம்' },
          { emoji: '😨', fr: 'la peur', ta: 'பயம்' },
          { emoji: '😰', fr: 'l’angoisse', ta: 'பதற்றம்' },
          { emoji: '😱', fr: 'la terreur', ta: 'பேரச்சம்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'possible ↔ impossible', ta: 'சாத்தியம் ↔ சாத்தியமற்றது' },
      { fr: 'légal ↔ illégal', ta: 'சட்டப்பூர்வம் ↔ சட்டவிரோதம்' },
      { fr: 'honnête ↔ malhonnête', ta: 'நேர்மையான ↔ நேர்மையற்ற' },
      { fr: 'accord ↔ désaccord', ta: 'உடன்பாடு ↔ முரண்பாடு' },
      { fr: 'apprécier < adorer', ta: 'விரும்புதல் < மிகவும் விரும்புதல்' },
      { fr: 'un problème < une crise < une catastrophe', ta: 'பிரச்சினை < நெருக்கடி < பேரழிவு' }
    ],
    quiz: [
      { fr: 'Le contraire de « responsable » —', question: '"responsable" இன் எதிர்ச் சொல் —', options: ['inresponsable', 'irresponsable', 'malresponsable'], answer: 1 },
      { fr: 'Une peur très forte —', question: 'மிகத் தீவிரமான பயம் —', options: ['la crainte', 'l’inquiétude', 'la terreur'], answer: 2 },
      { fr: '« lisible » ↔ son contraire', question: '"lisible" (படிக்கக்கூடிய) ↔', options: ['illisible', 'inlisible', 'malisible'], answer: 0 }
    ]
  },
  {
    id: 46,
    cover: '💭',
    title: 'கருத்துச் சொற்கள்',
    french: 'Vocabulaire abstrait',
    description: 'சிந்தனை, கருத்து, மதிப்பீடுகளைக் குறிக்கும் சொற்கள்.',
    explanation: [
      'B2 கட்டுரைகளில் அருவமான பெயர்ச்சொற்கள் அவசியம்: la notion (கருத்தாக்கம்), le concept, la démarche (அணுகுமுறை), l’enjeu, la portée (தாக்கம் / வீச்சு), l’ampleur (அளவு), le paradoxe.',
      'நிலை மற்றும் செயல்முறை: l’évolution, la tendance (போக்கு), le phénomène, le processus, la mutation (ஆழமான மாற்றம்), le bouleversement (பேரதிர்வு).',
      'பயன்பாடு: "Ce phénomène prend de l’ampleur." (இந்த நிகழ்வு பெருகி வருகிறது) "Il faut mesurer la portée de cette décision."'
    ],
    vocabulary: [
      { emoji: '💡', fr: 'une notion', ta: 'கருத்தாக்கம்' },
      { emoji: '🧭', fr: 'une démarche', ta: 'அணுகுமுறை / நடைமுறை' },
      { emoji: '📡', fr: 'la portée', ta: 'தாக்கம் / வீச்சு' },
      { emoji: '📏', fr: 'prendre de l’ampleur', ta: 'பெருகுதல் / விரிவடைதல்' },
      { emoji: '📈', fr: 'une tendance', ta: 'போக்கு' },
      { emoji: '🔄', fr: 'une mutation', ta: 'ஆழமான மாற்றம்' },
      { emoji: '🌪️', fr: 'un bouleversement', ta: 'பேரதிர்வு / தலைகீழ் மாற்றம்' },
      { emoji: '🔀', fr: 'un paradoxe', ta: 'முரண்பாடு (முரண்தோற்றம்)' }
    ],
    quiz: [
      { question: '"prendre de l’ampleur" —', options: ['குறைதல்', 'பெருகுதல்', 'மறைதல்'], answer: 1 },
      { question: '"la portée d’une décision" —', options: ['முடிவின் தாக்கம்', 'முடிவின் கதவு', 'முடிவின் தேதி'], answer: 0 },
      { question: '"une démarche" —', options: ['அணுகுமுறை', 'நடனம்', 'சந்தை'], answer: 0 }
    ]
  }
];
