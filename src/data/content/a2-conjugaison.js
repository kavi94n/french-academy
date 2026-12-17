// A2 – Conjugaison (programme topics not covered by the original lessons).

export default [
  {
    id: 32,
    cover: '🧗',
    title: 'ஒழுங்கற்ற வினைகள் — நிகழ்காலம்',
    french: 'Présent des verbes irréguliers',
    description: 'voir, savoir, connaître, dire, mettre, boire, écrire...',
    explanation: [
      'அடிக்கடி வரும் ஒழுங்கற்ற வினைகளை மனப்பாடம் செய்ய வேண்டும். பல வினைகளுக்கு nous/vous வடிவில் அடிப்பகுதி மாறும்: boire → nous buvons, ils boivent.',
      'savoir, connaître — வேறுபாடு: savoir = ஒரு தகவல் / திறன் தெரிதல் (Je sais nager, Je sais où il habite); connaître = ஒரு நபர் / இடம் தெரிதல் (Je connais Paul, Je connais Paris).',
      'ஒரே குழு வினைகள்: mettre → permettre, promettre; écrire → décrire; dire (vous dites!).'
    ],
    visuals: [
      {
        type: 'table',
        title: 'நான்கு முக்கிய வினைகள்',
        headers: ['', 'voir', 'savoir', 'connaître', 'dire'],
        rows: [
          ['je', 'vois', 'sais', 'connais', 'dis'],
          ['tu', 'vois', 'sais', 'connais', 'dis'],
          ['il / elle', 'voit', 'sait', 'connaît', 'dit'],
          ['nous', 'voyons', 'savons', 'connaissons', 'disons'],
          ['vous', 'voyez', 'savez', 'connaissez', '|dites|'],
          ['ils / elles', 'voient', 'savent', 'connaissent', 'disent']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🧠', fr: 'Je sais où est la gare.', ta: 'ரயில் நிலையம் எங்கே என்று எனக்குத் தெரியும்.' },
      { emoji: '🤝', fr: 'Je connais ton frère.', ta: 'எனக்கு உன் சகோதரனைத் தெரியும்.' },
      { emoji: '🧥', fr: 'Je mets mon manteau.', ta: 'நான் என் மேலங்கியை அணிகிறேன்.' },
      { emoji: '🥛', fr: 'Ils boivent du lait.', ta: 'அவர்கள் பால் குடிக்கிறார்கள்.' },
      { emoji: '✍️', fr: 'Elle écrit un message.', ta: 'அவள் ஒரு செய்தி எழுதுகிறாள்.' },
      { emoji: '💬', fr: 'Qu’est-ce que vous dites ?', ta: 'நீங்கள் என்ன சொல்கிறீர்கள்?' }
    ],
    quiz: [
      { question: 'Je ___ Marie depuis longtemps.', options: ['sais', 'connais', 'vois'], answer: 1 },
      { question: 'Vous ___ la vérité. (dire)', options: ['disez', 'dites', 'dissez'], answer: 1 },
      { question: 'Nous ___ de l’eau. (boire)', options: ['boivons', 'buvons', 'boirons'], answer: 1 }
    ]
  },
  {
    id: 33,
    cover: '🚪',
    title: 'être உடன் கடந்த காலம்',
    french: 'Passé composé avec être',
    description: 'இயக்க வினைகளும் பிரதிபலிப்பு வினைகளும்.',
    explanation: [
      'சுமார் 16 இயக்க / நிலை மாற்ற வினைகள் "être" உடன்: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer, devenir, revenir.',
      'நினைவில் வைக்க ஒரு "வீடு" படம்: ஒருவர் பிறக்கிறார் (naître), வீட்டுக்குள் நுழைகிறார் (entrer), மாடி ஏறுகிறார் (monter), விழுகிறார் (tomber), வெளியேறுகிறார் (sortir)...',
      'participe passé எழுவாய்க்கு (sujet) ஏற்ப மாறும்: "Elle est arrivée." "Nous sommes allés." எல்லாப் பிரதிபலிப்பு வினைகளும் être உடன்: "Je me suis levé(e)."'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'être உடன் வரும் இயக்க வினைகள்',
        items: [
          { emoji: '👶', fr: 'naître → né', ta: 'பிறத்தல்' },
          { emoji: '🚪', fr: 'entrer → entré', ta: 'நுழைதல்' },
          { emoji: '🪜', fr: 'monter → monté', ta: 'ஏறுதல்' },
          { emoji: '⬇️', fr: 'descendre → descendu', ta: 'இறங்குதல்' },
          { emoji: '🤕', fr: 'tomber → tombé', ta: 'விழுதல்' },
          { emoji: '🏠', fr: 'rester → resté', ta: 'தங்குதல்' },
          { emoji: '🚶', fr: 'sortir → sorti', ta: 'வெளியேறுதல்' },
          { emoji: '⚰️', fr: 'mourir → mort', ta: 'இறத்தல்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je suis né à Coimbatore.', ta: 'நான் கோயம்புத்தூரில் பிறந்தேன்.' },
      { fr: 'Elle est montée au troisième étage.', ta: 'அவள் மூன்றாவது மாடிக்கு ஏறினாள்.' },
      { fr: 'Nous sommes restés une semaine.', ta: 'நாங்கள் ஒரு வாரம் தங்கினோம்.' },
      { fr: 'Ils sont devenus médecins.', ta: 'அவர்கள் மருத்துவர்கள் ஆனார்கள்.' },
      { fr: 'Tu es sorti hier soir ?', ta: 'நேற்றிரவு வெளியே போனாயா?' }
    ],
    quiz: [
      { question: 'Nous ___ arrivés à midi.', options: ['avons', 'sommes', 'êtes'], answer: 1 },
      { question: 'Elle ___ tombée dans la rue.', options: ['a', 'est', 'était'], answer: 1 },
      { question: 'mourir இன் participe passé —', options: ['mouru', 'mort', 'mouri'], answer: 1 }
    ]
  },
  {
    id: 34,
    cover: '🎞️',
    title: 'Imparfait — அறிமுகம்',
    french: 'Imparfait : introduction',
    description: 'கடந்த காலப் பழக்கம், விவரணை, பின்னணி.',
    explanation: [
      'உருவாக்கம்: nous வடிவம் (நிகழ்காலம்) - "ons" + -ais, -ais, -ait, -ions, -iez, -aient: nous parlons → je parlais; nous faisons → je faisais.',
      'ஒரே ஒழுங்கற்ற வினை: être → j’étais, tu étais, il était, nous étions, vous étiez, ils étaient.',
      'பயன்: கடந்த காலப் பழக்கம் ("Avant, je jouais au cricket"), விவரணை ("Il faisait beau, la mer était calme"), வயது / உணர்வு ("J’avais dix ans", "J’étais content").'
    ],
    visuals: [
      {
        type: 'table',
        title: 'Imparfait முடிவுகள்',
        headers: ['', 'parler', 'avoir', 'être'],
        rows: [
          ['je / j’', 'parl|ais|', 'av|ais|', 'ét|ais|'],
          ['tu', 'parl|ais|', 'av|ais|', 'ét|ais|'],
          ['il / elle', 'parl|ait|', 'av|ait|', 'ét|ait|'],
          ['nous', 'parl|ions|', 'av|ions|', 'ét|ions|'],
          ['vous', 'parl|iez|', 'av|iez|', 'ét|iez|'],
          ['ils / elles', 'parl|aient|', 'av|aient|', 'ét|aient|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '👦', fr: 'Quand j’étais petit, j’habitais à Trichy.', ta: 'சிறுவனாக இருந்தபோது திருச்சியில் வசித்தேன்.' },
      { emoji: '🏏', fr: 'Le dimanche, nous jouions au cricket.', ta: 'ஞாயிறுதோறும் நாங்கள் கிரிக்கெட் விளையாடுவோம்.' },
      { emoji: '☀️', fr: 'Il faisait très chaud.', ta: 'மிகவும் வெப்பமாக இருந்தது.' },
      { emoji: '🎂', fr: 'J’avais dix ans.', ta: 'எனக்குப் பத்து வயது.' },
      { emoji: '📺', fr: 'Avant, on regardait peu la télé.', ta: 'முன்பு நாம் டிவி குறைவாகவே பார்த்தோம்.' }
    ],
    quiz: [
      { question: 'Nous ___ à Madurai. (habiter, imparfait)', options: ['habitions', 'habitons', 'habitaient'], answer: 0 },
      { question: 'Il ___ beau. (faire, imparfait)', options: ['fait', 'faisait', 'faisais'], answer: 1 },
      { question: 'Tu ___ fatigué. (être, imparfait)', options: ['étais', 'était', 'es'], answer: 0 }
    ]
  },
  {
    id: 35,
    cover: '🎬',
    title: 'Passé composé அல்லது Imparfait?',
    french: 'Passé composé et imparfait : première distinction',
    description: 'நிகழ்வு / பின்னணி.',
    explanation: [
      'Passé composé = ஒரு முடிந்த, குறிப்பிட்ட நிகழ்வு (என்ன நடந்தது?): "Hier, j’ai vu Paul."',
      'Imparfait = பின்னணி, விவரணை, பழக்கம் (எப்படி இருந்தது?): "Il pleuvait. J’étais fatigué."',
      'ஒரு கதையில் இரண்டும் சேர்ந்து வரும்: "Je regardais la télé (பின்னணி) quand le téléphone a sonné (நிகழ்வு)."'
    ],
    visuals: [
      {
        type: 'timeline',
        title: 'பின்னணி + நிகழ்வு',
        points: [
          { at: 50, span: [10, 85], fr: 'je dormais', ta: 'imparfait — நீண்ட பின்னணி' },
          { at: 60, fr: 'le réveil a sonné', ta: 'passé composé — நிகழ்வு' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Il faisait beau, alors nous sommes allés à la plage.', ta: 'வானிலை நன்றாக இருந்தது, அதனால் கடற்கரைக்குச் சென்றோம்.' },
      { fr: 'Je lisais quand tu as appelé.', ta: 'நீ அழைத்தபோது நான் படித்துக்கொண்டிருந்தேன்.' },
      { fr: 'Avant, je fumais. Un jour, j’ai arrêté.', ta: 'முன்பு புகைப்பேன். ஒரு நாள் நிறுத்தினேன்.' },
      { fr: 'Elle était triste parce qu’elle avait perdu son chat.', ta: 'பூனையைத் தொலைத்ததால் அவள் சோகமாக இருந்தாள்.' },
      { fr: 'D’habitude, je prenais le bus, mais ce jour-là, j’ai pris un taxi.', ta: 'வழக்கமாகப் பேருந்தில் போவேன், ஆனால் அன்று டாக்ஸியில் போனேன்.' },
      { fr: 'Il pleuvait quand nous sommes sortis.', ta: 'நாங்கள் வெளியே போனபோது மழை பெய்துகொண்டிருந்தது.' }
    ],
    quiz: [
      { question: 'Quand j’étais enfant, je ___ souvent au parc. (aller)', options: ['suis allé', 'allais'], answer: 1 },
      { question: 'Hier soir, nous ___ un bon film. (voir)', options: ['avons vu', 'voyions'], answer: 0 },
      { question: 'Il ___ quand je suis arrivé. (dormir)', options: ['a dormi', 'dormait'], answer: 1 }
    ]
  },
  {
    id: 36,
    cover: '🔭',
    title: 'Futur simple — அறிமுகம்',
    french: 'Futur simple : introduction',
    description: 'je parlerai, tu finiras — எதிர்காலம்.',
    explanation: [
      'உருவாக்கம்: infinitif + -ai, -as, -a, -ons, -ez, -ont: parler → je parlerai, finir → je finirai. "-re" வினைகள் "e" ஐ இழக்கும்: prendre → je prendrai.',
      'முக்கிய ஒழுங்கற்றவை: être → je serai, avoir → j’aurai, aller → j’irai, faire → je ferai, venir → je viendrai, pouvoir → je pourrai, voir → je verrai.',
      'Futur proche (je vais partir) = விரைவில் / உறுதியானது; futur simple (je partirai) = தொலைவான / பொதுவான எதிர்காலம், வாக்குறுதி, கணிப்பு.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'Futur proche அல்லது Futur simple?',
        columns: [
          { title: 'Futur proche', tone: 'blue', items: [{ emoji: '⏱️', fr: 'Je vais manger.', ta: 'சிறிது நேரத்தில்' }, { emoji: '🌧️', fr: 'Il va pleuvoir.', ta: 'உறுதியான அறிகுறி' }] },
          { title: 'Futur simple', tone: 'green', items: [{ emoji: '🔭', fr: 'Un jour, je visiterai Paris.', ta: 'தொலைவான எதிர்காலம்' }, { emoji: '🤞', fr: 'Je t’appellerai.', ta: 'வாக்குறுதி' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Demain, il fera beau.', ta: 'நாளை வானிலை நன்றாக இருக்கும்.' },
      { fr: 'Je serai médecin.', ta: 'நான் மருத்துவர் ஆவேன்.' },
      { fr: 'Nous irons en France l’année prochaine.', ta: 'அடுத்த ஆண்டு நாங்கள் பிரான்ஸ் செல்வோம்.' },
      { fr: 'Tu auras vingt ans en mai.', ta: 'மே மாதம் உனக்கு இருபது வயதாகும்.' },
      { fr: 'Je te téléphonerai ce soir.', ta: 'இன்று மாலை உனக்குப் போன் செய்வேன்.' }
    ],
    quiz: [
      { question: 'Je ___ demain. (venir, futur simple)', options: ['venirai', 'viendrai', 'viens'], answer: 1 },
      { question: 'Ils ___ contents. (être, futur simple)', options: ['seront', 'sont', 'serons'], answer: 0 },
      { question: 'prendre → nous ___', options: ['prenderons', 'prendrons', 'prenons'], answer: 1 }
    ]
  },
  {
    id: 37,
    cover: '🛑',
    title: 'கட்டளை — நேர்மறையும் எதிர்மறையும் (négation)',
    french: 'Impératif affirmatif et négatif',
    description: 'Fais-le ! Ne le fais pas ! — சுட்டுப்பெயர்களுடன் (pronom).',
    explanation: [
      'நேர்மறைக் கட்டளையில் சுட்டுப்பெயர் (pronom) வினைக்குப் பின் "-" உடன்: "Regarde-moi !" "Prends-le !" "Donne-lui le livre." me/te → moi/toi.',
      'எதிர்மறைக் (négation) கட்டளையில் சுட்டுப்பெயர் (pronom) வினைக்கு முன்: "Ne me regarde pas !" "Ne le prends pas !"',
      'பிரதிபலிப்பு வினைகள்: "Lève-toi !" → "Ne te lève pas !" "Asseyez-vous." → "Ne vous asseyez pas."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'சுட்டுப்பெயரின் (pronom) இடம்',
        columns: [
          { title: 'நேர்மறை ✅', tone: 'green', items: [{ fr: 'Écoute-moi !' }, { fr: 'Mange-le !' }, { fr: 'Lève-toi !' }] },
          { title: 'எதிர்மறை (négation) ❌', tone: 'pink', items: [{ fr: 'Ne m’écoute pas !' }, { fr: 'Ne le mange pas !' }, { fr: 'Ne te lève pas !' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '👂', fr: 'Écoutez-moi bien.', ta: 'நான் சொல்வதைக் கவனமாகக் கேளுங்கள்.' },
      { emoji: '⏰', fr: 'Réveille-toi !', ta: 'எழுந்திரு!' },
      { emoji: '😟', fr: 'Ne t’inquiète pas.', ta: 'கவலைப்படாதே.' },
      { emoji: '🙊', fr: 'Ne le dis à personne !', ta: 'இதை யாரிடமும் சொல்லாதே!' },
      { emoji: '📲', fr: 'Appelle-moi demain.', ta: 'நாளை என்னை அழை.' }
    ],
    quiz: [
      { fr: '« Tu me regardes » → impératif affirmatif', question: '"Tu me regardes" → நேர்மறைக் கட்டளை', options: ['Regarde-me !', 'Regarde-moi !', 'Me regarde !'], answer: 1 },
      { question: '"Ne t’inquiète pas" —', options: ['கவலைப்படு!', 'கவலைப்படாதே', 'கவனி!'], answer: 1 },
      { fr: 'Forme négative : « Assieds-toi ! » →', question: 'எதிர்மறை (négation): "Assieds-toi !" →', options: ['Ne t’assieds pas !', 'Ne assieds-toi pas !', 'Assieds-toi pas !'], answer: 0 }
    ]
  },
  {
    id: 38,
    cover: '🪞',
    title: 'பிரதிபலிப்பு வினைகள் — கடந்த காலம்',
    french: 'Les verbes pronominaux au passé composé',
    description: 'Je me suis levé(e) — எப்போதும் être உடன்.',
    explanation: [
      'எல்லாப் பிரதிபலிப்பு வினைகளும் passé composé இல் "être" உடன்: se lever → je me suis levé(e).',
      'அமைப்பு: எழுவாய் (sujet) + me/te/se/nous/vous + être + participe passé: "Elle s’est réveillée tôt." "Nous nous sommes amusés."',
      'எதிர்மறை (négation): ne + சுட்டுப்பெயர் (pronom) + être + pas + participe passé: "Je ne me suis pas couché tard."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'se lever — passé composé',
        headers: ['', 'se lever'],
        rows: [
          ['je', 'me |suis| levé(e)'],
          ['tu', 't’|es| levé(e)'],
          ['il / elle', 's’|est| levé(e)'],
          ['nous', 'nous |sommes| levé(e)s'],
          ['vous', 'vous |êtes| levé(e)(s)'],
          ['ils / elles', 'se |sont| levé(e)s']
        ]
      }
    ],
    vocabulary: [
      { emoji: '⏰', fr: 'Je me suis réveillé à 6 heures.', ta: 'நான் 6 மணிக்கு விழித்தேன்.' },
      { emoji: '🚿', fr: 'Elle s’est douchée.', ta: 'அவள் குளித்தாள்.' },
      { emoji: '🎉', fr: 'Nous nous sommes bien amusés.', ta: 'நாங்கள் நன்றாக மகிழ்ந்தோம்.' },
      { emoji: '💑', fr: 'Ils se sont mariés en 2020.', ta: 'அவர்கள் 2020 இல் திருமணம் செய்தனர்.' },
      { emoji: '🛌', fr: 'Je ne me suis pas couché tard.', ta: 'நான் தாமதமாகத் தூங்கவில்லை.' }
    ],
    quiz: [
      { question: 'Elle ___ levée tôt.', options: ['a', 's’est', 'est'], answer: 1 },
      { question: 'Nous nous ___ promenés.', options: ['avons', 'sommes', 'êtes'], answer: 1 },
      { question: 'Marie s’est ___ . (habiller)', options: ['habillé', 'habillée', 'habillés'], answer: 1 }
    ]
  },
  {
    id: 39,
    cover: '🎩',
    title: 'மரியாதை நிபந்தனை வினை',
    french: 'Conditionnel de politesse : je voudrais, j’aimerais',
    description: 'மரியாதையாகக் கேட்பதும் விரும்புவதும்.',
    explanation: [
      '"Je veux" சில நேரம் கடுமையாக ஒலிக்கும். மரியாதையாக: "Je voudrais un café" (vouloir → conditionnel).',
      'விருப்பம் சொல்ல: "J’aimerais visiter Paris" (aimer → j’aimerais). கேட்க: "Pourriez-vous m’aider ?", "Est-ce que je pourrais...?"',
      'அறிவுரை: "Tu devrais te reposer" (devoir → tu devrais). இவை எல்லாம் -ais, -ait, -ions, -iez, -aient முடிவுகளுடன்.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'நேரடி → மரியாதை',
        columns: [
          { title: 'நேரடி', tone: 'pink', items: [{ fr: 'Je veux un thé.' }, { fr: 'Vous pouvez m’aider ?' }, { fr: 'Tu dois dormir.' }] },
          { title: 'மரியாதை', tone: 'green', items: [{ fr: 'Je voudrais un thé.' }, { fr: 'Pourriez-vous m’aider ?' }, { fr: 'Tu devrais dormir.' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '☕', fr: 'Je voudrais un thé, s’il vous plaît.', ta: 'எனக்கு ஒரு தேநீர் வேண்டும், தயவுசெய்து.' },
      { emoji: '🗼', fr: 'J’aimerais voir la tour Eiffel.', ta: 'நான் ஈஃபிள் கோபுரத்தைப் பார்க்க விரும்புகிறேன்.' },
      { emoji: '🤝', fr: 'Pourriez-vous répéter ?', ta: 'மீண்டும் சொல்ல முடியுமா?' },
      { emoji: '🪑', fr: 'Est-ce que je pourrais m’asseoir ici ?', ta: 'நான் இங்கே உட்காரலாமா?' },
      { emoji: '💡', fr: 'Vous devriez essayer.', ta: 'நீங்கள் முயற்சி செய்ய வேண்டும்.' }
    ],
    quiz: [
      { fr: 'Au magasin, poliment —', question: 'கடையில் மரியாதையாக —', options: ['Je veux du pain.', 'Je voudrais du pain.', 'Donnez du pain.'], answer: 1 },
      { question: 'Nous ___ partir en vacances. (aimer — விருப்பம்)', options: ['aimons', 'aimerions', 'aimerons'], answer: 1 },
      { fr: 'Qu’exprime « Tu devrais » ?', question: '"Tu devrais" எதைக் காட்டுகிறது?', options: ['கட்டளை', 'அறிவுரை', 'கடந்த காலம்'], answer: 1 }
    ]
  },
  {
    id: 40,
    cover: '🧭',
    title: 'Devoir, Pouvoir, Vouloir — எல்லாக் காலங்களிலும்',
    french: 'Les verbes devoir, pouvoir, vouloir',
    description: 'நிகழ்காலம், கடந்த காலம், எதிர்காலம், நிபந்தனை.',
    explanation: [
      'Passé composé: j’ai dû (வேண்டியிருந்தது), j’ai pu (முடிந்தது), j’ai voulu (விரும்பினேன்). Imparfait: je devais, je pouvais, je voulais.',
      'Futur: je devrai, je pourrai, je voudrai. Conditionnel: je devrais (வேண்டும் — அறிவுரை), je pourrais (முடியலாம்), je voudrais (விரும்புகிறேன்).',
      '"devoir" இன் இரண்டு பொருள்கள்: கட்டாயம் ("Je dois travailler") மற்றும் சாத்தியம் ("Il doit être malade" — அவனுக்கு உடம்பு சரியில்லை போலும்).'
    ],
    visuals: [
      {
        type: 'table',
        title: 'je ... — காலங்கள்',
        headers: ['காலம்', 'devoir', 'pouvoir', 'vouloir'],
        rows: [
          ['présent', 'je dois', 'je peux', 'je veux'],
          ['passé composé', 'j’ai dû', 'j’ai pu', 'j’ai voulu'],
          ['imparfait', 'je devais', 'je pouvais', 'je voulais'],
          ['futur', 'je devrai', 'je pourrai', 'je voudrai'],
          ['conditionnel', 'je devrais', 'je pourrais', 'je voudrais']
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’ai dû partir tôt.', ta: 'நான் சீக்கிரம் கிளம்ப வேண்டியிருந்தது.' },
      { fr: 'Je n’ai pas pu venir.', ta: 'என்னால் வர முடியவில்லை.' },
      { fr: 'Elle voulait devenir actrice.', ta: 'அவள் நடிகையாக விரும்பினாள்.' },
      { fr: 'Tu pourras m’aider demain ?', ta: 'நாளை எனக்கு உதவ முடியுமா?' },
      { fr: 'Il doit être fatigué.', ta: 'அவன் களைப்பாக இருக்க வேண்டும் (அநேகமாக).' }
    ],
    quiz: [
      { question: 'Hier, je n’ai pas ___ dormir. (pouvoir)', options: ['pu', 'pouvu', 'peux'], answer: 0 },
      { question: '"Il doit être malade" —', options: ['அவன் நோயுற வேண்டும்', 'அவனுக்கு உடம்பு சரியில்லை போலும்', 'அவன் நோயுற்றிருந்தான்'], answer: 1 },
      { question: 'Nous ___ travailler samedi. (devoir, futur)', options: ['devrons', 'devons', 'devrions'], answer: 0 }
    ]
  }
];
