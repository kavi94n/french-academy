// Leçon A2-11 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் நாட்டின் பெயருக்கு "-க்கு", "-இல்" என்ற ஒரே உருபுகள். பிரெஞ்சில் நாட்டின் பாலுக்கு ஏற்ப முன்னிடைச்சொல் (préposition) மாறுகிறது: பெண்பால் நாடு en (en France, en Inde), ஆண்பால் நாடு au (au Sri Lanka, au Canada), பன்மை aux (aux États-Unis), நகரம் à (à Paris). வரும் இடத்துக்கு de / du / des.',
    mistakes: [
      { wrong: 'Je vais à le Sri Lanka.', right: 'Je vais au Sri Lanka.', why: 'ஆண்பால் நாடு → au.' },
      { wrong: 'J’habite à France.', right: 'J’habite en France.', why: 'பெண்பால் நாடு → en.' },
      { wrong: 'Je viens de le Canada.', right: 'Je viens du Canada.', why: 'ஆண்பால் நாடு, வரும் இடம் → du.' }
    ],
    tip: '-e-இல் முடியும் பெரும்பாலான நாடுகள் பெண்பால் (la France, l’Inde, l’Allemagne); விதிவிலக்கு le Mexique, le Cambodge.'
  },
  objectives: [
    'நாடுகளுக்கும் நகரங்களுக்கும் சரியான முன்னிடைச்சொல்லைப் (préposition) பயன்படுத்துதல் (en, au, aux, à).',
    'வரும் இடத்தைச் சொல்லுதல் (de, d’, du, des).',
    'பயணச் சீட்டு வாங்குதல், பயணத் திட்டம் பற்றிப் பேசுதல்.'
  ],
  details: [
    {
      title: 'நாடுகளும் நகரங்களும்',
      ta: 'நாடுகளுக்கும் பால் உண்டு. செல்லும் அல்லது இருக்கும் நாட்டைச் சொல்ல: பெண்பால் நாட்டுக்கு en, ஆண்பால் நாட்டுக்கு au, பன்மை நாட்டுக்கு aux. உயிரெழுத்தில் தொடங்கும் ஆண்பால் நாட்டுக்கும் en (en Iran). நகரங்களுக்கு எப்போதும் à: à Paris, à Colombo, à Chennai. பெரும்பாலும் -e-இல் முடியும் நாடுகள் பெண்பால். உங்கள் சொந்த நாடு: "Je suis né au Sri Lanka" அல்லது "en Inde".'
    },
    {
      title: 'வரும் இடம்',
      ta: 'எங்கிருந்து வருகிறீர்கள் என்று சொல்ல de பயன்படுகிறது; அது நாட்டின் பாலுக்கு ஏற்ப மாறுகிறது: பெண்பால் நாடு அல்லது நகரத்துக்கு de (உயிரெழுத்துக்கு முன் d’), ஆண்பால் நாட்டுக்கு du, பன்மை நாட்டுக்கு des. தமிழில் "-இலிருந்து" என்ற ஒரே உருபு இந்த எல்லாச் சூழல்களுக்கும் வருகிறது. அலுவலகப் படிவங்கள், விமான நிலையம், புதிய அறிமுகங்கள் ஆகிய இடங்களில் "எங்கிருந்து வருகிறீர்கள்?" என்ற கேள்வி அடிக்கடி கேட்கப்படுகிறது.'
    },
    {
      title: 'பயணச் சொற்கள்',
      ta: 'நீண்ட பயணங்களுக்கான சொற்கள் விதிகள் பகுதியில் உள்ளன: பயணச் சீட்டு, ஒரு வழி, போய் வர, விமானம், பயணப் பைகள், கடவுச்சீட்டு, தாமதம். விமான நிலையத்தில் முதலில் பயணச் சீட்டுப் பதிவு, பிறகு பாதுகாப்புச் சோதனை, பிறகு விமானத்தில் ஏறுதல். அறிவிப்புகளைக் கவனமாகக் கேளுங்கள்; புரியாவிட்டால் ஊழியரிடம் மரியாதையாகக் கேளுங்கள். இலங்கை, இந்தியாவுக்கு விடுமுறைப் பயணம் திட்டமிட இந்தச் சொற்கள் உதவும்.'
    }
  ],
  rules: [
    { fr: 'en + pays féminin (en France, en Inde) · au + pays masculin (au Sri Lanka) · aux + pluriel (aux États-Unis)', ta: 'செல்லும் / இருக்கும் நாடு' },
    { fr: 'à + ville : à Paris, à Colombo', ta: 'நகரம்' },
    { fr: 'de / d’ (fém.) · du (masc.) · des (plur.) : je viens du Canada', ta: 'வரும் இடம்' },
    { fr: 'un aller simple · un aller-retour · le vol · les bagages · le passeport', ta: 'பயணச் சொற்கள்' }
  ],
  formation: [
    { pattern: 'Je vais + en / au / aux + pays + en + transport.', ta: 'Je vais au Sri Lanka en avion.' },
    { pattern: 'Je viens + de / du / des + pays.', ta: 'Je viens d’Inde.' }
  ],
  examples: [
    { fr: 'Cet été, nous allons au Sri Lanka.', ta: 'இந்தக் கோடையில் நாங்கள் இலங்கைக்குப் போகிறோம்.' },
    { fr: 'Ma sœur habite au Canada, à Toronto.', ta: 'என் சகோதரி கனடாவில், டொராண்டோவில் வசிக்கிறாள்.' },
    { fr: 'Mon cousin vit en Allemagne.', ta: 'என் உறவினன் ஜெர்மனியில் வசிக்கிறான்.' },
    { fr: 'Je viens d’Inde, de Madurai.', ta: 'நான் இந்தியாவிலிருந்து, மதுரையிலிருந்து வருகிறேன்.' },
    { fr: 'Ils reviennent des États-Unis demain.', ta: 'அவர்கள் நாளை அமெரிக்காவிலிருந்து திரும்புகிறார்கள்.' },
    { fr: 'Un aller-retour Paris–Lyon, s’il vous plaît.', ta: 'பாரிஸ்–லியோன் போய் வரச் சீட்டு, தயவுசெய்து.' },
    { fr: 'Le vol pour Colombo a deux heures de retard.', ta: 'கொழும்புக்கான விமானம் இரண்டு மணி நேரம் தாமதம்.' },
    { fr: 'N’oublie pas ton passeport !', ta: 'உன் கடவுச்சீட்டை மறக்காதே!' }
  ],
  comparison: {
    ta: 'நாட்டின் பால் முன்னிடைச்சொல்லை (préposition) முடிவு செய்கிறது.',
    items: [
      { fr: 'en France / de France', ta: 'பிரான்ஸில் / பிரான்ஸிலிருந்து (பெண்பால்)' },
      { fr: 'au Sri Lanka / du Sri Lanka', ta: 'இலங்கையில் / இலங்கையிலிருந்து (ஆண்பால்)' },
      { fr: 'aux États-Unis / des États-Unis', ta: 'அமெரிக்காவில் / அமெரிக்காவிலிருந்து (பன்மை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je vais ___ Inde.', options: ['en', 'au', 'à'], answer: 0, explanation: 'l’Inde பெண்பால் → en.' },
      { type: 'choice', prompt: 'Il habite ___ Canada.', options: ['en', 'au', 'aux'], answer: 1, explanation: 'le Canada ஆண்பால் → au.' },
      { type: 'choice', prompt: 'Nous allons ___ Londres.', options: ['à', 'en', 'au'], answer: 0, explanation: 'நகரம் → à.' },
      { type: 'choice', prompt: 'Elle vient ___ Sri Lanka.', options: ['de', 'du', 'des'], answer: 1, explanation: 'ஆண்பால் நாடு, வரும் இடம் → du.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Mon oncle travaille ___ États-Unis.', answer: 'aux', explanation: 'பன்மை நாடு → aux.' },
      { type: 'fill', prompt: 'Je reviens ___ Allemagne. (வரும் இடம்)', answer: 'd’', accept: ["d'"], explanation: 'பெண்பால், உயிரெழுத்து → d’.' },
      { type: 'fill', prompt: 'Un aller-___ pour Marseille, s’il vous plaît.', answer: 'retour', explanation: 'போய் வர = aller-retour.' },
      { type: 'fill', prompt: 'Nous sommes nés ___ Sri Lanka.', answer: 'au', explanation: 'ஆண்பால் நாடு → au.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vais à le Canada en été.', answer: 'Je vais au Canada en été.', explanation: 'சரியான வடிவம்: à + le → au.' },
      { type: 'fix', prompt: 'Elle habite à Inde.', answer: 'Elle habite en Inde.', explanation: 'பெண்பால் நாடு → en.' },
      { type: 'translate', prompt: 'நான் இலங்கையிலிருந்து வருகிறேன்.', answer: 'Je viens du Sri Lanka.', explanation: 'ஆண்பால் நாடு → du.' },
      { type: 'translate', prompt: 'இந்தக் கோடையில் நாங்கள் இந்தியாவுக்குப் போகிறோம்.', answer: 'Cet été, nous allons en Inde.', accept: ['Nous allons en Inde cet été.'], explanation: 'பெண்பால் நாடு → en.' }
    ]
  },
  summary: [
    'en (பெண்பால் நாடு), au (ஆண்பால் நாடு), aux (பன்மை), à (நகரம்).',
    'வரும் இடம்: de / d’, du, des.',
    'billet, aller simple, aller-retour, vol, bagages, passeport.'
  ],
  conversationTips: [
    { fr: 'Vous partez où en vacances ?', ta: 'விடுமுறைக்கு எங்கே போகிறீர்கள்?' },
    { fr: 'Bon voyage !', ta: 'இனிய பயணம்!' },
    { fr: 'Le voyage s’est bien passé ?', ta: 'பயணம் நன்றாக இருந்ததா?' }
  ]
};
