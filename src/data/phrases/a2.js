// Construire des phrases — A2 : 10 séries de 10 questions (passé composé avec avoir et être, imparfait,
// futur proche et futur simple, pronoms COD / COI / y / en, comparaison, pronoms relatifs, négations,
// questions, conseils et obligations, raconter une histoire). Forme : voir data/phrase-catalog.js.
// BROUILLON (à relire par un enseignant de FLE tamoulophone).

export default [
  {
    id: 1,
    title: { fr: 'Raconter son week-end', ta: 'வார இறுதியைப் பற்றிச் சொல்லுதல்' },
    questions: [
      {
        type: 'order', focus: 'temps',
        ta: 'நேற்று நான் என் நண்பர்களுடன் ஒரு படம் பார்த்தேன்.',
        words: ['hier', "j'", 'ai', 'regardé', 'un', 'film', 'avec', 'mes', 'amis'],
        answers: ["Hier, j'ai regardé un film avec mes amis.", "J'ai regardé un film avec mes amis hier."],
        rule: 'கடந்த காலம் (passé composé) = avoir (நிகழ்காலம்) + கடந்தகால வினையெச்சம் (participe passé): j’ai regardé. -er வினைகள் → -é.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Samedi, nous ___ fini le travail à midi.', options: ['avons', 'sommes', 'avez'], answer: 'avons', full: 'Samedi, nous avons fini le travail à midi.',
        why: { sommes: 'finir வினை avoir உடன் மட்டும் வரும்; être அல்ல.', avez: '« avez » vous உடன் மட்டும்: vous avez.' },
        rule: '-ir வினைகளின் participe passé -i இல் முடியும்: finir → fini. nous உடன்: nous avons fini.'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'அவள் ஒரு கடிதம் எழுதினாள்.',
        given: ['elle', 'écrire', 'lettre'],
        words: ['elle', 'a', 'est', 'écrit', 'écrire', 'une', 'lettre'],
        answers: ['Elle a écrit une lettre.'],
        rule: 'écrire ஒழுங்கற்ற வினை (verbe irrégulier): participe passé « écrit ». elle → elle a écrit. lettre பெண்பால் → une.'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: "J'ai prendre le métro ce matin.",
        answers: ["J'ai pris le métro ce matin."],
        rule: 'avoir-க்குப் பின் அடிப்படை வடிவம் (infinitif) வராது; participe passé வர வேண்டும்: prendre → pris. j’ai pris.'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'இன்று காலை நான் சாப்பிடவில்லை.',
        words: ['je', "n'", 'ai', 'pas', 'mangé', 'ce', 'matin'],
        answers: ["Je n'ai pas mangé ce matin.", "Ce matin, je n'ai pas mangé."],
        rule: 'passé composé-இல் எதிர்மறை (négation): ne + avoir + pas + participe → je n’ai pas mangé. « pas » participe-க்கு முன் வரும்.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Tu as ___ tes devoirs ?', options: ['fait', 'faire', 'fais'], answer: 'fait', full: 'Tu as fait tes devoirs ?',
        why: { faire: 'avoir-க்குப் பின் infinitif வராது.', fais: '« fais » நிகழ்காலம் (tu fais), கடந்த காலம் அல்ல.' },
        rule: 'faire → participe passé « fait »: tu as fait. கேள்வி: குரலை உயர்த்தி « ? ».'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "J'ai fait les courses, ___ j'ai préparé le dîner.", options: ['puis', 'parce que', 'mais'], answer: 'puis', full: "J'ai fait les courses, puis j'ai préparé le dîner.",
        why: { 'parce que': 'இது காரணம் அல்ல; ஒன்றன்பின் ஒன்றாக நடந்த செயல்கள்.', mais: 'இங்கே மாறுபாடு (opposition) இல்லை.' },
        rule: '« puis » (பிறகு) நிகழ்வுகளை வரிசையாகச் சொல்லும் இணைப்புச்சொல் (connecteur de temps).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ["J'ai lu un livre", "J'ai dormi"],
        words: ["j'", 'ai', 'lu', 'un', 'livre', 'et', 'ensuite', "j'", 'ai', 'dormi', 'dormir', 'lire'],
        answers: ["J'ai lu un livre et ensuite j'ai dormi.", "J'ai lu un livre, ensuite j'ai dormi."],
        rule: 'lire → lu, dormir → dormi (participe passé). « ensuite » (அதன்பின்) செயல்களின் வரிசையைக் காட்டும்.'
      },
      {
        type: 'fix', focus: 'temps',
        wrong: 'Hier, je mange au restaurant.',
        answers: ["Hier, j'ai mangé au restaurant."],
        rule: '« hier » (நேற்று) கடந்த காலத்தைக் காட்டும் → passé composé: j’ai mangé. je + ai = j’ai (élision).'
      },
      {
        type: 'build', focus: 'question',
        ta: 'நீங்கள் என் செய்தியைப் பார்த்தீர்களா?',
        given: ['vous', 'voir', 'message'],
        words: ['vous', 'avez', 'êtes', 'vu', 'voir', 'mon', 'ma', 'message'],
        answers: ['Vous avez vu mon message ?'],
        rule: 'voir → participe passé « vu »: vous avez vu. message ஆண்பால் → mon. குரலை உயர்த்திக் கேட்கும் கேள்வி (question).'
      }
    ]
  },
  {
    id: 2,
    title: { fr: 'Voyages et déplacements', ta: 'பயணங்களும் போக்குவரத்தும்' },
    questions: [
      {
        type: 'choice', focus: 'accord',
        text: "Ma sœur est ___ en Inde l'été dernier.", options: ['allée', 'allé', 'allés'], answer: 'allée', full: "Ma sœur est allée en Inde l'été dernier.",
        why: { 'allé': 'ஆண்பால் ஒருமைக்கு: il est allé.', 'allés': 'ஆண்பால் பன்மைக்கு: ils sont allés.' },
        rule: 'être உடன் வரும் passé composé-இல் participe எழுவாயுடன் இசையும் (accord): ma sœur (பெண்பால்) → allée (+e).'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'நாங்கள் ரயிலில் மார்செய் நகரை வந்தடைந்தோம்.',
        words: ['nous', 'sommes', 'arrivés', 'à', 'Marseille', 'en', 'train'],
        answers: ['Nous sommes arrivés à Marseille en train.', 'Nous sommes arrivés en train à Marseille.'],
        rule: 'இயக்க வினைகள் (aller, venir, arriver, partir, rester…) être உடன் வரும்: nous sommes arrivés (+s பன்மை). வாகனம்: en train.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Ils ___ partis à six heures.', options: ['sont', 'ont', 'est'], answer: 'sont', full: 'Ils sont partis à six heures.',
        why: { ont: 'partir இயக்க வினை; avoir அல்ல, être உடன் வரும்.', est: '« est » ஒருமை; ils பன்மை.' },
        rule: 'partir → être + parti: ils sont partis (ஆண்பால் பன்மை +s).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: "Je suis pris l'avion pour Londres.",
        answers: ["J'ai pris l'avion pour Londres."],
        rule: 'prendre இயக்க வினை அல்ல, எனவே avoir உடன் வரும்: j’ai pris. (être: aller, venir, partir, arriver… மட்டும்.)'
      },
      {
        type: 'build', focus: 'accord',
        ta: 'அவள் ஆகஸ்ட் மாதம் வீடு திரும்பினாள்.',
        given: ['elle', 'rentrer', 'août'],
        words: ['elle', 'est', 'a', 'rentrée', 'rentré', 'en', 'août'],
        answers: ['Elle est rentrée en août.'],
        rule: 'rentrer (வீடு திரும்புதல்) être உடன்: elle est rentrée (+e, accord). மாதத்துக்கு முன்: en août.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Nous avons raté le bus, ___ nous sommes arrivés en retard.', options: ['alors', 'pourtant', 'parce que'], answer: 'alors', full: 'Nous avons raté le bus, alors nous sommes arrivés en retard.',
        why: { pourtant: '« pourtant » (இருந்தாலும்) எதிர்பாராத மாறுபாட்டுக்கு.', 'parce que': 'இது காரணம் அல்ல, விளைவு.' },
        rule: '« alors » (அதனால்) விளைவைக் காட்டும் (conséquence), « donc » போல.'
      },
      {
        type: 'order', focus: 'preposition',
        ta: 'அவர்கள் ஜெர்மனியில் ஒரு வாரம் தங்கினார்கள்.',
        words: ['ils', 'sont', 'restés', 'une', 'semaine', 'en', 'Allemagne'],
        answers: ['Ils sont restés une semaine en Allemagne.', 'Ils sont restés en Allemagne une semaine.'],
        rule: 'rester être உடன்: ils sont restés. Allemagne பெண்பால் நாடு → « en » (preposition).'
      },
      {
        type: 'combine', focus: 'temps',
        parts: ['Je suis descendu du train', "J'ai cherché un taxi"],
        words: ['je', 'suis', 'descendu', 'du', 'train', 'et', "j'", 'ai', 'suis', 'cherché', 'un', 'taxi', 'une'],
        answers: ["Je suis descendu du train et j'ai cherché un taxi."],
        rule: 'ஒரே வாக்கியத்தில் இரண்டு துணைவினைகள் (auxiliaires): descendre → être (je suis descendu), chercher → avoir (j’ai cherché).'
      },
      {
        type: 'fix', focus: 'negation',
        wrong: 'Il est ne pas venu à la fête.',
        answers: ["Il n'est pas venu à la fête."],
        rule: 'ne … pas துணைவினையைச் (être / avoir) சுற்றி வரும்: il n’est pas venu. ne + உயிரெழுத்து → n’.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Je suis né ___ Jaffna.', options: ['à', 'en', 'au'], answer: 'à', full: 'Je suis né à Jaffna.',
        why: { en: '« en » பெண்பால் நாடுகளுக்கு (en France).', au: '« au » ஆண்பால் நாடுகளுக்கு (au Canada).' },
        rule: 'naître → né (être உடன்). நகரத்துக்கு முன் எப்போதும் « à » (preposition): à Jaffna, à Paris.'
      }
    ]
  },
  {
    id: 3,
    title: { fr: 'Souvenirs d’enfance', ta: 'சிறுவயது நினைவுகள்' },
    questions: [
      {
        type: 'choice', focus: 'temps',
        text: "Quand j'étais petit, je ___ au cricket.", options: ['jouais', 'jouait', 'jouons'], answer: 'jouais', full: "Quand j'étais petit, je jouais au cricket.",
        why: { jouait: '« jouait » il / elle உடன்.', jouons: '« jouons » nous உடன், நிகழ்காலம்.' },
        rule: 'கடந்த காலத்தில் பழக்கமாக நடந்த செயல் → imparfait (முடிவுகள்: je -ais, il -ait, ils -aient). jouer à + விளையாட்டு: au cricket.'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'முன்பு நாங்கள் ஒரு கிராமத்தில் வசித்தோம்.',
        words: ['avant', 'nous', 'habitions', 'dans', 'un', 'village'],
        answers: ['Avant, nous habitions dans un village.', 'Nous habitions dans un village avant.'],
        rule: 'imparfait: nous habitions (-ions). « avant » (முன்பு) இப்போது இல்லாத பழைய நிலையைக் காட்டும்.'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'என் தாத்தா ஒவ்வொரு காலையும் தேநீர் குடிப்பார்.',
        given: ['grand-père', 'boire', 'thé'],
        words: ['mon', 'ma', 'grand-père', 'buvait', 'a bu', 'du', 'de la', 'thé', 'chaque', 'matin'],
        answers: ['Mon grand-père buvait du thé chaque matin.', 'Chaque matin, mon grand-père buvait du thé.'],
        rule: '« chaque matin » (ஒவ்வொரு காலையும்) = பழக்கம் → imparfait: boire → il buvait. thé ஆண்பால் → du thé.'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Il faisait beau et le ciel étais bleu.',
        answers: ['Il faisait beau et le ciel était bleu.'],
        rule: 'le ciel = il → imparfait முடிவு -ait: il était. « -ais » je / tu உடன் மட்டும் (conjugaison).'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Hier, il ___ quand je suis sorti.', options: ['pleuvait', 'a plu', 'pleut'], answer: 'pleuvait', full: 'Hier, il pleuvait quand je suis sorti.',
        why: { 'a plu': 'பின்னணிச் சூழலை விவரிக்க passé composé அல்ல, imparfait.', pleut: 'நிகழ்காலம்; « hier » கடந்த காலம்.' },
        rule: 'imparfait பின்னணியை / சூழலை விவரிக்கும் (il pleuvait); passé composé நடந்த ஒரு செயலைச் சொல்லும் (je suis sorti).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "___ j'étais au Sri Lanka, je parlais seulement tamoul.", options: ['Quand', 'Mais', 'Donc'], answer: 'Quand', full: "Quand j'étais au Sri Lanka, je parlais seulement tamoul.",
        why: { Mais: 'வாக்கியத் தொடக்கத்தில் மாறுபாடு எதுவும் இல்லை.', Donc: 'இது விளைவு அல்ல; ஒரு காலத்தைக் குறிக்கிறோம்.' },
        rule: '« quand » (…போது) ஒரு காலத்தைக் குறிக்கும் இணைப்புச்சொல் (connecteur): quand j’étais… = நான் … இருந்தபோது.'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'முன்பு எனக்கு காபி பிடிக்காது.',
        words: ['avant', 'je', "n'", 'aimais', 'pas', 'le', 'café'],
        answers: ["Avant, je n'aimais pas le café.", "Je n'aimais pas le café avant."],
        rule: 'imparfait எதிர்மறை (négation): ne + வினை + pas → je n’aimais pas. aimer-க்குப் பின் le / la / les.'
      },
      {
        type: 'combine', focus: 'temps',
        parts: ['Je lisais', 'Le téléphone a sonné'],
        words: ['je', 'lisais', 'quand', 'le', 'téléphone', 'a', 'sonné', 'sonnait', 'donc'],
        answers: ['Je lisais quand le téléphone a sonné.'],
        rule: 'நடந்துகொண்டிருந்த செயல் (imparfait: je lisais) + இடையில் நடந்த செயல் (passé composé: a sonné), « quand » கொண்டு இணைப்பு.'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Ma mère était très gentil.',
        answers: ['Ma mère était très gentille.'],
        rule: 'பெயரடை (adjectif) எழுவாயுடன் இசையும் (accord): mère பெண்பால் → gentil → gentille (-ille).'
      },
      {
        type: 'build', focus: 'preposition',
        ta: 'சனிக்கிழமைகளில் நாங்கள் கடற்கரைக்குச் செல்வது வழக்கம்.',
        given: ['le samedi', 'nous', 'aller', 'plage'],
        words: ['le', 'samedi', 'nous', 'allions', 'sommes allés', 'à', 'la', 'au', 'plage'],
        answers: ['Le samedi, nous allions à la plage.', 'Nous allions à la plage le samedi.'],
        rule: '« le samedi » = ஒவ்வொரு சனியும் (பழக்கம்) → imparfait: nous allions. plage பெண்பால் → à la plage (preposition).'
      }
    ]
  },
  {
    id: 4,
    title: { fr: 'Projets et avenir', ta: 'திட்டங்களும் எதிர்காலமும்' },
    questions: [
      {
        type: 'order', focus: 'temps',
        ta: 'அடுத்த மாதம் நான் பிரெஞ்சு கற்கப் போகிறேன்.',
        words: ['je', 'vais', 'apprendre', 'le', 'français', 'le', 'mois', 'prochain'],
        answers: ['Je vais apprendre le français le mois prochain.', 'Le mois prochain, je vais apprendre le français.'],
        rule: 'அருகிய எதிர்காலம் (futur proche) = aller (நிகழ்காலம்) + infinitif: je vais apprendre.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Demain, nous ___ visiter le musée.', options: ['allons', 'allez', 'vont'], answer: 'allons', full: 'Demain, nous allons visiter le musée.',
        why: { allez: '« allez » vous உடன்.', vont: '« vont » ils / elles உடன்.' },
        rule: 'futur proche-இல் aller எழுவாய்க்கு ஏற்ப மாறும் (conjugaison): nous allons + visiter.'
      },
      {
        type: 'choice', focus: 'temps',
        text: "L'année prochaine, je ___ en Australie.", options: ['partirai', 'partirais', 'partais'], answer: 'partirai', full: "L'année prochaine, je partirai en Australie.",
        why: { partirais: '« -ais » முடிவு நிபந்தனை வடிவம் (conditionnel), எதிர்காலம் அல்ல.', partais: '« partais » imparfait (கடந்த காலம்).' },
        rule: 'எதிர்காலம் (futur simple) = infinitif + -ai, -as, -a, -ons, -ez, -ont: je partirai.'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'நாளை அவர்கள் எங்களுக்குத் தொலைபேசியில் அழைப்பார்கள்.',
        given: ['ils', 'téléphoner', 'demain'],
        words: ['ils', 'nous', 'téléphoneront', 'téléphonerons', 'demain', 'vous'],
        answers: ['Ils nous téléphoneront demain.', 'Demain, ils nous téléphoneront.'],
        rule: 'futur simple: ils → -ont: ils téléphoneront. « nous » (எங்களுக்கு) வினைக்கு முன் வரும் (pronom).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Je vais partir demain et je vais rentre lundi.',
        answers: ['Je vais partir demain et je vais rentrer lundi.'],
        rule: 'aller-க்குப் பின் வரும் வினை infinitif-இல் இருக்க வேண்டும்: je vais rentrer (-er).'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'இந்த ஆண்டு நாங்கள் பயணம் செய்யப் போவதில்லை.',
        words: ['cette', 'année', 'nous', "n'", 'allons', 'pas', 'voyager'],
        answers: ["Cette année, nous n'allons pas voyager.", "Nous n'allons pas voyager cette année."],
        rule: 'futur proche எதிர்மறை (négation): ne … pas aller-ஐச் சுற்றி வரும்: nous n’allons pas voyager.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Tu ___ ton diplôme en juin.', options: ['auras', 'avais', 'as eu'], answer: 'auras', full: 'Tu auras ton diplôme en juin.',
        why: { avais: '« avais » imparfait (கடந்த காலம்).', 'as eu': '« as eu » passé composé (கடந்த காலம்).' },
        rule: 'avoir எதிர்காலத்தில் (futur simple) ஒழுங்கற்றது: j’aurai, tu auras. அதேபோல் être → je serai, faire → je ferai, aller → j’irai.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Je vais économiser ___ acheter une voiture.', options: ['pour', 'parce que', 'mais'], answer: 'pour', full: 'Je vais économiser pour acheter une voiture.',
        why: { 'parce que': 'parce que-க்குப் பின் முழு வாக்கியம் (எழுவாய் + வினை) தேவை.', mais: 'இங்கே மாறுபாடு இல்லை.' },
        rule: 'நோக்கம் (but): « pour » + infinitif (…க்காக): pour acheter.'
      },
      {
        type: 'combine', focus: 'hypothese',
        parts: ['Il fait beau demain', 'Nous irons au parc'],
        words: ["s'il", 'si', 'il', 'fait', 'fera', 'beau', 'demain', 'nous', 'irons', 'au', 'parc'],
        answers: ["S'il fait beau demain, nous irons au parc.", "Nous irons au parc s'il fait beau demain."],
        rule: 'நிபந்தனை (hypothèse): si + நிகழ்காலம், பின்னர் futur simple: s’il fait beau, nous irons. si + il → s’il. si-க்குப் பின் futur வராது (« si il fera » தவறு).'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Elles vont être content.',
        answers: ['Elles vont être contentes.'],
        rule: 'elles பெண்பால் பன்மை → பெயரடையும் பெண்பால் பன்மை (accord): contentes (+e +s).'
      }
    ]
  },
  {
    id: 5,
    title: { fr: 'Les pronoms : le, lui, y, en', ta: 'பதிலிடுபெயர்கள்: le, lui, y, en' },
    questions: [
      {
        type: 'choice', focus: 'pronom',
        text: 'Tu connais Paul ? Oui, je ___ connais bien.', options: ['le', 'lui', 'la'], answer: 'le', full: 'Tu connais Paul ? Oui, je le connais bien.',
        why: { lui: '« lui » மறைமுகச் செயப்படுபொருள் (à quelqu’un); connaître quelqu’un நேரடியானது.', la: '« la » பெண்பால்; Paul ஆண்பால்.' },
        rule: 'நேரடிச் செயப்படுபொருள் பதிலிடுபெயர் (pronom COD): le (ஆண்பால்), la (பெண்பால்), les (பன்மை) — வினைக்கு முன் வரும்.'
      },
      {
        type: 'choice', focus: 'pronom',
        text: 'Tu parles à ta mère ? Oui, je ___ parle tous les jours.', options: ['lui', 'la', 'leur'], answer: 'lui', full: 'Tu parles à ta mère ? Oui, je lui parle tous les jours.',
        why: { la: 'parler à quelqu’un → மறைமுகச் செயப்படுபொருள் (COI); la அல்ல.', leur: '« leur » பன்மைக்கு (பலருக்கு).' },
        rule: 'parler à, téléphoner à, donner à → மறைமுகப் பதிலிடுபெயர் (pronom COI): lui (ஒருமை, ஆண் / பெண் இருவருக்கும்), leur (பன்மை).'
      },
      {
        type: 'order', focus: 'pronom',
        ta: 'நான் அவர்களுக்கு ஒரு கடிதம் எழுதுகிறேன்.',
        words: ['je', 'leur', 'écris', 'une', 'lettre'],
        answers: ['Je leur écris une lettre.'],
        rule: '« leur » (அவர்களுக்கு, COI பன்மை) வினைக்கு முன் வரும்: je leur écris. (leur-க்கு -s இல்லை.)'
      },
      {
        type: 'choice', focus: 'pronom',
        text: "Tu vas à la banque ? Oui, j'___ vais cet après-midi.", options: ['y', 'en', 'le'], answer: 'y', full: "Tu vas à la banque ? Oui, j'y vais cet après-midi.",
        why: { en: '« en » de + பெயர்ச்சொல் அல்லது அளவுக்கு (du pain → en).', le: 'இடத்தைக் குறிக்க « le » வராது.' },
        rule: '« y » ஓர் இடத்தைக் குறிக்கும் பதிலிடுபெயர் (pronom): à la banque → y. je + y → j’y vais.'
      },
      {
        type: 'build', focus: 'pronom',
        ta: 'கொஞ்சம் ரொட்டி வேண்டுமா? — ஆம், எனக்குக் கொஞ்சம் வேண்டும்.',
        given: ['oui', 'en', 'vouloir'],
        words: ['oui', "j'", 'en', 'y', 'veux', 'voulez', 'bien'],
        answers: ["Oui, j'en veux bien.", "Oui, j'en veux."],
        rule: '« en » du / de la / des + பெயர்ச்சொல்லை மாற்றும் (pronom): du pain → en. je + en → j’en veux.'
      },
      {
        type: 'fix', focus: 'pronom',
        wrong: 'Je vois elle tous les jours.',
        answers: ['Je la vois tous les jours.'],
        rule: 'செயப்படுபொருள் பதிலிடுபெயர் (pronom COD) வினைக்கு முன் வரும், « elle » அல்ல « la »: je la vois.'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'நான் அவனுக்குத் தொலைபேசியில் அழைக்கவில்லை.',
        words: ['je', 'ne', 'lui', 'ai', 'pas', 'téléphoné'],
        answers: ['Je ne lui ai pas téléphoné.'],
        rule: 'பதிலிடுபெயருடன் எதிர்மறை (négation): ne + pronom + avoir + pas + participe: je ne lui ai pas téléphoné.'
      },
      {
        type: 'combine', focus: 'accord',
        parts: ["J'ai acheté des fleurs", 'Je les ai données à ma mère'],
        words: ["j'", 'ai', 'acheté', 'des', 'fleurs', 'et', 'je', 'les', 'leur', 'ai', 'données', 'donné', 'à', 'ma', 'mère'],
        answers: ["J'ai acheté des fleurs et je les ai données à ma mère."],
        rule: '« les » (fleurs, பெண்பால் பன்மை COD) avoir-க்கு முன் வந்தால் participe இசையும் (accord): je les ai données (+es).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Je n'ai pas de voiture, ___ je prends le bus.", options: ['donc', 'car', 'ou'], answer: 'donc', full: "Je n'ai pas de voiture, donc je prends le bus.",
        why: { car: '« car » காரணத்துக்கு; இங்கே விளைவு.', ou: '« ou » (அல்லது) தேர்வுக்கு.' },
        rule: '« donc » (எனவே) விளைவைக் காட்டும் (connecteur). எதிர்மறையில் un / une → de: pas de voiture.'
      },
      {
        type: 'fix', focus: 'pronom',
        wrong: "Tu habites à Lyon ? Oui, j'habite y depuis deux ans.",
        answers: ["Tu habites à Lyon ? Oui, j'y habite depuis deux ans."],
        rule: '« y » (அங்கே) வினைக்கு முன் வரும் (pronom): j’y habite. depuis + கால அளவு = …ஆக (இன்னும் தொடர்கிறது).'
      }
    ]
  },
  {
    id: 6,
    title: { fr: 'Comparer', ta: 'ஒப்பிடுதல்' },
    questions: [
      {
        type: 'choice', focus: 'adverbe',
        text: 'Paris est ___ grand que Lyon.', options: ['plus', 'très', 'le plus'], answer: 'plus', full: 'Paris est plus grand que Lyon.',
        why: { 'très': '« très » (மிக) ஒப்பீட்டுக்கு அல்ல; « que » உடன் வராது.', 'le plus': '« le plus » உச்சநிலை (superlatif); « que » உடன் வராது.' },
        rule: 'ஒப்பீடு (comparatif): plus (அதிகம்) / moins (குறைவு) / aussi (சமம்) + பெயரடை + que.'
      },
      {
        type: 'order', focus: 'accord',
        ta: 'என் சகோதரி என்னைவிட உயரமானவள்.',
        words: ['ma', 'sœur', 'est', 'plus', 'grande', 'que', 'moi'],
        answers: ['Ma sœur est plus grande que moi.'],
        rule: 'sœur பெண்பால் → grande (accord). que-க்குப் பின் moi, toi, lui, elle (வலியுறுத்தும் பதிலிடுபெயர்கள், pronoms toniques).'
      },
      {
        type: 'choice', focus: 'accord',
        text: "Ce restaurant est ___ que l'autre.", options: ['meilleur', 'plus bon', 'bien'], answer: 'meilleur', full: "Ce restaurant est meilleur que l'autre.",
        why: { 'plus bon': 'bon-இன் ஒப்பீடு ஒழுங்கற்றது: « plus bon » என்று சொல்ல மாட்டோம்.', bien: '« bien » வினையடை (adverbe); இங்கே பெயரடை தேவை.' },
        rule: 'bon (நல்ல, பெயரடை) → meilleur (ஒழுங்கற்ற ஒப்பீடு, comparatif irrégulier). bien (நன்றாக, வினையடை) → mieux.'
      },
      {
        type: 'build', focus: 'article',
        ta: 'இது நகரத்தின் மிக அழகான பூங்கா.',
        given: ['parc', 'beau', 'ville'],
        words: ["c'est", 'le', 'la', 'plus', 'beau', 'belle', 'parc', 'de', 'la', 'ville'],
        answers: ["C'est le plus beau parc de la ville."],
        rule: 'உச்சநிலை (superlatif): le / la / les + plus + பெயரடை (+ de): le plus beau parc de la ville. parc ஆண்பால் → le, beau.'
      },
      {
        type: 'fix', focus: 'adverbe',
        wrong: 'Elle parle français plus bien que moi.',
        answers: ['Elle parle français mieux que moi.', 'Elle parle mieux français que moi.'],
        rule: 'bien (வினையடை, adverbe) ஒப்பீட்டில் → mieux: elle parle mieux. « plus bien » தவறு.'
      },
      {
        type: 'choice', focus: 'connecteur',
        text: "Le train est aussi rapide ___ l'avion.", options: ['que', 'comme', 'de'], answer: 'que', full: "Le train est aussi rapide que l'avion.",
        why: { comme: '« aussi » உடன் « comme » வராது; « que » தான்.', de: 'ஒப்பீட்டில் « de » இல்லை (உச்சநிலையில் மட்டும்: le plus rapide de…).' },
        rule: 'சம ஒப்பீடு (égalité): aussi + பெயரடை + que.'
      },
      {
        type: 'order', focus: 'article',
        ta: 'அவனுக்கு என்னைவிடக் குறைவான நேரம் இருக்கிறது.',
        words: ['il', 'a', 'moins', 'de', 'temps', 'que', 'moi'],
        answers: ['Il a moins de temps que moi.'],
        rule: 'பெயர்ச்சொல்லுடன் ஒப்பீடு: plus de / moins de / autant de + பெயர்ச்சொல் + que (சுட்டுச்சொல் இல்லாமல், « de » மட்டும்).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "J'aime la mer, ___ ma femme préfère la montagne.", options: ['alors que', 'parce que', 'donc'], answer: 'alors que', full: "J'aime la mer, alors que ma femme préfère la montagne.",
        why: { 'parce que': 'இது காரணம் அல்ல.', donc: 'இது விளைவு அல்ல.' },
        rule: '« alors que » (…ஆனால் மறுபக்கம்) இரண்டு மாறுபட்ட விஷயங்களை ஒப்பிடும் இணைப்புச்சொல் (opposition).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Mon appartement est petit', 'Il est plus calme que le tien'],
        words: ['mon', 'appartement', 'est', 'petit', 'petite', 'mais', 'il', 'est', 'plus', 'calme', 'que', 'le', 'tien', 'donc'],
        answers: ['Mon appartement est petit mais il est plus calme que le tien.'],
        rule: '« mais » (ஆனால்) மாறுபாடு. « le tien » = உன்னுடையது (ton appartement), மீண்டும் சொல்லாமல் இருக்க.'
      },
      {
        type: 'fix', focus: 'article',
        wrong: "C'est le ville la plus belle de France.",
        answers: ["C'est la ville la plus belle de France.", "C'est la plus belle ville de France."],
        rule: 'ville பெண்பால் → la ville. பெயரடை பின்னால் வந்தால் சுட்டுச்சொல் (article) இருமுறை: la ville la plus belle.'
      }
    ]
  },
  {
    id: 7,
    title: { fr: 'Qui, que, où', ta: 'qui, que, où — தொடர்புப் பதிலிடுபெயர்கள்' },
    questions: [
      {
        type: 'choice', focus: 'relatif',
        text: "C'est la femme ___ habite à côté.", options: ['qui', 'que', 'où'], answer: 'qui', full: "C'est la femme qui habite à côté.",
        why: { que: '« que » செயப்படுபொருளுக்கு (COD); இங்கே habite-க்கு எழுவாய் தேவை.', 'où': '« où » இடம் அல்லது காலத்துக்கு.' },
        rule: '« qui » அடுத்த வினைக்கு எழுவாயாக (sujet) வரும் தொடர்புப் பதிலிடுபெயர் (pronom relatif): la femme qui habite…'
      },
      {
        type: 'choice', focus: 'relatif',
        text: 'Le livre ___ tu lis est intéressant.', options: ['que', 'qui', 'où'], answer: 'que', full: 'Le livre que tu lis est intéressant.',
        why: { qui: 'qui-க்குப் பின் நேரடியாக வினை வரும்; இங்கே « tu » என்ற எழுவாய் உள்ளது.', 'où': 'இது இடம் அல்ல.' },
        rule: '« que » செயப்படுபொருள் (COD): tu lis le livre → le livre que tu lis. que-க்குப் பின் எழுவாய் + வினை.'
      },
      {
        type: 'choice', focus: 'relatif',
        text: "La ville ___ je suis né s'appelle Batticaloa.", options: ['où', 'que', 'qui'], answer: 'où', full: "La ville où je suis né s'appelle Batticaloa.",
        why: { que: 'naître-க்குச் செயப்படுபொருள் இல்லை; இடத்தைக் குறிக்கிறோம்.', qui: 'எழுவாய் ஏற்கனவே « je ».' },
        rule: '« où » இடத்தைக் குறிக்கும் (pronom relatif): je suis né dans cette ville → la ville où je suis né.'
      },
      {
        type: 'order', focus: 'relatif',
        ta: 'நன்றாகச் சமைக்கும் ஒரு நண்பர் எனக்கு இருக்கிறார்.',
        words: ["j'", 'ai', 'un', 'ami', 'qui', 'cuisine', 'très', 'bien'],
        answers: ["J'ai un ami qui cuisine très bien."],
        rule: 'qui + வினை (qui எழுவாய்): un ami qui cuisine. « très bien » வினைக்குப் பின் வரும்.'
      },
      {
        type: 'combine', focus: 'relatif',
        parts: ["J'ai vu un film", 'Ce film était drôle'],
        words: ['le', 'film', 'que', "j'", 'ai', 'vu', 'était', 'drôle', 'qui', 'où'],
        answers: ["Le film que j'ai vu était drôle."],
        rule: 'film = j’ai vu-இன் செயப்படுபொருள் (COD) → que: le film que j’ai vu. இரண்டு வாக்கியங்கள் ஒன்றாகின்றன.'
      },
      {
        type: 'build', focus: 'relatif',
        ta: 'நான் வேலை செய்யும் கடை மூடப்பட்டுள்ளது.',
        given: ['magasin', 'travailler', 'fermé'],
        words: ['le', 'magasin', 'où', 'que', 'je', 'travaille', 'est', 'fermé', 'fermée'],
        answers: ['Le magasin où je travaille est fermé.'],
        rule: 'இடம் → où: le magasin où je travaille. magasin ஆண்பால் → fermé (accord).'
      },
      {
        type: 'fix', focus: 'relatif',
        wrong: "C'est l'homme que parle avec ma mère.",
        answers: ["C'est l'homme qui parle avec ma mère."],
        rule: 'parle-க்கு எழுவாய் l’homme → « qui ». « que »-க்குப் பின் வேறொரு எழுவாய் வர வேண்டும் (l’homme que je vois).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Je te rappelle ___ j'arrive à la maison.", options: ['dès que', 'pendant', 'depuis'], answer: 'dès que', full: "Je te rappelle dès que j'arrive à la maison.",
        why: { pendant: '« pendant » + பெயர்ச்சொல் (pendant le repas); வாக்கியத்துக்கு முன் அல்ல.', depuis: '« depuis » கால அளவுக்கு (depuis deux ans).' },
        rule: '« dès que » (…உடனேயே) ஒரு செயல் நடந்தவுடன் அடுத்தது நடக்கும் (connecteur de temps).'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'இது நான் பிறந்த வீடு.',
        words: ["c'est", 'la', 'maison', 'où', 'je', 'suis', 'né'],
        answers: ["C'est la maison où je suis né."],
        rule: 'maison = இடம் → où. naître passé composé-இல் être உடன்: je suis né (temps).'
      },
      {
        type: 'choice', focus: 'accord',
        text: "Les amis ___ j'ai invités sont arrivés.", options: ['que', 'qui', 'où'], answer: 'que', full: "Les amis que j'ai invités sont arrivés.",
        why: { qui: 'எழுவாய் « j’ » ஏற்கனவே உள்ளது; qui அல்ல.', 'où': 'இது இடம் அல்ல.' },
        rule: 'que (COD) avoir-க்கு முன் வந்தால் participe இசையும் (accord): les amis que j’ai invités (+s).'
      }
    ]
  },
  {
    id: 8,
    title: { fr: 'Négations et questions', ta: 'எதிர்மறைகளும் கேள்விகளும்' },
    questions: [
      {
        type: 'order', focus: 'negation',
        ta: 'நான் ஒருபோதும் புகைபிடிப்பதில்லை.',
        words: ['je', 'ne', 'fume', 'jamais'],
        answers: ['Je ne fume jamais.'],
        rule: 'ne … jamais (ஒருபோதும் இல்லை, négation) வினையைச் சுற்றி வரும்: je ne fume jamais.'
      },
      {
        type: 'choice', focus: 'negation',
        text: "Il n'y a ___ dans le frigo.", options: ['rien', 'personne', 'jamais'], answer: 'rien', full: "Il n'y a rien dans le frigo.",
        why: { personne: '« personne » = யாருமில்லை (மனிதர்கள்).', jamais: '« jamais » = ஒருபோதும் இல்லை (காலம்).' },
        rule: 'ne … rien = ஒன்றுமில்லை (பொருள்களுக்கு, négation): il n’y a rien.'
      },
      {
        type: 'choice', focus: 'negation',
        text: 'Je ne connais ___ dans cette ville.', options: ['personne', 'rien', 'plus'], answer: 'personne', full: 'Je ne connais personne dans cette ville.',
        why: { rien: 'மனிதர்களைப் பற்றிப் பேசுகிறோம்; rien பொருள்களுக்கு.', plus: '« ne … plus » = இனிமேல் இல்லை; இங்கே பொருள் சேராது.' },
        rule: 'ne … personne = யாரையும் இல்லை (மனிதர்களுக்கு, négation).'
      },
      {
        type: 'fix', focus: 'negation',
        wrong: 'Elle ne travaille pas plus ici.',
        answers: ['Elle ne travaille plus ici.'],
        rule: 'ne … plus = இனி இல்லை (முன்பு இருந்தது, இப்போது இல்லை). « pas » சேர்க்கக் கூடாது (négation).'
      },
      {
        type: 'order', focus: 'question',
        ta: 'நீ ஏன் பிரெஞ்சு கற்கிறாய்?',
        words: ['pourquoi', 'est-ce', 'que', 'tu', 'apprends', 'le', 'français'],
        answers: ['Pourquoi est-ce que tu apprends le français ?'],
        rule: 'கேள்விச்சொல் (pourquoi, où, quand, comment) + est-ce que + எழுவாய் + வினை (question).'
      },
      {
        type: 'choice', focus: 'question',
        text: '___ heure est-il ?', options: ['Quelle', 'Quel', 'Quand'], answer: 'Quelle', full: 'Quelle heure est-il ?',
        why: { Quel: 'heure பெண்பால் → quelle, quel அல்ல.', Quand: '« quand » = எப்போது; இங்கே « எத்தனை மணி » என்று கேட்கிறோம்.' },
        rule: 'quel / quelle / quels / quelles (எந்த) பெயர்ச்சொல்லுடன் இசையும் (question): heure பெண்பால் → quelle heure.'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'நீங்கள் எங்கே வசிக்கிறீர்கள்?',
        given: ['où', 'vous', 'habiter'],
        words: ['où', 'est-ce', 'que', 'vous', 'habitez', 'habitent', 'quand'],
        answers: ['Où est-ce que vous habitez ?'],
        rule: 'vous → habitez (-ez, conjugaison). இடம் கேட்க: où + est-ce que.'
      },
      {
        type: 'combine', focus: 'negation',
        parts: ["Je n'ai pas faim", "Je n'ai pas soif"],
        words: ['je', "n'", 'ai', 'ni', 'faim', 'ni', 'soif', 'pas', 'et'],
        answers: ["Je n'ai ni faim ni soif."],
        rule: 'ne … ni … ni (…வும் இல்லை, …வும் இல்லை, négation) இரண்டு எதிர்மறைகளை ஒன்றாக இணைக்கும்; « pas » வராது.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Elle n'a pas étudié, ___ elle a réussi l'examen.", options: ['pourtant', 'donc', 'parce que'], answer: 'pourtant', full: "Elle n'a pas étudié, pourtant elle a réussi l'examen.",
        why: { donc: 'இது விளைவு அல்ல; முடிவு எதிர்பாராதது.', 'parce que': 'இது காரணம் அல்ல.' },
        rule: '« pourtant » (இருந்தபோதிலும்) எதிர்பாராத முடிவைக் காட்டும் (opposition).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: "Comment tu t'appelle ?",
        answers: ["Comment tu t'appelles ?", "Comment est-ce que tu t'appelles ?", "Comment t'appelles-tu ?"],
        rule: 'tu → வினை முடிவு -s (conjugaison): tu t’appelles. எழுத்தில் -s மறக்க வேண்டாம், உச்சரிப்பில் கேட்காது.'
      }
    ]
  },
  {
    id: 9,
    title: { fr: 'Conseils et obligations', ta: 'அறிவுரைகளும் கடமைகளும்' },
    questions: [
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Pour réussir, il ___ travailler régulièrement.', options: ['faut', 'fait', 'veut'], answer: 'faut', full: 'Pour réussir, il faut travailler régulièrement.',
        why: { fait: '« il fait » faire வினை; கடமைக்கு அல்ல.', veut: '« il veut » = அவன் விரும்புகிறான்; பொது விதி அல்ல.' },
        rule: 'கடமை (obligation): « il faut » + infinitif = …செய்ய வேண்டும் (அனைவருக்கும் பொதுவானது).'
      },
      {
        type: 'order', focus: 'conjugaison',
        ta: 'நீ ஒரு மருத்துவரைப் பார்க்க வேண்டும்.',
        words: ['tu', 'dois', 'voir', 'un', 'médecin'],
        answers: ['Tu dois voir un médecin.'],
        rule: 'devoir (வேண்டும்): je dois, tu dois, il doit + infinitif (conjugaison).'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: "___ la fenêtre, s'il te plaît.", options: ['Ferme', 'Fermes', 'Fermez'], answer: 'Ferme', full: "Ferme la fenêtre, s'il te plaît.",
        why: { Fermes: 'tu-வுக்கான கட்டளை வடிவில் (impératif) -er வினைகளுக்கு -s இல்லை.', Fermez: '« s’il te plaît » tu-வுக்கு; Fermez vous-க்கு (s’il vous plaît).' },
        rule: 'கட்டளை வடிவம் (impératif): எழுவாய் இல்லை. tu → ferme, nous → fermons, vous → fermez.'
      },
      {
        type: 'build', focus: 'question',
        ta: 'தயவுசெய்து எனக்கு உதவ முடியுமா?',
        given: ['pouvoir', 'aider', 'vous'],
        words: ['pouvez-vous', 'pouvons-nous', "m'", 'me', 'aider', "s'il", 'vous', 'plaît'],
        answers: ["Pouvez-vous m'aider, s'il vous plaît ?"],
        rule: 'மரியாதையான கோரிக்கை (question): pouvoir + infinitif, வினை–எழுவாய் இடமாற்றம்: Pouvez-vous m’aider ? me + உயிரெழுத்து → m’.'
      },
      {
        type: 'fix', focus: 'negation',
        wrong: 'Tu ne dois fumer pas ici.',
        answers: ['Tu ne dois pas fumer ici.'],
        rule: 'devoir + infinitif எதிர்மறை (négation): ne … pas devoir-ஐச் சுற்றி வரும்: tu ne dois pas fumer.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Si tu es fatigué, tu ___ te reposer.', options: ['devrais', 'devait', 'devoir'], answer: 'devrais', full: 'Si tu es fatigué, tu devrais te reposer.',
        why: { devait: '« devait » imparfait, il / elle உடன்; இங்கே tu.', devoir: 'infinitif; வினை எழுவாய்க்கு ஏற்ப மாற வேண்டும்.' },
        rule: 'அறிவுரை (conseil): devoir நிபந்தனை வடிவில் (conditionnel) → tu devrais + infinitif (…செய்யலாமே).'
      },
      {
        type: 'order', focus: 'ordre',
        ta: 'இன்று மாலை உங்கள் அம்மாவை அழையுங்கள்.',
        words: ['appelez', 'votre', 'mère', 'ce', 'soir'],
        answers: ['Appelez votre mère ce soir.', 'Ce soir, appelez votre mère.'],
        rule: 'கட்டளை வடிவில் (impératif) எழுவாய் இல்லை; வாக்கியம் வினையுடன் தொடங்கும் (ordre): Appelez… vous-க்கு votre.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Prends ton parapluie, ___ tu vas être mouillé.', options: ['sinon', 'donc', 'parce que'], answer: 'sinon', full: 'Prends ton parapluie, sinon tu vas être mouillé.',
        why: { donc: 'இது விளைவு அல்ல; ஓர் எச்சரிக்கை.', 'parce que': 'இது காரணம் அல்ல.' },
        rule: '« sinon » (இல்லையென்றால்) எச்சரிக்கை அல்லது மாற்று விளைவைக் காட்டும் இணைப்புச்சொல் (connecteur).'
      },
      {
        type: 'combine', focus: 'hypothese',
        parts: ['Tu veux progresser', 'Parle français tous les jours'],
        words: ['si', 'tu', 'veux', 'voulais', 'progresser', 'parle', 'parles', 'français', 'tous', 'les', 'jours'],
        answers: ['Si tu veux progresser, parle français tous les jours.', 'Parle français tous les jours si tu veux progresser.'],
        rule: 'அறிவுரை (hypothèse): si + நிகழ்காலம், பின்னர் கட்டளை வடிவம் (impératif): si tu veux…, parle… (tu-வுக்கு impératif-இல் -s இல்லை).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Vous pouvez parlez plus lentement ?',
        answers: ['Vous pouvez parler plus lentement ?', 'Pouvez-vous parler plus lentement ?'],
        rule: 'pouvoir-க்குப் பின் இரண்டாவது வினை infinitif-இல் (conjugaison): vous pouvez parler (-er).'
      }
    ]
  },
  {
    id: 10,
    title: { fr: 'Raconter une histoire', ta: 'ஒரு கதை சொல்லுதல்' },
    questions: [
      {
        type: 'choice', focus: 'preposition',
        text: "J'habite en France ___ cinq ans.", options: ['depuis', 'il y a', 'pendant'], answer: 'depuis', full: "J'habite en France depuis cinq ans.",
        why: { 'il y a': '« il y a » கடந்த காலத்தில் ஒரு குறிப்பிட்ட கணம் (il y a cinq ans, je suis arrivé).', pendant: '« pendant » முடிந்துவிட்ட கால அளவுக்கு; நான் இன்னும் வசிக்கிறேன்.' },
        rule: '« depuis » (…ஆக) = தொடங்கி இன்னும் தொடர்கிறது; நிகழ்காலத்துடன் வரும் (preposition).'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'நான் ஐந்து ஆண்டுகளுக்கு முன்பு பிரான்ஸ் வந்தேன்.',
        words: ['je', 'suis', 'arrivé', 'en', 'France', 'il', 'y', 'a', 'cinq', 'ans'],
        answers: ['Je suis arrivé en France il y a cinq ans.', 'Il y a cinq ans, je suis arrivé en France.'],
        rule: '« il y a » + கால அளவு = …க்கு முன்பு; passé composé உடன் வரும் (temps).'
      },
      {
        type: 'choice', focus: 'preposition',
        text: "J'ai travaillé dans un hôtel ___ deux ans.", options: ['pendant', 'depuis', 'dans'], answer: 'pendant', full: "J'ai travaillé dans un hôtel pendant deux ans.",
        why: { depuis: 'வேலை முடிந்துவிட்டது; « depuis » தொடரும் செயலுக்கு.', dans: '« dans deux ans » = இரண்டு ஆண்டுகளில் (எதிர்காலம்).' },
        rule: '« pendant » (…காலம் வரை) முடிந்துவிட்ட கால அளவைக் காட்டும் (preposition).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "___, j'ai cherché du travail, puis j'ai trouvé un poste.", options: ["D'abord", 'Enfin', 'Pourtant'], answer: "D'abord", full: "D'abord, j'ai cherché du travail, puis j'ai trouvé un poste.",
        why: { Enfin: '« enfin » = இறுதியாக; கதையின் தொடக்கத்தில் வராது.', Pourtant: 'இங்கே மாறுபாடு இல்லை.' },
        rule: 'கதை சொல்லும் வரிசை (connecteurs): d’abord (முதலில்) → puis / ensuite (பிறகு) → enfin (இறுதியாக).'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'நான் சாப்பிட்டுக்கொண்டிருந்தபோது, என் மகன் வீட்டுப்பாடம் செய்துகொண்டிருந்தான்.',
        given: ['pendant que', 'manger', 'fils', 'devoirs'],
        words: ['pendant', 'que', 'je', 'mangeais', 'ai mangé', 'mon', 'fils', 'faisait', 'ses', 'devoirs', 'son'],
        answers: ['Pendant que je mangeais, mon fils faisait ses devoirs.', 'Mon fils faisait ses devoirs pendant que je mangeais.'],
        rule: '« pendant que » (…கொண்டிருக்கும்போது) ஒரே நேரத்தில் நடக்கும் இரண்டு செயல்கள் → imparfait + imparfait (temps).'
      },
      {
        type: 'fix', focus: 'preposition',
        wrong: 'Je suis ici depuis il y a deux heures.',
        answers: ['Je suis ici depuis deux heures.'],
        rule: '« depuis » மற்றும் « il y a » ஒன்றாக வராது (preposition): je suis ici depuis deux heures.'
      },
      {
        type: 'order', focus: 'adverbe',
        ta: 'இறுதியாக, நாங்கள் ஒரு வீடு வாங்கினோம்.',
        words: ['enfin', 'nous', 'avons', 'acheté', 'une', 'maison'],
        answers: ['Enfin, nous avons acheté une maison.', 'Nous avons enfin acheté une maison.'],
        rule: '« enfin » (இறுதியாக, adverbe) வாக்கியத் தொடக்கத்தில் அல்லது avoir-க்கும் participe-க்கும் இடையில் வரும்.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Je suis rentré à la maison', "J'ai pris une douche"],
        words: ['quand', 'je', 'suis', 'rentré', 'à', 'la', 'maison', "j'", 'ai', 'pris', 'une', 'douche', 'prenais', 'au'],
        answers: ["Quand je suis rentré à la maison, j'ai pris une douche.", "J'ai pris une douche quand je suis rentré à la maison."],
        rule: '« quand » (…போது): ஒரு செயல் முடிந்தபின் அடுத்தது நடந்தது → இரண்டும் passé composé (connecteur).'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Il y a deux jours, nous ___ un accident.', options: ['avons vu', 'voyons', 'verrons'], answer: 'avons vu', full: 'Il y a deux jours, nous avons vu un accident.',
        why: { voyons: '« voyons » நிகழ்காலம்; « il y a deux jours » கடந்த காலம்.', verrons: '« verrons » எதிர்காலம் (futur).' },
        rule: 'il y a + கால அளவு → passé composé (temps): nous avons vu (voir → vu).'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Hier soir, elles sont sortis avec leurs amis.',
        answers: ['Hier soir, elles sont sorties avec leurs amis.'],
        rule: 'elles + être → participe பெண்பால் பன்மை (accord): sorties (+es).'
      }
    ]
  },
  {
    id: 11,
    final: true,
    title: { fr: 'Test final A2 : écrire ses phrases', ta: 'A2 இறுதித் தேர்வு: உங்கள் சொந்த வாக்கியங்கள்' },
    questions: [
      {
        type: 'free', focus: 'temps',
        ta: 'கடந்த வார இறுதியில் நீங்கள் என்ன செய்தீர்கள்? ஒரு வாக்கியம் எழுதுங்கள் (passé composé).',
        task: 'Racontez en une phrase ce que vous avez fait le week-end dernier (passé composé).',
        answers: ["Le week-end dernier, j'ai rendu visite à mes parents.", 'Le week-end dernier, je suis allé au cinéma avec des amis.', "Samedi dernier, j'ai fait les courses et j'ai cuisiné."],
        rule: 'passé composé = avoir / être + participe passé. இயக்க வினைகள் (aller, venir, partir…) être உடன்: je suis allé(e). மற்றவை avoir உடன்: j’ai fait.',
        example: 'Dimanche dernier, nous sommes allés à la plage.'
      },
      {
        type: 'reformulate', focus: 'temps',
        ta: 'இந்த வாக்கியத்தைக் கடந்த காலத்துக்கு (passé composé) மாற்றுங்கள்.',
        task: 'Mettez la phrase au passé composé.',
        base: 'Nous partons en vacances.',
        answers: ['Nous sommes partis en vacances.', 'Nous sommes parties en vacances.'],
        rule: 'partir இயக்க வினை → être: nous sommes partis (ஆண்பால் அல்லது கலப்பு பன்மை), parties (பெண்கள் மட்டும்).'
      },
      {
        type: 'fix', focus: 'accord',
        task: 'Corrigez la phrase.',
        wrong: 'Ma mère est allé au marché.',
        answers: ['Ma mère est allée au marché.'],
        rule: 'être உடன் participe எழுவாயுடன் இசையும் (accord): ma mère (பெண்பால்) → allée (+e).'
      },
      {
        type: 'transform', focus: 'relatif',
        ta: 'qui அல்லது que பயன்படுத்தி இரண்டு வாக்கியங்களையும் ஒன்றாக்குங்கள்.',
        task: 'Reliez les deux phrases avec un pronom relatif (qui ou que).',
        parts: ["J'ai une voisine.", 'Elle parle tamoul.'],
        answers: ["J'ai une voisine qui parle tamoul."],
        rule: 'இரண்டாவது வாக்கியத்தின் எழுவாய் (elle = la voisine) → « qui » (pronom relatif): une voisine qui parle tamoul.'
      },
      {
        type: 'develop', focus: 'temps',
        ta: 'விரிவாக்குங்கள்: « quand j’étais petit(e) » (சிறுவயதில்) என்பதையும் ஓர் இடத்தையும் சேருங்கள்.',
        task: 'Développez la phrase avec « quand j’étais petit » ou « petite » et un lieu.',
        base: "J'habitais avec mes grands-parents.",
        answers: ["Quand j'étais petit, j'habitais avec mes grands-parents à Jaffna.", "Quand j'étais petite, j'habitais avec mes grands-parents dans un village.", "Quand j'étais petit, j'habitais avec mes grands-parents dans un village."],
        rule: 'கடந்தகாலப் பழக்கமும் நிலையும் → imparfait: j’étais, j’habitais. இடம்: à + நகரம், dans + un village.',
        example: "Quand j'étais petite, j'habitais avec ma tante à Trincomalee."
      },
      {
        type: 'reformulate', focus: 'pronom',
        ta: '« à mon frère » என்பதற்குப் பதிலாக ஒரு பதிலிடுபெயர் பயன்படுத்துங்கள்.',
        task: 'Remplacez « à mon frère » par un pronom.',
        base: 'Je téléphone à mon frère.',
        answers: ['Je lui téléphone.'],
        rule: 'téléphoner à quelqu’un → மறைமுகப் பதிலிடுபெயர் (pronom COI) « lui », வினைக்கு முன்: je lui téléphone.'
      },
      {
        type: 'free', focus: 'temps',
        ta: 'அடுத்த ஆண்டுக்கான உங்கள் திட்டம் ஒன்றை எழுதுங்கள் (futur proche அல்லது futur simple).',
        task: "Écrivez un projet pour l'année prochaine (futur proche ou futur simple).",
        answers: ["L'année prochaine, je vais passer le DELF A2.", "L'année prochaine, je chercherai un nouveau travail.", "L'année prochaine, nous irons au Canada."],
        rule: 'futur proche: aller + infinitif (je vais passer). futur simple: infinitif + -ai, -as, -a… (je chercherai). ஒழுங்கற்றவை: j’irai, je serai, j’aurai, je ferai.'
      },
      {
        type: 'fix', focus: 'negation',
        task: 'Corrigez la phrase.',
        wrong: "Je n'ai vu personne pas.",
        answers: ["Je n'ai vu personne."],
        rule: 'ne … personne (négation): « pas » சேர்க்கக் கூடாது. passé composé-இல் « personne » participe-க்குப் பின்: je n’ai vu personne.'
      },
      {
        type: 'transform', focus: 'adverbe',
        ta: 'plus … que (அல்லது moins … que) கொண்டு ஒரே ஒப்பீட்டு வாக்கியமாக எழுதுங்கள்.',
        task: 'Comparez en une seule phrase avec « plus … que » ou « moins … que ».',
        parts: ['Le bus coûte 2 euros.', 'Le taxi coûte 20 euros.'],
        answers: ['Le taxi est plus cher que le bus.', 'Le bus est moins cher que le taxi.', 'Le taxi coûte plus cher que le bus.'],
        rule: 'ஒப்பீடு (comparatif): plus / moins + பெயரடை (cher) + que. விலை: être cher (விலை அதிகம்).'
      },
      {
        type: 'free', focus: 'conjugaison',
        ta: 'பிரெஞ்சு கற்கும் ஒரு நண்பருக்கு ஓர் அறிவுரை கொடுங்கள் (tu devrais அல்லது கட்டளை வடிவம்).',
        task: 'Donnez un conseil à un ami qui apprend le français (tu devrais ou impératif).',
        answers: ['Tu devrais écouter la radio en français tous les jours.', 'Regarde des films en français avec les sous-titres.', 'Si tu veux progresser, parle avec des Français.'],
        rule: 'அறிவுரை: tu devrais + infinitif (conditionnel), அல்லது கட்டளை வடிவம் (impératif): regarde, écoute, parle (tu-வுக்கு -s இல்லை).'
      },
      {
        type: 'reformulate', focus: 'question',
        ta: 'இது ஒரு பதில். « où » கொண்டு இதற்கான கேள்வியை எழுதுங்கள்.',
        task: 'Écrivez la question qui correspond à cette réponse, avec « où ».',
        base: 'Il travaille à la gare.',
        answers: ["Où est-ce qu'il travaille ?", 'Où travaille-t-il ?', 'Il travaille où ?'],
        rule: 'இடம் கேட்க (question): Où est-ce qu’il travaille ? (que + il → qu’il), அல்லது இடமாற்றம்: Où travaille-t-il ? (-t- உச்சரிப்புக்காக).'
      },
      {
        type: 'develop', focus: 'connecteur',
        ta: 'விரிவாக்குங்கள்: « parce que » கொண்டு ஒரு காரணத்தைச் சேருங்கள்.',
        task: 'Développez la phrase en ajoutant une cause avec « parce que ».',
        base: 'Je suis resté à la maison.',
        answers: ["Je suis resté à la maison parce que j'étais malade.", "Je suis resté à la maison parce qu'il pleuvait.", "Je suis resté à la maison parce que j'étais fatigué."],
        rule: 'காரணம் (cause): parce que + எழுவாய் + வினை. கடந்தகாலச் சூழல் → imparfait: j’étais, il pleuvait. que + il → qu’il.'
      },
      {
        type: 'fix', focus: 'preposition',
        task: 'Corrigez la phrase.',
        wrong: "J'apprends le français pendant deux ans et je continue.",
        answers: ["J'apprends le français depuis deux ans et je continue."],
        rule: 'இன்னும் தொடரும் செயல் → « depuis » (preposition). « pendant » முடிந்துவிட்ட கால அளவுக்கு மட்டும்.'
      },
      {
        type: 'transform', focus: 'temps',
        ta: '« quand » கொண்டு ஒரே வாக்கியமாக்குங்கள்: நடந்துகொண்டிருந்த செயல் (imparfait) + நிகழ்வு (passé composé).',
        task: 'Reliez avec « quand » : une action en cours (imparfait) et un événement (passé composé).',
        parts: ['Je dormais.', 'Mon fils est rentré.'],
        answers: ['Je dormais quand mon fils est rentré.', 'Quand mon fils est rentré, je dormais.'],
        rule: 'பின்னணிச் செயல் imparfait-இல் (je dormais), இடையில் நடந்த நிகழ்வு passé composé-இல் (est rentré), « quand » இணைக்கும் (temps).'
      },
      {
        type: 'free', focus: 'question',
        ta: 'மருந்தகத்தில்: உங்களுக்குத் தலைவலி என்று சொல்லி, ஒரு மருந்து கேளுங்கள்.',
        task: 'À la pharmacie, dites que vous avez mal à la tête et demandez un médicament.',
        answers: ["J'ai mal à la tête, est-ce que vous avez un médicament, s'il vous plaît ?", "Bonjour, j'ai mal à la tête. Vous pouvez me donner un médicament ?", "J'ai mal à la tête, je voudrais un médicament, s'il vous plaît."],
        rule: 'வலி: avoir mal à + உடல் பகுதி (j’ai mal à la tête). மரியாதையான கோரிக்கை (question): « Est-ce que vous avez… ? », « Vous pouvez… ? », « Je voudrais… ».'
      }
    ]
  }
];
