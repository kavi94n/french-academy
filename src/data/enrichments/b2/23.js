// Leçon B2-23 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வினையிலிருந்து பெயர்ச்சொல் "-தல்", "-ப்பு", "-வு" சேர்த்து உருவாகிறது: கட்டு → கட்டுதல் / கட்டுமானம், உயர் → உயர்வு. பிரெஞ்சில் பல விகுதிகள் உள்ளன (-tion, -ment, -age, -ure), ஒவ்வொன்றுக்கும் பால் உண்டு. பெயர்ச்சொல்லாக்கம் செய்தித் தலைப்புகளிலும் முறைசார் எழுத்திலும் அடிப்படை.',
    mistakes: [
      { wrong: 'le construction', right: 'la construction', why: '-tion → பெண்பால்.' },
      { wrong: 'la lancement', right: 'le lancement', why: '-ment → ஆண்பால்.' },
      { wrong: 'l’augmentation de les prix', right: 'l’augmentation des prix', why: 'de + les → des.' }
    ],
    tip: 'பாலை நினைவில் வைக்க: -tion, -té, -ure, -ise, -esse → பெண்பால்; -ment, -age → ஆண்பால் (விதிவிலக்குகள்: la plage, l’image…).'
  },
  objectives: [
    'வினைகளிலிருந்து பெயர்ச்சொற்களை உருவாக்குதல் (-tion, -ment, -age, -ure) அவற்றின் பாலுடன்.',
    'பெயரடைகளிலிருந்து (adjectif) பெயர்ச்சொற்களை உருவாக்குதல் (-té, -esse, -eur, -ise).',
    'ஒரு வாக்கியத்தைப் பெயர்ச்சொல் தொடராக மாற்றுதல் (தலைப்புகள், சுருக்கமான முறைசார் எழுத்து).'
  ],
  details: [
    {
      title: 'வினையிலிருந்து',
      ta: 'வினைகளிலிருந்து பெயர்ச்சொல் உருவாக்க நான்கு முக்கிய விகுதிகள் உள்ளன. "-tion" அல்லது "-ation": ஒழுங்குபடுத்துதல் → ஏற்பாடு; இவை பெண்பால். "-ment": தொடங்குதல் → வெளியீடு; இவை ஆண்பால். "-age": சுத்தம் செய்தல் → சுத்திகரிப்பு; பெரும்பாலும் ஆண்பால். "-ure": திறத்தல் → திறப்பு; பெண்பால் (உதாரணங்கள் விதிகள் பகுதியில்). சில வினைகளுக்கு விகுதி இல்லாத சிறப்பு வடிவம் உள்ளது: உயர்தல் → உயர்வு (la hausse), குறைதல் → குறைவு (la baisse).'
    },
    {
      title: 'பெயரடையிலிருந்து (adjectif)',
      ta: 'பெயரடைகளிலிருந்து (adjectif) குணத்தைக் குறிக்கும் பெயர்ச்சொற்கள் உருவாகின்றன. "-té": அழகான → அழகு. "-esse": பணக்கார → செல்வம், மென்மையான → மென்மை. "-eur": நீளமான → நீளம், அகலமான → அகலம். "-ise": வெளிப்படையான → வெளிப்படைத்தன்மை. இவை அனைத்தும் பெரும்பாலும் பெண்பால். இந்த விகுதிகளை அறிந்திருப்பது புதிய சொற்களைப் புரிந்துகொள்ள உதவுகிறது: ஒரு பெயரடை தெரிந்தால், அதன் பெயர்ச்சொல்லை ஊகிக்க முடியும்.'
    },
    {
      title: 'பயன்: தலைப்புகளும் முறைசார் நடையும்',
      ta: 'பெயர்ச்சொல்லாக்கம் செய்தித்தாள் தலைப்புகளின் அடிப்படை: "விலைகள் உயர்கின்றன" என்ற வாக்கியம் "விலை உயர்வு" என்ற தலைப்பாகிறது. நிர்வாக, தொழில்முறை எழுத்திலும் இது சுருக்கத்தையும் முறைசார் தன்மையையும் தருகிறது: "கூட்டம் தொடங்கியபின்" என்பதை விட "கூட்டத்தின் தொடக்கத்தில்". செயப்படுபொருள் (complément) "de" உடன் வருகிறது, "de + les" என்பது "des" ஆகிறது. B2 சுருக்கம் எழுதும் பயிற்சிகளிலும் இது அவசியம்.'
    }
  ],
  rules: [
    { fr: 'organiser → l’organisation · réduire → la réduction · ouvrir → l’ouverture (féminin)', ta: '-tion, -ure' },
    { fr: 'lancer → le lancement · nettoyer → le nettoyage · licencier → le licenciement (masculin)', ta: '-ment, -age' },
    { fr: 'beau → la beauté · riche → la richesse · long → la longueur · franc → la franchise', ta: 'பெயரடையிலிருந்து (adjectif)' },
    { fr: 'Les prix augmentent. → L’augmentation des prix · hausser → la hausse · baisser → la baisse', ta: 'மாற்றம்' }
  ],
  formation: [
    { pattern: 'sujet + verbe → le / la + nom + de + sujet', ta: 'Le magasin ouvre. → l’ouverture du magasin' },
    { pattern: 'verbe + COD → nom + de + COD', ta: 'construire un pont → la construction d’un pont' }
  ],
  examples: [
    { fr: 'Hausse des prix de l’essence', ta: 'பெட்ரோல் விலை உயர்வு (தலைப்பு)' },
    { fr: 'La construction du pont a duré trois ans.', ta: 'பாலத்தின் கட்டுமானம் மூன்று ஆண்டுகள் நீடித்தது.' },
    { fr: 'Le lancement du produit est prévu en mai.', ta: 'தயாரிப்பின் வெளியீடு மே மாதம் திட்டமிடப்பட்டுள்ளது.' },
    { fr: 'L’ouverture du magasin aura lieu samedi.', ta: 'கடையின் திறப்பு சனிக்கிழமை நடைபெறும்.' },
    { fr: 'On constate une baisse du chômage.', ta: 'வேலையின்மைக் குறைவு காணப்படுகிறது.' },
    { fr: 'La richesse de ce pays vient de ses ressources.', ta: 'இந்த நாட்டின் செல்வம் அதன் வளங்களிலிருந்து வருகிறது.' },
    { fr: 'J’apprécie sa franchise.', ta: 'அவருடைய வெளிப்படைத்தன்மையை நான் மதிக்கிறேன்.' },
    { fr: 'Fermeture exceptionnelle de la piscine', ta: 'நீச்சல் குளம் விதிவிலக்காக மூடல் (அறிவிப்பு)' }
  ],
  comparison: {
    ta: 'வாக்கியம் → பெயர்ச்சொல் தொடர்.',
    items: [
      { fr: 'Le chômage baisse. → La baisse du chômage', ta: 'வேலையின்மை குறைகிறது → வேலையின்மைக் குறைவு' },
      { fr: 'On rénove l’école. → La rénovation de l’école', ta: 'பள்ளி புனரமைக்கப்படுகிறது → பள்ளிப் புனரமைப்பு' },
      { fr: 'Le train part. → Le départ du train', ta: 'ரயில் புறப்படுகிறது → ரயிலின் புறப்பாடு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'organiser → ___', options: ['l’organisation', 'l’organisement', 'l’organisage'], answer: 0, explanation: 'சரியான வடிவம்: -ation.' },
      { type: 'choice', prompt: '___ lancement', options: ['le', 'la', 'l’'], answer: 0, explanation: '-ment → ஆண்பால்.' },
      { type: 'choice', prompt: 'beau → la ___', options: ['beauté', 'beautesse', 'belleur'], answer: 0, explanation: 'சரியான வடிவம்: -té.' },
      { type: 'choice', prompt: 'ouvrir → l’___', options: ['ouverture', 'ouvrement', 'ouvrage'], answer: 0, explanation: 'சரியான வடிவம்: -ure.' }
    ],
    medium: [
      { type: 'fill', prompt: 'nettoyer → le ___', answer: 'nettoyage', explanation: 'சரியான வடிவம்: -age.' },
      { type: 'fill', prompt: 'long → la ___', answer: 'longueur', explanation: 'சரியான வடிவம்: -eur.' },
      { type: 'fill', prompt: 'Les prix augmentent. → l’___ des prix', answer: 'augmentation', explanation: 'சரியான வடிவம்: augmenter → augmentation.' },
      { type: 'fill', prompt: 'Le chômage baisse. → la ___ du chômage', answer: 'baisse', explanation: 'சரியான வடிவம்: baisser → la baisse.' }
    ],
    hard: [
      { type: 'fix', prompt: 'La lancement du produit est prévu demain.', answer: 'Le lancement du produit est prévu demain.', explanation: 'சரியான வடிவம்: -ment → le.' },
      { type: 'fix', prompt: 'L’augmentation de les salaires', answer: 'L’augmentation des salaires', accept: ["L'augmentation des salaires"], explanation: 'சரியான வடிவம்: de + les → des.' },
      { type: 'translate', prompt: 'கடையின் திறப்பு சனிக்கிழமை நடைபெறும்.', answer: 'L’ouverture du magasin aura lieu samedi.', accept: ["L'ouverture du magasin aura lieu samedi."], explanation: 'சரியான வடிவம்: l’ouverture du magasin.' },
      { type: 'translate', prompt: 'பாலத்தின் கட்டுமானம் மூன்று ஆண்டுகள் நீடித்தது.', answer: 'La construction du pont a duré trois ans.', explanation: 'சரியான வடிவம்: la construction.' }
    ]
  },
  summary: [
    '-tion / -ure (பெண்பால்), -ment / -age (ஆண்பால்): l’organisation, l’ouverture, le lancement, le nettoyage.',
    '-té, -esse, -eur, -ise: la beauté, la richesse, la longueur, la franchise.',
    'வாக்கியம் → பெயர்ச்சொல் தொடர்: தலைப்புகள், முறைசார் சுருக்கம்.'
  ],
  conversationTips: [
    { fr: 'Tu as vu l’annonce de fermeture ?', ta: 'மூடல் அறிவிப்பைப் பார்த்தாயா?' },
    { fr: 'Avec la hausse des prix, tout est cher.', ta: 'விலை உயர்வால் எல்லாம் விலை அதிகம்.' },
    { fr: 'C’est quand, l’inauguration ?', ta: 'திறப்பு விழா எப்போது?' }
  ]
};
