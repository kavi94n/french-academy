// Page de test de la voix française (pages/VoiceCheck.jsx).
// Phrases d'essai : salutations, liaisons (« les enfants », « ont un »), question polie, nombres.
export const VOICE_SAMPLES = [
  { fr: 'Bonjour, je m’appelle Léa. J’habite à Lyon depuis deux ans.', ta: 'வணக்கம், என் பெயர் லேயா. இரண்டு ஆண்டுகளாக லியோனில் வசிக்கிறேன்.' },
  { fr: 'Les enfants ont un grand jardin derrière la maison.', ta: 'பிள்ளைகளுக்கு வீட்டுக்குப் பின்னால் ஒரு பெரிய தோட்டம் உள்ளது.' },
  { fr: 'Est-ce que vous pouvez répéter plus lentement, s’il vous plaît ?', ta: 'தயவுசெய்து இன்னும் மெதுவாகத் திரும்பச் சொல்ல முடியுமா?' },
  { fr: 'Le train de vingt et une heures quinze part de la voie huit.', ta: 'இரவு ஒன்பது மணி பதினைந்து ரெயில் எட்டாம் நடைமேடையிலிருந்து புறப்படுகிறது.' }
];

// Questions de l'écoute d'évaluation (faite par une personne : l'application ne juge pas la voix).
export const LISTENING_CHECKS = [
  'மெதுவான முறையில் ஒவ்வொரு சொல்லையும் தெளிவாகக் கேட்க முடிகிறதா?',
  'மெதுவான முறையின் வேகம் தொடக்க நிலை மாணவருக்குப் போதுமானதா?',
  'குரல் மனிதர் பேசுவது போல இயல்பாக இருக்கிறதா?',
  'சொல் இணைப்புகள் (les‿enfants, ont‿un) சரியாக ஒலிக்கின்றனவா?',
  'எண்களும் நேரங்களும் சரியாகப் படிக்கப்படுகின்றனவா?'
];
