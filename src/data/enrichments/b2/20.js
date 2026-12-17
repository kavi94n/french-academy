// Leçon B2-20 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் நினைப்பது", "உனக்குத் தேவையானது" என்று பெயரெச்சத்துடன் "-அது" சேர்த்து எளிதாகச் சொல்கிறோம். பிரெஞ்சில் இதற்கு "ce" + தொடர்புச் சுட்டுப்பெயர் (pronom) தேவை, அது வினையின் முன்னிடைச்சொல்லைப் (préposition) பொறுத்தது: ce que, ce qui, ce dont, ce à quoi.',
    mistakes: [
      { wrong: 'Ce que j’ai besoin, c’est du repos.', right: 'Ce dont j’ai besoin, c’est du repos.', why: 'avoir besoin de → ce dont.' },
      { wrong: 'Ce que je pense, c’est à mes vacances.', right: 'Ce à quoi je pense, c’est à mes vacances.', why: 'penser à → ce à quoi.' },
      { wrong: 'le jour que je suis arrivé', right: 'le jour où je suis arrivé', why: 'நேரத்துக்கு → où.' }
    ],
    tip: 'வினையின் முன்னிடைச்சொல்லைச் (préposition) சோதியுங்கள்: rêver de → ce dont; s’intéresser à → ce à quoi; aimer (முன்னிடைச்சொல் இல்லை) → ce que.'
  },
  objectives: [
    'முன்பெயர் இல்லாத தொடர்புச் சுட்டுப்பெயர்களைப் (pronom) பயன்படுத்துதல் (ce qui, ce que, ce dont, ce à quoi).',
    'உடைமையைக் (possession) குறிக்க dont-ஐப் பயன்படுத்துதல் (l’homme dont la fille…, un livre dont j’ai oublié le titre).',
    'நேரத்துக்கு où (le jour où, au moment où) மற்றும் முன்னிடைச்சொல்லுக்குப் (préposition) பின் quoi ஆகியவற்றைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'ce + தொடர்புச் சுட்டுப்பெயர் (pronom)',
      ta: 'ஒரு குறிப்பிட்ட பெயர்ச்சொல் இல்லாமல் "நான் நினைப்பது", "எனக்குப் பிடித்தது" என்று பொதுவாகச் சொல்ல, முன்னால் "ce" வருகிறது. தேர்வு வினையைப் பொறுத்தது: எழுவாயாக (sujet) இருந்தால் "ce qui"; முன்னிடைச்சொல் (préposition) இல்லாத செயப்படுபொருளாக (complément) இருந்தால் "ce que"; வினை "de" எடுத்தால் "ce dont"; வினை "à" எடுத்தால் "ce à quoi". இந்த அமைப்பு பெரும்பாலும் வலியுறுத்தலுடன் வருகிறது: "… அதுதான்" (பாடம் B2-24). வினையின் முன்னிடைச்சொல்லை முதலில் கண்டுபிடிப்பதே திறவுகோல்.'
    },
    {
      title: 'உடைமையைக் (possession) காட்டும் dont',
      ta: '"dont" என்பது "இன் / உடைய" என்ற உடைமைப் பொருளையும் தருகிறது: மகள் மருத்துவராக உள்ள மனிதர், தெருக்கள் குறுகலாக உள்ள நகரம். இந்த அமைப்பில் உடைமைப் பெயர்ச்சொல்லுக்கு முன் சுட்டிடைச்சொல் வருகிறது, உடைமைப் பெயரடை (adjectif possessif) அல்ல. "தலைப்பை மறந்துவிட்ட புத்தகம்" என்பதில் "dont" க்குப் பின் எழுவாய் (sujet), வினை, பின் "le titre". தமிழ் பேசுபவர்கள் இங்கே "son" அல்லது "sa" சேர்க்கும் தவறைச் செய்கிறார்கள்; அது தேவையில்லை.'
    },
    {
      title: 'நேரத்துக்கு où, quoi',
      ta: '"où" இடத்துக்கு மட்டுமல்ல, நேரத்துக்கும் பயன்படுகிறது: நான் வந்த நாள், நாங்கள் சந்தித்த ஆண்டு, அவன் அழைத்த நேரம். இங்கே "que" பயன்படுத்துவது ஒரு பொதுவான தவறு. "quoi" ஒரு முன்னிடைச்சொல்லுக்குப் (préposition) பின் பொதுவான, தெளிவற்ற ஒரு பொருளைக் குறிக்கிறது: "எழுத ஏதாவது" (de quoi écrire), "நன்றி சொல்லத் தேவையில்லை" (Il n’y a pas de quoi). இது அன்றாடப் பேச்சில் அடிக்கடி வருகிறது.'
    }
  ],
  rules: [
    { fr: 'ce qui (sujet) · ce que (COD) · ce dont (verbe + de) · ce à quoi (verbe + à)', ta: 'ce + சுட்டுப்பெயர் (pronom)' },
    { fr: 'Ce dont j’ai besoin, c’est… · Ce à quoi je pense, c’est…', ta: 'வலியுறுத்தல்' },
    { fr: 'dont = possession : l’homme dont la fille est médecin · un livre dont j’ai oublié le titre', ta: 'உடைமை (possession)' },
    { fr: 'le jour où · l’année où · au moment où · de quoi + infinitif · Il n’y a pas de quoi.', ta: 'où, quoi' }
  ],
  formation: [
    { pattern: 'Ce dont / Ce à quoi + sujet + verbe, c’est + nom / de + infinitif', ta: 'Ce dont je rêve, c’est d’une maison avec un jardin.' },
    { pattern: 'nom + dont + le / la / les + nom + verbe', ta: 'une amie dont le frère vit au Canada' }
  ],
  examples: [
    { fr: 'Ce qui m’intéresse, c’est l’histoire.', ta: 'எனக்கு ஆர்வமானது வரலாறுதான்.' },
    { fr: 'Ce que je préfère, c’est la cuisine de ma mère.', ta: 'எனக்கு மிகவும் பிடித்தது அம்மாவின் சமையல்தான்.' },
    { fr: 'Ce dont tu as besoin, c’est de repos.', ta: 'உனக்குத் தேவை ஓய்வுதான்.' },
    { fr: 'Ce à quoi je rêve, c’est de voyager.', ta: 'நான் கனவு காண்பது பயணம் செய்வதுதான்.' },
    { fr: 'C’est un homme dont la fille est médecin.', ta: 'மகள் மருத்துவராக உள்ள ஒரு மனிதர் அவர்.' },
    { fr: 'J’ai lu un livre dont j’ai oublié le titre.', ta: 'தலைப்பை மறந்துவிட்ட ஒரு புத்தகத்தைப் படித்தேன்.' },
    { fr: 'Je me souviens du jour où je suis arrivé en France.', ta: 'நான் பிரான்சுக்கு வந்த நாள் எனக்கு நினைவிருக்கிறது.' },
    { fr: 'Tu as de quoi écrire ?', ta: 'எழுத ஏதாவது வைத்திருக்கிறாயா?' }
  ],
  comparison: {
    ta: 'வினையைப் பொறுத்துத் தேர்வு.',
    items: [
      { fr: 'Ce que j’aime (aimer qqch)', ta: 'முன்னிடைச்சொல் (préposition) இல்லை → ce que' },
      { fr: 'Ce dont je parle (parler de)', ta: 'de → ce dont' },
      { fr: 'Ce à quoi je pense (penser à)', ta: 'à → ce à quoi' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ j’ai besoin, c’est d’un café.', options: ['Ce dont', 'Ce que', 'Ce qui'], answer: 0, explanation: 'சரியான வடிவம்: avoir besoin de → ce dont.' },
      { type: 'choice', prompt: '___ me plaît, c’est son sourire.', options: ['Ce qui', 'Ce que', 'Ce dont'], answer: 0, explanation: 'எழுவாய் (sujet) → ce qui.' },
      { type: 'choice', prompt: 'le jour ___ je suis né', options: ['où', 'que', 'dont'], answer: 0, explanation: 'நேரம் → où.' },
      { type: 'choice', prompt: 'Merci ! — Il n’y a pas de ___ .', options: ['quoi', 'que', 'qui'], answer: 0, explanation: 'சரியான வடிவம்: Il n’y a pas de quoi.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ce à ___ je pense, c’est à ma famille.', answer: 'quoi', explanation: 'சரியான வடிவம்: penser à → ce à quoi.' },
      { type: 'fill', prompt: 'une ville ___ les rues sont étroites', answer: 'dont', explanation: 'உடைமை (possession) → dont.' },
      { type: 'fill', prompt: '___ que je veux, c’est la paix.', answer: 'Ce', explanation: 'சரியான வடிவம்: Ce que.' },
      { type: 'fill', prompt: 'Au moment ___ il est entré, tout le monde s’est tu.', answer: 'où', explanation: 'சரியான வடிவம்: au moment où.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ce que j’ai envie, c’est de dormir.', answer: 'Ce dont j’ai envie, c’est de dormir.', accept: ["Ce dont j'ai envie, c'est de dormir."], explanation: 'சரியான வடிவம்: avoir envie de → ce dont.' },
      { type: 'fix', prompt: 'C’est un auteur dont j’ai lu son livre.', answer: 'C’est un auteur dont j’ai lu le livre.', accept: ["C'est un auteur dont j'ai lu le livre."], explanation: 'dont + சுட்டிடைச்சொல் (son இல்லை).' },
      { type: 'translate', prompt: 'உனக்குத் தேவை ஓய்வுதான்.', answer: 'Ce dont tu as besoin, c’est de repos.', accept: ["Ce dont tu as besoin, c'est de repos.", 'Ce dont tu as besoin, c’est du repos.', "Ce dont tu as besoin, c'est du repos."], explanation: 'சரியான வடிவம்: ce dont.' },
      { type: 'translate', prompt: 'நான் பிரான்சுக்கு வந்த நாள் எனக்கு நினைவிருக்கிறது.', answer: 'Je me souviens du jour où je suis arrivé en France.', accept: ['Je me souviens du jour où je suis arrivée en France.'], explanation: 'சரியான வடிவம்: le jour où.' }
    ]
  },
  summary: [
    'ce qui, ce que, ce dont (+ de), ce à quoi (+ à).',
    'dont = உடைமை (possession): l’homme dont la fille…; son / sa சேர்க்க வேண்டாம்.',
    'நேரத்துக்கு où (le jour où); de quoi + infinitif; Il n’y a pas de quoi.'
  ],
  conversationTips: [
    { fr: 'C’est tout ce dont j’ai besoin.', ta: 'எனக்குத் தேவையானது இவ்வளவுதான்.' },
    { fr: 'Je ne sais pas de quoi tu parles.', ta: 'நீ எதைப் பற்றிப் பேசுகிறாய் என்று எனக்குத் தெரியவில்லை.' },
    { fr: 'Fais ce qui te plaît.', ta: 'உனக்குப் பிடித்ததைச் செய்.' }
  ]
};
