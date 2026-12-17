// Test de positionnement : questions originales, 6 par niveau (grammaire, vocabulaire, lecture).
// Ce n'est pas un examen officiel : il conseille seulement un niveau de départ.
// options[0] est toujours la bonne réponse ; l'ordre est mélangé à l'affichage.
export const PLACEMENT_LEVELS = ['A1', 'A2', 'B1', 'B2'];
export const PASS_MARK = 4; // sur 6 par niveau

export const PLACEMENT_QUESTIONS = {
  A1: [
    {
      id: 'a1-etre',
      fr: 'Je ___ étudiant.',
      options: ['suis', 'es', 'est', 'ai'],
      explain: 'être வினை: je → suis. «Je suis étudiant» = நான் மாணவன்.'
    },
    {
      id: 'a1-avoir',
      fr: 'Nous ___ deux enfants.',
      options: ['avons', 'sommes', 'avez', 'ont'],
      explain: 'ஒன்று «உடையது» என்றால் avoir: nous → avons. «Nous avons deux enfants» = எங்களுக்கு இரண்டு குழந்தைகள்.'
    },
    {
      id: 'a1-ville',
      fr: 'Elle habite ___ Paris.',
      options: ['à', 'en', 'au', 'dans le'],
      explain: 'நகரத்தின் பெயருக்கு முன் «à»: à Paris, à Chennai, à Colombo.'
    },
    {
      id: 'a1-er',
      fr: 'Tu ___ français ?',
      options: ['parles', 'parle', 'parlons', 'parlent'],
      explain: '-er வினைகளில் tu உடன் இறுதியில் -s: tu parles. (எழுத்தில் மட்டும்; உச்சரிப்பு parle போலவே.)'
    },
    {
      id: 'a1-lieu',
      fr: 'On achète le pain à la ___.',
      options: ['boulangerie', 'pharmacie', 'poste', 'banque'],
      explain: 'boulangerie = ரொட்டிக் கடை. pharmacie = மருந்தகம், poste = அஞ்சல் அலுவலகம், banque = வங்கி.'
    },
    {
      id: 'a1-lecture',
      text: 'Bonjour ! Je m’appelle Arun. J’ai trente ans. Je travaille dans un magasin, à côté de la gare.',
      ta: 'அருண் எங்கே வேலை செய்கிறார்?',
      options: ['Dans un magasin.', 'Dans une école.', 'À l’hôpital.', 'À la maison.'],
      explain: '«Je travaille dans un magasin» = நான் ஒரு கடையில் வேலை செய்கிறேன். à côté de la gare = ரயில் நிலையத்துக்கு அருகில்.'
    }
  ],
  A2: [
    {
      id: 'a2-pc-etre',
      fr: 'Hier, nous ___ au cinéma.',
      options: ['sommes allés', 'avons allé', 'allons', 'irons'],
      explain: 'Hier (நேற்று) → passé composé. aller இயக்கத்தைக் குறிப்பதால் être உடன் வரும்: nous sommes allés.'
    },
    {
      id: 'a2-imparfait',
      fr: 'Quand j’étais petit, je ___ au football tous les samedis.',
      options: ['jouais', 'ai joué', 'joue', 'jouerai'],
      explain: 'கடந்த காலத்தில் வழக்கமாக நடந்தது → imparfait: je jouais (நான் விளையாடுவேன் / விளையாடி வந்தேன்).'
    },
    {
      id: 'a2-cod',
      fr: 'Tu as vu Marie ? — Oui, je ___ ai vue hier.',
      options: ['l’', 'la', 'lui', 'le'],
      explain: 'Marie = நேரடிச் செயப்படுபொருள் (COD) → la. உயிரெழுத்துக்கு முன் la → l’: je l’ai vue.'
    },
    {
      id: 'a2-coi',
      fr: 'Ma mère ? Je ___ téléphone tous les soirs.',
      options: ['lui', 'la', 'le', 'leur'],
      explain: 'téléphoner à quelqu’un — «à» வருவதால் மறைமுகச் செயப்படுபொருள் (COI): ஒருவருக்கு → lui, பலருக்கு → leur.'
    },
    {
      id: 'a2-que',
      fr: 'C’est le film ___ j’ai vu hier.',
      options: ['que', 'qui', 'où', 'dont'],
      explain: 'film என்பது «vu» வினையின் செயப்படுபொருள் → que. (qui = எழுவாய், où = இடம்/நேரம்.)'
    },
    {
      id: 'a2-lecture',
      text: 'Salut Arun, désolée, je ne peux pas venir samedi : je travaille toute la journée. On se voit dimanche ? Priya',
      ta: 'பிரியா ஏன் சனிக்கிழமை வர முடியாது?',
      options: ['Elle travaille.', 'Elle est malade.', 'Elle part en vacances.', 'Elle n’aime pas sortir.'],
      explain: '«je travaille toute la journée» = நான் நாள் முழுவதும் வேலை செய்கிறேன். On se voit dimanche ? = ஞாயிறு சந்திப்போமா?'
    }
  ],
  B1: [
    {
      id: 'b1-conditionnel',
      fr: 'Si j’avais plus de temps, je ___ le piano.',
      options: ['apprendrais', 'apprendrai', 'apprends', 'apprenais'],
      explain: 'si + imparfait (avais) → conditionnel présent: j’apprendrais (கற்றுக்கொள்வேன் — நிபந்தனை நிறைவேறினால்).'
    },
    {
      id: 'b1-subjonctif',
      fr: 'Il faut que tu ___ ce dossier avant lundi.',
      options: ['finisses', 'finis', 'finiras', 'finissais'],
      explain: '«il faut que» பிறகு எப்போதும் subjonctif: que tu finisses (நீ முடிக்க வேண்டும்).'
    },
    {
      id: 'b1-dont',
      fr: 'J’ai rencontré la femme ___ le fils travaille avec moi.',
      options: ['dont', 'que', 'qui', 'où'],
      explain: '«le fils de la femme» — «de» இணைப்பைக் குறிக்கும் உறவுப் பெயர் dont: யாருடைய மகன் → dont le fils.'
    },
    {
      id: 'b1-accord',
      fr: 'Mes clés ? Je ne les ai pas encore ___.',
      options: ['trouvées', 'trouvé', 'trouvés', 'trouver'],
      explain: 'avoir உடன், COD (les = les clés, பெண்பால் பன்மை) வினைக்கு முன் வந்தால் participe passé ஒத்துப்போகும்: trouvées.'
    },
    {
      id: 'b1-malgre',
      fr: '___ la pluie, nous sommes sortis nous promener.',
      options: ['Malgré', 'Grâce à', 'Parce que', 'Donc'],
      explain: 'malgré + பெயர்ச்சொல் = «…இருந்தும்». மழை இருந்தும் வெளியே சென்றோம். grâce à = நல்ல காரணம்; parce que பிறகு வாக்கியம் வேண்டும்.'
    },
    {
      id: 'b1-lecture',
      text: 'La mairie informe les habitants que la piscine municipale sera fermée du 3 au 17 mars pour travaux. Les abonnements seront prolongés de deux semaines.',
      ta: 'நீச்சல் குளச் சந்தாக்களுக்கு என்ன நடக்கும்?',
      options: ['Ils seront prolongés.', 'Ils seront remboursés.', 'Ils seront annulés.', 'Ils coûteront plus cher.'],
      explain: 'prolonger = நீட்டித்தல். குளம் இரண்டு வாரம் மூடப்படுவதால், சந்தாக்கள் இரண்டு வாரம் நீட்டிக்கப்படும்.'
    }
  ],
  B2: [
    {
      id: 'b2-bien-que',
      fr: 'Bien qu’il ___ beaucoup travaillé, il n’a pas réussi l’examen.',
      options: ['ait', 'a', 'avait', 'aura'],
      explain: '«bien que» (…இருந்தபோதிலும்) பிறகு subjonctif: qu’il ait travaillé (subjonctif passé).'
    },
    {
      id: 'b2-concordance',
      fr: 'Le directeur a annoncé qu’il ___ sa démission la semaine suivante.',
      options: ['présenterait', 'présentera', 'présente', 'présenterai'],
      explain: 'கடந்த காலச் சொல்லுக்குப் பின் (a annoncé) வரும் எதிர்காலம் → conditionnel: il présenterait (காலப் பொருத்தம்).'
    },
    {
      id: 'b2-laquelle',
      fr: 'C’est la raison pour ___ j’ai refusé ce poste.',
      options: ['laquelle', 'lequel', 'quoi', 'que'],
      explain: 'முன்னிடைச்சொல் (pour) + உறவுப் பெயர்: raison பெண்பால் ஒருமை → pour laquelle.'
    },
    {
      id: 'b2-de-peur',
      fr: 'Il a pris un parapluie de peur qu’il ___.',
      options: ['pleuve', 'pleut', 'pleuvra', 'pleuvait'],
      explain: '«de peur que» (…ஆகிவிடுமோ என்ற அச்சத்தில்) பிறகு subjonctif: qu’il pleuve.'
    },
    {
      id: 'b2-toutefois',
      fr: 'Le projet est ambitieux ; ___, son financement reste incertain.',
      options: ['toutefois', 'donc', 'ainsi', 'par conséquent'],
      explain: 'இரண்டு கருத்துகள் எதிரெதிர் → toutefois (இருப்பினும்). donc, ainsi, par conséquent = விளைவு.'
    },
    {
      id: 'b2-lecture',
      text: 'Si le télétravail réduit les temps de transport, il peut aussi isoler les salariés et brouiller la frontière entre vie professionnelle et vie privée.',
      ta: 'இந்தப் பகுதியின் கருத்து என்ன?',
      options: [
        'Le télétravail a des avantages et des inconvénients.',
        'Le télétravail n’a que des avantages.',
        'Le télétravail augmente les transports.',
        'Le télétravail est interdit.'
      ],
      explain: '«Si… il peut aussi…» = ஒரு நன்மையை ஏற்று, பிறகு குறைகளைச் சொல்கிறது: பயண நேரம் குறைகிறது, ஆனால் தனிமையும் வேலை-வாழ்க்கை எல்லை மங்கலும்.'
    }
  ]
};
