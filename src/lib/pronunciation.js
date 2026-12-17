// Laboratoire de prononciation : ce que la reconnaissance vocale du navigateur a compris, mot à mot,
// et des conseils sur les sons français difficiles pour des tamoulophones, choisis d'après
// l'ORTHOGRAPHE des mots non reconnus. Ce n'est pas une mesure de l'accent (aucun système
// d'évaluation validé n'est utilisé) : un mot « non reconnu » peut aussi venir du micro ou du bruit.

const plain = (text) => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const wordsOf = (text) => String(text ?? '').replace(/[’]/g, "'").split(/[\s'.,;:!?«»"()-]+/).filter(Boolean);

// [{ word, ok }] : chaque mot de la phrase modèle, reconnu ou non dans ce que le navigateur a entendu.
export function compareWords(target, heard) {
  const pool = wordsOf(heard).map(plain);
  return wordsOf(target).map((word) => {
    const index = pool.indexOf(plain(word));
    if (index !== -1) pool.splice(index, 1);
    return { word, ok: index !== -1 };
  });
}

// Règles : test sur le mot (minuscules, avec accents), conseil en tamoul avec un exemple français.
const RULES = [
  { id: 'u', test: (w) => /(^|[^aeo])u/.test(w.replace(/qu/g, '')), ta: '« u » (tu, rue): உதடுகளைக் குவித்து வைத்துக்கொண்டு « இ » என்று சொல்லுங்கள். « ஊ » அல்ல: tu ≠ tout.' },
  { id: 'ou', test: (w) => /ou/.test(w), ta: '« ou » (vous, rouge) = « ஊ » ஒலி; உதடுகள் முன்னால் குவிந்திருக்கும்.' },
  { id: 'nasal-an', test: (w) => /(an|am|en|em)(?![aeiouyn])/.test(w), ta: '« an / en » (enfant, temps): மூக்கின் வழியாக « ஆ » — இறுதியில் « ன் » ஒலிக்கக் கூடாது.' },
  { id: 'nasal-on', test: (w) => /(on|om)(?![aeiouyn])/.test(w), ta: '« on » (bonjour, nom): உதடுகளைக் குவித்து மூக்கின் வழியாக « ஓ » — « ன் » இல்லை.' },
  { id: 'nasal-in', test: (w) => /(in|im|ain|ein|un)(?![aeiouyn])/.test(w), ta: '« in / ain / un » (vin, pain, un): மூக்கின் வழியாக « எ » — « இன் » அல்ல.' },
  { id: 'r', test: (w) => /r/.test(w), ta: '« r » (rue, Paris): நாக்கைச் சுழற்ற வேண்டாம்; தொண்டையின் பின்பகுதியில், வாய் கொப்பளிப்பது போல மென்மையாக.' },
  { id: 'eu', test: (w) => /(eu|œu|œ)/.test(w), ta: '« eu » (deux, sœur): « எ » சொல்லும்போது உதடுகளைக் குவியுங்கள்; தமிழில் இந்த ஒலி இல்லை.' },
  { id: 'gn', test: (w) => /gn/.test(w), ta: '« gn » (montagne) = « ஞ » ஒலி.' },
  { id: 'j', test: (w) => /(^|[^d])j|g[eiy]/.test(w), ta: '« j / ge » (je, rouge): « ஷ » ஒலியைக் குரலுடன் (அதிர்வுடன்) சொல்லுங்கள்; « ஜ » அல்ல.' },
  { id: 'e-ferme', test: (w) => /é|er$|ez$/.test(w), ta: '« é / -er / -ez » (café, parler) = மூடிய « ஏ »; இறுதி r, z ஒலிக்காது.' },
  { id: 'final', test: (w) => w.length > 3 && /[stdxp]$/.test(w) && !/(ss|st)$/.test(w), ta: 'சொல்லின் இறுதி s, t, d, x, p பெரும்பாலும் ஒலிக்காது (petit, grand, deux, beaucoup).' },
  { id: 'h', test: (w) => /^h/.test(w), ta: 'தொடக்க « h » ஒலிக்காது (hôpital = « ஓபிதால் »).' }
];

// Conseils (au plus `max`) pour les mots non reconnus ; liaison si la phrase en contient une possible.
export function soundTips(missedWords, sentence = '', max = 3) {
  const tips = [];
  for (const rule of RULES) {
    if (missedWords.some((word) => rule.test(word.toLowerCase()))) tips.push({ id: rule.id, ta: rule.ta });
  }
  if (/\b(les|des|nous|vous|ils|elles|un|mon|ton|son|deux|trois|très|en)\s+[aeiouyéèêh]/i.test(sentence)) {
    tips.push({ id: 'liaison', ta: 'இணைப்பு ஒலி (liaison): « les enfants » = « லே-ச-ஆன்ஃபான் », « vous avez » = « வு-ச-அவே » — அடுத்த சொல் உயிரெழுத்தில் தொடங்கினால் முந்தைய இறுதி எழுத்து ஒலிக்கும்.' });
  }
  return tips.slice(0, max);
}
