// Scénarios des 3 vidéos d'essai (A1), repris du document « Scénarios vidéo A1 — essai ».
// Chaque partie = une image + la voix tamoule (ta), puis la voix française lente (fr).
// `pause` (secondes, ≤ 5) : silence après la voix tamoule, pour que l'élève réponde.
// visual : ce qui est affiché en grand (emoji + lignes ; « fr: » en bleu, « ok: » vert, « no: » barré).
export const VIDEOS = [
  {
    id: 'a1-08',
    lesson: 'A1-8',
    title: { ta: '-er வினைகள் — நிகழ்காலம்', fr: 'Le présent des verbes en -ER' },
    parts: [
      {
        scene: 'தலைப்பு',
        visual: { emoji: '🇫🇷', lines: ['fr:Le présent des verbes en -ER', '-er வினைகள் — நிகழ்காலம்'] },
        ta: 'வணக்கம்! இன்று பிரெஞ்சில் மிக முக்கியமான வினைகளைக் கற்போம்: -er-இல் முடியும் வினைகள்.',
        fr: 'Le présent des verbes en -ER.'
      },
      {
        scene: 'விதி',
        visual: { emoji: '✂️', lines: ['fr:parler → parl-', 'fr:je -e · tu -es · il / elle -e', 'fr:nous -ons · vous -ez · ils / elles -ent'] },
        ta: 'பெரும்பாலான பிரெஞ்சு வினைகள் -er-இல் முடிகின்றன: parler, aimer, habiter. முதலில் -er-ஐ நீக்குங்கள்: parler → parl-. பிறகு எழுவாய்க்கு ஏற்ற முடிவைச் சேருங்கள்: je -e, tu -es, il / elle -e, nous -ons, vous -ez, ils / elles -ent.',
        fr: 'Je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.'
      },
      {
        scene: 'ஒப்பீடு',
        visual: { emoji: '🍚 → 🍛', lines: ['சாதம் · இட்லி · தோசை · புட்டு', 'அரிசி = fr:parl-', 'சமைக்கும் முறை = fr:-e, -es, -ons, -ez, -ent'] },
        ta: 'அரிசியை நினைத்துப் பாருங்கள். அதே அரிசியிலிருந்து சாதம், இட்லி, தோசை, புட்டு என்று பல உணவுகள் செய்கிறோம். பிரெஞ்சு வினையும் அப்படித்தான்: parl- என்பது அரிசி; -e, -es, -ons, -ez என்ற முடிவுகள் சமைக்கும் முறைகள். யார் சாப்பிடப் போகிறார்கள் — je, tu, nous, vous — என்பதைப் பொறுத்து, முடிவு மாறும்.'
      },
      {
        scene: 'எடுத்துக்காட்டுகள்',
        visual: { emoji: '🗣️', lines: ['fr:Je parle tamoul.', 'fr:Nous habitons à Paris.', 'fr:Ils travaillent tôt le matin.'] },
        ta: 'ஒவ்வொரு வாக்கியத்தையும் கேட்டுத் திரும்பச் சொல்லுங்கள். நான் தமிழ் பேசுகிறேன். நாங்கள் பாரிஸில் வசிக்கிறோம். அவர்கள் அதிகாலையில் வேலை செய்கிறார்கள்.',
        fr: 'Je parle tamoul. Nous habitons à Paris. Ils travaillent tôt le matin.'
      },
      {
        scene: 'அடிக்கடி வரும் தவறு',
        visual: { emoji: '🔇', lines: ['no:ils parl-ent', 'ok:ils parlent = « il parl »', '-e, -es, -ent ஒலிக்காது'] },
        ta: 'கவனியுங்கள்: -e, -es, -ent என்ற முடிவுகள் ஒலிக்காது. il parle, tu parles, ils parlent — மூன்றும் ஒரே மாதிரி ஒலிக்கின்றன. ils parlent என்பதில் -ent ஒலிக்கக் கூடாது.',
        fr: 'Il parle. Ils parlent.'
      },
      {
        scene: 'சிறு பயிற்சி',
        visual: { emoji: '⏸️', lines: ['fr:Nous ___ (aimer) le cinéma.', 'வீடியோவை நிறுத்திப் பதில் சொல்லுங்கள்'] },
        ta: 'வீடியோவை நிறுத்திப் பதில் சொல்லுங்கள்: nous-உடன் aimer எப்படி மாறும்?',
        pause: 4
      },
      {
        scene: 'விடை',
        visual: { emoji: '✅', lines: ['ok:Nous aimons le cinéma.'] },
        ta: 'சரி: nous aimons!',
        fr: 'Nous aimons le cinéma.'
      },
      {
        scene: 'முடிவு',
        visual: { emoji: '🍚', lines: ['fr:parl- + -e, -es, -e, -ons, -ez, -ent'] },
        ta: 'அடிப்படையைக் கண்டுபிடித்து, முடிவைச் சேருங்கள் — அரிசியிலிருந்து உணவு செய்வது போல! அடுத்த பாடத்தில் சந்திப்போம்.',
        fr: 'À bientôt !'
      }
    ]
  },
  {
    id: 'a1-06',
    lesson: 'A1-6',
    title: { ta: 'être மற்றும் avoir', fr: 'Être et avoir' },
    parts: [
      {
        scene: 'தலைப்பு',
        visual: { emoji: '💧 🫧', lines: ['fr:Être et avoir', 'être மற்றும் avoir'] },
        ta: 'வணக்கம்! இன்று பிரெஞ்சின் இரண்டு மிக முக்கியமான வினைகளைக் கற்போம்: être மற்றும் avoir.',
        fr: 'Être et avoir.'
      },
      {
        scene: 'ஒப்பீடு',
        visual: { emoji: '💧 🙂 🫧', lines: ['தண்ணீர் = fr:être', 'ஆக்ஸிஜன் = fr:avoir'] },
        ta: 'தண்ணீரும் ஆக்ஸிஜனும் இல்லாமல் நாம் வாழ முடியாது. அதுபோல, être மற்றும் avoir இல்லாமல் பிரெஞ்சில் பேசவே முடியாது!'
      },
      {
        scene: 'விதி: être',
        visual: { emoji: '💧', lines: ['fr:je suis · tu es · il / elle est', 'fr:nous sommes · vous êtes · ils / elles sont'] },
        ta: 'être (இரு) — நீங்கள் யார், எப்படி இருக்கிறீர்கள், எங்கே இருக்கிறீர்கள் என்று சொல்லும். இதன் வடிவங்கள் ஒழுங்கற்றவை; மனப்பாடம் செய்ய வேண்டும்.',
        fr: 'Je suis, tu es, il est, nous sommes, vous êtes, ils sont.'
      },
      {
        scene: 'விதி: avoir',
        visual: { emoji: '🫧', lines: ['fr:j’ai · tu as · il / elle a', 'fr:nous avons · vous avez · ils / elles ont'] },
        ta: 'avoir (உடையவராக இரு) — உங்களிடம் என்ன இருக்கிறது என்று சொல்லும். உயிரெழுத்துக்கு முன் je → j’ ஆகும்: j’ai.',
        fr: 'J’ai, tu as, il a, nous avons, vous avez, ils ont.'
      },
      {
        scene: 'எடுத்துக்காட்டுகள்',
        visual: { emoji: '🗣️', lines: ['💧 fr:Je suis étudiant.', '💧 fr:Nous sommes à la maison.', '🫧 fr:J’ai un frère.'] },
        ta: 'கேட்டுத் திரும்பச் சொல்லுங்கள். நான் மாணவன். நாங்கள் வீட்டில் இருக்கிறோம். எனக்கு ஒரு சகோதரர் இருக்கிறார்.',
        fr: 'Je suis étudiant. Nous sommes à la maison. J’ai un frère.'
      },
      {
        scene: 'அடிக்கடி வரும் தவறு',
        visual: { emoji: '⚠️', lines: ['no:Je suis 30 ans', 'ok:J’ai 30 ans', 'no:Je suis froid', 'ok:J’ai froid'] },
        ta: 'தமிழில் "எனக்கு 30 வயது" என்கிறோம். பிரெஞ்சில் வயது, பசி, தாகம், குளிர் — இவை எல்லாம் நம்மிடம் "இருக்கிறவை": அதனால் avoir.',
        fr: 'J’ai trente ans. J’ai froid.'
      },
      {
        scene: 'சிறு பயிற்சி',
        visual: { emoji: '⏸️', lines: ['fr:Tu ___ faim ?', 'fr:être ou avoir ?'] },
        ta: 'வீடியோவை நிறுத்திப் பதில் சொல்லுங்கள்: பசி — être அல்லது avoir?',
        pause: 4
      },
      {
        scene: 'விடை',
        visual: { emoji: '✅', lines: ['ok:Tu as faim ?'] },
        ta: 'சரி: Tu as faim ?',
        fr: 'Tu as faim ?'
      },
      {
        scene: 'முடிவு',
        visual: { emoji: '💧 🫧', lines: ['fr:être = நீங்கள் யார்', 'fr:avoir = உங்களிடம் என்ன இருக்கிறது'] },
        ta: 'être = நீங்கள் யார்; avoir = உங்களிடம் என்ன இருக்கிறது. பின்னால் வரும் இறந்த காலத்திலும் (passé composé) இவை இரண்டும் தேவைப்படும் — அதனால் இப்போதே நன்றாகக் கற்றுக்கொள்ளுங்கள்!',
        fr: 'À bientôt !'
      }
    ]
  },
  {
    id: 'a1-07',
    lesson: 'A1-7',
    title: { ta: 'le, la, les', fr: 'Les articles définis' },
    parts: [
      {
        scene: 'தலைப்பு',
        visual: { emoji: '🌳', lines: ['fr:Les articles définis', 'fr:le · la · les'] },
        ta: 'வணக்கம்! இன்று le, la, les என்ற சிறிய சொற்களைக் கற்போம். இவை பிரெஞ்சில் எல்லா இடத்திலும் வரும்!',
        fr: 'Le, la, les.'
      },
      {
        scene: 'ஒப்பீடு',
        visual: { emoji: '🏡 🌳', lines: ['அந்த மரம் = fr:l’arbre'] },
        ta: 'உங்கள் வீட்டுத் தோட்டத்தில் ஒரு மாமரம் இருக்கிறது என்று நினையுங்கள். "அந்த மரம்" என்று சொல்லும்போது, எல்லோருக்கும் தெரிந்த அந்த ஒரு மரத்தைக் குறிக்கிறோம். le, la, les அதே வேலையைச் செய்கின்றன: தெரிந்த, குறிப்பிட்ட ஒன்றைக் காட்டுகின்றன.',
        fr: 'L’arbre du jardin.'
      },
      {
        scene: 'விதி',
        visual: { emoji: '📘', lines: ['fr:le jardin · la maison · les fleurs', 'fr:l’arbre · l’école (உயிரெழுத்துக்கு முன்)'] },
        ta: 'le — ஆண்பால் ஒருமை: le jardin. la — பெண்பால் ஒருமை: la maison. les — பன்மை, ஆண்பால் பெண்பால் இரண்டுக்கும்: les fleurs. உயிரெழுத்து அல்லது ஊமை h-க்கு முன் le, la → l’: l’arbre, l’école.',
        fr: 'Le jardin. La maison. Les fleurs. L’arbre. L’école.'
      },
      {
        scene: 'எடுத்துக்காட்டுகள்',
        visual: { emoji: '🗣️', lines: ['fr:L’arbre est dans le jardin.', 'fr:Les fleurs sont belles.', 'fr:La maison est grande.'] },
        ta: 'கேட்டுத் திரும்பச் சொல்லுங்கள். மரம் தோட்டத்தில் இருக்கிறது. பூக்கள் அழகாக இருக்கின்றன. வீடு பெரியது.',
        fr: 'L’arbre est dans le jardin. Les fleurs sont belles. La maison est grande.'
      },
      {
        scene: 'அடிக்கடி வரும் தவறு',
        visual: { emoji: '☕', lines: ['no:J’aime café.', 'ok:J’aime le café.'] },
        ta: 'தமிழில் "எனக்குக் காபி பிடிக்கும்" — குறிச்சொல் இல்லை. ஆனால் பிரெஞ்சில் பொதுவாக ஒன்றைப் பற்றிப் பேசும்போதும் (விருப்பம், வெறுப்பு) le, la, les தேவை.',
        fr: 'J’aime le café. J’aime les fruits.'
      },
      {
        scene: 'சிறு பயிற்சி',
        visual: { emoji: '⏸️', lines: ['fr:___ école est loin.', 'fr:le, la ou l’ ?'] },
        ta: 'வீடியோவை நிறுத்திப் பதில் சொல்லுங்கள்: école உயிரெழுத்தில் தொடங்குகிறது…',
        pause: 4
      },
      {
        scene: 'விடை',
        visual: { emoji: '✅', lines: ['ok:L’école est loin.'] },
        ta: 'சரி: l’école!',
        fr: 'L’école est loin.'
      },
      {
        scene: 'முடிவு',
        visual: { emoji: '🏡 🌳 🌸', lines: ['fr:l’arbre · les fleurs · la maison'] },
        ta: 'தெரிந்த ஒன்றுக்கு le, la, les — "அந்த" போல. புதிய சொல்லைக் கற்கும்போதே அதன் le / la-வையும் சேர்த்துக் கற்றுக்கொள்ளுங்கள்!',
        fr: 'À bientôt !'
      }
    ]
  }
];
