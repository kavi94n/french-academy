// Leçon A2-48 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எனக்குப் பயமாக இருக்கிறது", "எனக்குக் கோபம் வருகிறது" என்று உணர்வு பெரும்பாலும் "எனக்கு" என்ற அமைப்பில் வருகிறது. பிரெஞ்சில் பெரும்பாலும் être + பெயரடை (je suis content) அல்லது avoir + பெயர்ச்சொல் (j’ai peur). பெயரடை எழுவாயின் (sujet) பாலுடன் இணக்கம் (accord) பெறுகிறது: il est content, elle est contente.',
    mistakes: [
      { wrong: 'Je suis peur.', right: 'J’ai peur.', why: 'peur, honte → avoir.' },
      { wrong: 'Elle est content.', right: 'Elle est contente.', why: 'பெண் → e.' },
      { wrong: 'Ça me rend triste beaucoup.', right: 'Ça me rend très triste.', why: 'பெயரடைக்கு (adjectif) முன் très.' }
    ],
    tip: 'உணர்வுக்குக் காரணம் சொல்ல parce que அல்லது de + அடிப்படை வினை: "Je suis content de te voir."'
  },
  objectives: [
    'être + பெயரடை (content, triste, fâché, inquiet, fatigué) கொண்டு உணர்வுகளைச் சொல்லுதல்.',
    'avoir peur, avoir honte, en avoir marre போன்ற avoir அமைப்புகளைப் பயன்படுத்துதல்.',
    'காரணத்தைச் சொல்லுதல்: parce que, de + infinitif, ça me rend + adjectif.'
  ],
  details: [
    {
      title: 'être + பெயரடை (adjectif)',
      ta: 'பெரும்பாலான உணர்வுகள் être, அதன் பின் ஒரு பெயரடை (adjectif) என்ற அமைப்பில் சொல்லப்படுகின்றன: "Je suis content". மகிழ்ச்சி, சோகம், கோபம், கவலை, மன அழுத்தம், ஏமாற்றம், வியப்பு ஆகியவற்றுக்கான பெயரடைகள் விதிகள் பகுதியில் உள்ளன. இந்தப் பெயரடைகள் எழுவாயின் (sujet) பாலுடன் மாறுகின்றன: பெண்ணுக்கு பெரும்பாலும் e சேர்கிறது, சிலவற்றின் முடிவு முழுமையாக மாறுகிறது. அளவைக் கூட்ட "très", குறைக்க "un peu" சேர்க்கலாம்.'
    },
    {
      title: 'avoir கொண்ட அமைப்புகள்',
      ta: 'சில உணர்வுகள் avoir + பெயர்ச்சொல் கொண்டு அமைகின்றன; இவை தமிழ் "எனக்கு … இருக்கிறது" அமைப்புக்கு நெருக்கமானவை: "J’ai peur" (எனக்குப் பயம்), "J’ai honte" (எனக்கு வெட்கம்), "J’ai hâte" (ஆவலாக இருக்கிறது). பேச்சு வழக்கில் "J’en ai marre" (எனக்குச் சலித்துவிட்டது) மிக அதிகம் கேட்கப்படுகிறது. இவற்றுடன் être பயன்படுத்துவது தமிழ் பேசுபவர்களின் அடிக்கடி வரும் தவறு; இவற்றைத் தனிப் பட்டியலாக மனப்பாடம் செய்யுங்கள்.'
    },
    {
      title: 'காரணம் சொல்லுதல்',
      ta: 'ஓர் உணர்வின் காரணத்தைச் சொல்ல மூன்று எளிய வழிகள் உள்ளன. முதலாவது, "parce que" கொண்டு ஒரு முழு வாக்கியம் சேர்த்தல். இரண்டாவது, பெயரடைக்குப் (adjectif) பின் de, அதன் பின் அடிப்படை வினை: "Je suis content de te voir". மூன்றாவது, காரணத்தையே எழுவாயாக்குதல் (sujet): "Ça me rend heureux" (இது என்னை மகிழ்ச்சியாக்குகிறது). மருத்துவர், ஆசிரியர், சக ஊழியரிடம் உங்கள் மன நிலையை விளக்க இந்த மூன்று அமைப்புகளும் மிகவும் உதவுகின்றன.'
    }
  ],
  rules: [
    { fr: 'être + content(e) · heureux / heureuse · triste · fâché(e) · inquiet / inquiète · déçu(e)', ta: 'être + பெயரடை (adjectif)' },
    { fr: 'avoir peur · avoir honte · avoir hâte · en avoir marre', ta: 'avoir அமைப்புகள்' },
    { fr: 'être + adjectif + de + infinitif · avoir peur de + infinitif', ta: 'de + அடிப்படை வினை' },
    { fr: 'Ça me / te / le rend + adjectif', ta: 'ça me rend…' }
  ],
  formation: [
    { pattern: 'sujet + être + (très / un peu) + adjectif accordé + parce que …', ta: 'Elle est inquiète parce que son fils est malade.' },
    { pattern: 'sujet + avoir + peur / honte / hâte + de + infinitif', ta: 'J’ai hâte de voir ma famille.' }
  ],
  examples: [
    { fr: 'Je suis très content de te voir !', ta: 'உன்னைப் பார்த்ததில் மிகவும் மகிழ்ச்சி!' },
    { fr: 'Elle est inquiète parce que son fils n’est pas rentré.', ta: 'மகன் வீடு திரும்பாததால் அவள் கவலையாக இருக்கிறாள்.' },
    { fr: 'J’ai peur de parler en public.', ta: 'பொது இடத்தில் பேச எனக்குப் பயம்.' },
    { fr: 'Il est déçu de ses résultats.', ta: 'தன் முடிவுகளால் அவன் ஏமாற்றம் அடைந்திருக்கிறான்.' },
    { fr: 'J’ai hâte de retourner au Sri Lanka.', ta: 'இலங்கைக்குத் திரும்பிப் போக ஆவலாக இருக்கிறேன்.' },
    { fr: 'Ce film me rend toujours triste.', ta: 'இந்தப் படம் எப்போதும் என்னைச் சோகமாக்குகிறது.' },
    { fr: 'Je suis un peu stressé avant l’examen.', ta: 'தேர்வுக்கு முன் சற்று மன அழுத்தமாக இருக்கிறது.' },
    { fr: 'J’en ai marre de ce bruit !', ta: 'இந்தச் சத்தம் எனக்குச் சலித்துவிட்டது!' }
  ],
  comparison: {
    ta: 'être அல்லது avoir?',
    items: [
      { fr: 'Je suis content(e) / triste / fatigué(e).', ta: 'être + பெயரடை (adjectif)' },
      { fr: 'J’ai peur / honte / hâte.', ta: 'avoir + பெயர்ச்சொல்' },
      { fr: 'Ça me rend heureux.', ta: 'காரணம் எழுவாயாக (sujet)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ ___ peur des chiens.', options: ['ai', 'suis', 'fais'], answer: 0, explanation: 'சரியான வடிவம்: peur → avoir.' },
      { type: 'choice', prompt: 'Elle est ___ . (மகிழ்ச்சி)', options: ['content', 'contente', 'contents'], answer: 1, explanation: 'பெண் → contente.' },
      { type: 'choice', prompt: 'Il est ___ parce qu’il a perdu son travail. (சோகம்)', options: ['triste', 'heureux', 'surpris'], answer: 0, explanation: 'சோகம் → triste.' },
      { type: 'choice', prompt: 'Ça me ___ nerveux.', options: ['fait', 'rend', 'est'], answer: 1, explanation: 'ça me rend + பெயரடை (adjectif).' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je suis content ___ te voir.', answer: 'de', explanation: 'பெயரடை (adjectif) + de + அடிப்படை வினை.' },
      { type: 'fill', prompt: 'Ma mère est ___ . (inquiet, பெண்)', answer: 'inquiète', explanation: 'சரியான வடிவம்: inquiet → inquiète.' },
      { type: 'fill', prompt: 'J’ai ___ de partir en vacances. (ஆவல்)', answer: 'hâte', explanation: 'ஆவல் → avoir hâte de.' },
      { type: 'fill', prompt: 'Il a ___ de son erreur. (வெட்கம்)', answer: 'honte', explanation: 'வெட்கம் → avoir honte.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis peur la nuit.', answer: 'J’ai peur la nuit.', accept: ["J'ai peur la nuit."], explanation: 'சரியான வடிவம்: peur → avoir.' },
      { type: 'fix', prompt: 'Elles sont heureux.', answer: 'Elles sont heureuses.', explanation: 'பெண் பன்மை → heureuses.' },
      { type: 'translate', prompt: 'பொது இடத்தில் பேச எனக்குப் பயம்.', answer: 'J’ai peur de parler en public.', accept: ["J'ai peur de parler en public."], explanation: 'avoir peur de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'உன்னைப் பார்த்ததில் மகிழ்ச்சி.', answer: 'Je suis content de te voir.', accept: ['Je suis contente de te voir.', 'Je suis heureux de te voir.', 'Je suis heureuse de te voir.'], explanation: 'être content de + அடிப்படை வினை.' }
    ]
  },
  summary: [
    'être + பெயரடை (இணக்கத்துடன் — accord): content(e), triste, inquiet / inquiète.',
    'avoir peur, avoir honte, avoir hâte, en avoir marre.',
    'காரணம்: parce que, de + infinitif, ça me rend + பெயரடை (adjectif).'
  ],
  conversationTips: [
    { fr: 'Ça va ? Tu as l’air fatigué.', ta: 'நலமா? சோர்வாகத் தெரிகிறாய்.' },
    { fr: 'Ne t’inquiète pas, ça va aller.', ta: 'கவலைப்படாதே, எல்லாம் சரியாகிவிடும்.' },
    { fr: 'Je suis désolé pour toi.', ta: 'உனக்காக வருந்துகிறேன்.' }
  ]
};
