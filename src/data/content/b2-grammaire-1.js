// B2 – Grammaire, part 1 (topics 2–13 not covered by the original lessons).

export default [
  {
    id: 11,
    cover: '🕰️',
    title: 'கடந்த Subjonctif',
    french: 'Subjonctif passé',
    description: 'que j’aie fini, qu’il soit parti — முடிந்த செயலைப் பற்றிய உணர்வு.',
    explanation: [
      'Subjonctif passé = avoir / être (subjonctif présent) + participe passé: que j’aie fini, qu’elle soit partie.',
      'முக்கிய வினையை விட முன்பே முடிந்த செயலுக்கு: "Je suis content que tu aies réussi." (நீ வெற்றி பெற்றதில் மகிழ்ச்சி — வெற்றி முன்பே நடந்தது).',
      'இணைப்புச் சொற்களுடன்: "bien qu’il soit arrivé en retard", "avant que tu sois parti", "Je doute qu’il ait compris."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'Présent அல்லது Passé?',
        columns: [
          { title: 'Subj. présent (இப்போது/பின்)', tone: 'blue', items: [{ fr: 'Je suis content que tu viennes.', ta: 'நீ வருவதில் மகிழ்ச்சி' }] },
          { title: 'Subj. passé (முன்பே)', tone: 'pink', items: [{ fr: 'Je suis content que tu sois venu.', ta: 'நீ வந்ததில் மகிழ்ச்சி' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je regrette que tu n’aies pas pu venir.', ta: 'உன்னால் வர முடியாமல் போனதற்கு வருந்துகிறேன்.' },
      { fr: 'Bien qu’elle ait beaucoup travaillé, elle a échoué.', ta: 'நிறைய உழைத்தும் அவள் தோல்வியடைந்தாள்.' },
      { fr: 'Il est possible qu’il soit déjà parti.', ta: 'அவன் ஏற்கனவே கிளம்பியிருக்கலாம்.' },
      { fr: 'Je ne crois pas qu’ils aient compris.', ta: 'அவர்கள் புரிந்துகொண்டதாக நான் நினைக்கவில்லை.' },
      { fr: 'Nous sommes heureux que vous soyez venus si nombreux.', ta: 'நீங்கள் இவ்வளவு பேர் வந்ததில் எங்களுக்கு மகிழ்ச்சி.' }
    ],
    quiz: [
      { question: 'Je suis ravi que vous ___ venus hier.', options: ['êtes', 'soyez', 'seriez'], answer: 1 },
      { question: 'Bien qu’il ___ fini, il reste. (avoir)', options: ['a', 'ait', 'aura'], answer: 1 },
      { question: 'Subjonctif passé அமைப்பு —', options: ['avoir/être (subj. présent) + participe', 'avoir/être (imparfait) + participe', 'que + infinitif'], answer: 0 }
    ]
  },
  {
    id: 12,
    cover: '⚖️',
    title: 'Indicatif அல்லது Subjonctif?',
    french: 'Indicatif ou subjonctif',
    description: 'உறுதி / அகநிலை — நுணுக்கமான தேர்வுகள்.',
    explanation: [
      'Indicatif = உண்மை, உறுதி: penser, croire, espérer (!), il est certain / évident / probable que. "J’espère qu’il viendra." — espérer எப்போதும் indicatif!',
      'Subjonctif = விருப்பம், உணர்வு, சந்தேகம், சாத்தியம்: il est possible que, il semble que, douter que, il est rare que.',
      'எதிர்மறை (négation) / கேள்வி மாற்றும்: "Je pense qu’il a raison" → "Je ne pense pas qu’il ait raison" / "Penses-tu qu’il ait raison ?" பொருள் மாறும் வினைகள்: "Il semble que" (subj.), ஆனால் "Il me semble que" (ind.).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'கவனமான ஜோடிகள்',
        columns: [
          { title: 'Indicatif', tone: 'blue', items: [{ fr: 'Il est probable que...' }, { fr: 'J’espère que...' }, { fr: 'Il me semble que...' }, { fr: 'Je pense que...' }] },
          { title: 'Subjonctif', tone: 'pink', items: [{ fr: 'Il est possible que...' }, { fr: 'Je souhaite que...' }, { fr: 'Il semble que...' }, { fr: 'Je ne pense pas que...' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’espère que tu vas bien.', ta: 'நீ நலமாக இருப்பாய் என்று நம்புகிறேன் (indicatif).' },
      { fr: 'Je souhaite que tu ailles bien.', ta: 'நீ நலமாக இருக்க வாழ்த்துகிறேன் (subjonctif).' },
      { fr: 'Il est probable qu’il pleuvra.', ta: 'மழை பெய்ய வாய்ப்புண்டு.' },
      { fr: 'Il est possible qu’il pleuve.', ta: 'மழை பெய்யக்கூடும்.' },
      { fr: 'Crois-tu qu’il soit honnête ?', ta: 'அவன் நேர்மையானவன் என்று நம்புகிறாயா?' }
    ],
    quiz: [
      { question: 'J’espère qu’il ___ beau demain. (faire)', options: ['fera', 'fasse'], answer: 0 },
      { question: 'Il est possible qu’elle ___ en retard. (être)', options: ['est', 'soit'], answer: 1 },
      { question: 'Il est évident que tu ___ raison. (avoir)', options: ['as', 'aies'], answer: 0 }
    ]
  },
  {
    id: 13,
    cover: '🔗',
    title: 'கால இணக்கம் (concordance des temps)',
    french: 'Concordance des temps',
    description: 'முக்கிய வினையின் காலத்துக்கு ஏற்ப உட்பிரிவின் காலம்.',
    explanation: [
      'முக்கிய வினை நிகழ்காலம் / எதிர்காலம் → உட்பிரிவில் எந்தக் காலமும்: "Je sais qu’il vient / est venu / viendra."',
      'முக்கிய வினை கடந்த காலம் → முன் நடந்தது: plus-que-parfait; ஒரே நேரம்: imparfait; பின் நடப்பது: conditionnel présent. "Je savais qu’il était venu / venait / viendrait."',
      'Subjonctif உடன்: அதே நேரம் / பின் → subj. présent; முன் → subj. passé: "Je voulais qu’il vienne." "J’étais content qu’il soit venu."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'முக்கிய வினை கடந்த காலத்தில் இருந்தால்',
        headers: ['உறவு', 'உட்பிரிவுக் காலம்', 'உதாரணம்'],
        rows: [
          ['முன் (antériorité)', '|plus-que-parfait|', 'Il a dit qu’il avait fini.'],
          ['ஒரே நேரம் (simultanéité)', '|imparfait|', 'Il a dit qu’il était malade.'],
          ['பின் (postériorité)', '|conditionnel présent|', 'Il a dit qu’il viendrait.']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je pensais que tu étais parti.', ta: 'நீ கிளம்பிவிட்டாய் என்று நினைத்தேன்.' },
      { fr: 'Elle savait qu’il réussirait.', ta: 'அவன் வெற்றி பெறுவான் என்று அவளுக்குத் தெரியும்.' },
      { fr: 'On m’a dit que le magasin avait fermé.', ta: 'கடை மூடப்பட்டதாக என்னிடம் சொன்னார்கள்.' },
      { fr: 'Il fallait que nous partions.', ta: 'நாங்கள் கிளம்ப வேண்டியிருந்தது.' },
      { fr: 'Il m’a promis qu’il m’appellerait.', ta: 'என்னை அழைப்பதாக அவன் வாக்குறுதி அளித்தான்.' }
    ],
    quiz: [
      { question: 'Je croyais qu’il ___ demain. (arriver — பின்)', options: ['arrivera', 'arriverait', 'arrivait'], answer: 1 },
      { question: 'Elle a dit qu’elle ___ déjà mangé. (முன்)', options: ['a', 'avait', 'aurait'], answer: 1 },
      { question: 'Je savais que tu ___ fatigué. (ஒரே நேரம்)', options: ['es', 'étais', 'seras'], answer: 1 }
    ]
  },
  {
    id: 14,
    cover: '🌗',
    title: 'நிபந்தனை வினை — நிகழ் மற்றும் கடந்த',
    french: 'Conditionnel présent et passé',
    description: 'கற்பனை, மரியாதை, வருத்தம், உறுதிப்படுத்தப்படாத தகவல்.',
    explanation: [
      'Conditionnel présent (je ferais): நிகழ்கால / எதிர்காலக் கற்பனை, மரியாதை, அறிவுரை. Conditionnel passé (j’aurais fait): நடக்காத கடந்தகாலச் செயல், வருத்தம்.',
      'பத்திரிகை நிபந்தனை வினை: உறுதிப்படுத்தப்படாத தகவல் — "Le suspect aurait quitté le pays." (சந்தேக நபர் நாட்டை விட்டு வெளியேறியிருக்கலாம்).',
      'கலப்பு நிபந்தனை: si + plus-que-parfait → conditionnel présent: "Si j’avais étudié la médecine, je serais médecin aujourd’hui."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'பயன்கள்',
        headers: ['பயன்', 'Présent', 'Passé'],
        rows: [
          ['கற்பனை', 'Je voyagerais.', 'J’aurais voyagé.'],
          ['மரியாதை / வருத்தம்', 'Je voudrais...', 'J’aurais voulu...'],
          ['அறிவுரை / குற்றச்சாட்டு', 'Tu devrais...', 'Tu aurais dû...'],
          ['உறுதியற்ற தகவல்', 'Il serait malade.', 'Il aurait démissionné.']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Selon la presse, le ministre aurait démissionné.', ta: 'பத்திரிகைகளின்படி, அமைச்சர் ராஜினாமா செய்திருக்கலாம்.' },
      { fr: 'Tu aurais dû me le dire.', ta: 'நீ அதை என்னிடம் சொல்லியிருக்க வேண்டும்.' },
      { fr: 'J’aurais tellement voulu être là.', ta: 'நான் அங்கே இருந்திருக்க மிகவும் விரும்பியிருப்பேன்.' },
      { fr: 'Si j’avais pris le train, je serais déjà arrivé.', ta: 'ரயிலில் வந்திருந்தால் இதற்குள் வந்திருப்பேன்.' },
      { fr: 'Pourriez-vous m’aider, s’il vous plaît ?', ta: 'தயவுசெய்து எனக்கு உதவ முடியுமா? (மரியாதை)' }
    ],
    quiz: [
      { question: '"L’accident aurait fait 3 victimes" —', options: ['உறுதியான தகவல்', 'உறுதிப்படுத்தப்படாத தகவல்', 'எதிர்காலம்'], answer: 1 },
      { question: 'Si tu m’avais écouté, tu ___ maintenant. (ne pas être perdu)', options: ['ne serais pas perdu', 'n’aurais pas été perdu', 'n’es pas perdu'], answer: 0 },
      { question: 'Vous ___ dû réserver. (வருத்தம்/குற்றச்சாட்டு)', options: ['auriez', 'aurez', 'avez'], answer: 0 }
    ]
  },
  {
    id: 15,
    cover: '⏳',
    title: 'Plus-que-parfait — ஆழமாக',
    french: 'Plus-que-parfait approfondi',
    description: 'கதை சொல்லல், வருத்தம், நிபந்தனை, அறிவிப்புப் பேச்சு.',
    explanation: [
      'கதைகளில் பின்னோக்கு (flashback): "Ce jour-là, il était heureux : il avait enfin obtenu son diplôme."',
      'வருத்தம் / விருப்பம்: si seulement + plus-que-parfait: "Si seulement j’avais su !" (எனக்கு மட்டும் தெரிந்திருந்தால்!)',
      'நடக்காத நிபந்தனை (si + PQP → cond. passé) மற்றும் அறிவிப்புப் பேச்சு (passé composé → PQP). déjà, jamais, à peine உடன்: "À peine était-il arrivé qu’il est reparti."'
    ],
    visuals: [
      {
        type: 'timeline',
        title: 'பின்னோக்கு',
        points: [
          { at: 20, fr: 'il avait obtenu son diplôme', ta: 'முன்பு — PQP' },
          { at: 60, fr: 'ce jour-là, il était heureux', ta: 'கதையின் நேரம் — imparfait' },
          { at: 92, fr: 'maintenant', ta: 'இப்போது', now: true }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Si seulement tu m’avais prévenu !', ta: 'நீ மட்டும் என்னிடம் சொல்லியிருந்தால்!' },
      { fr: 'Je n’avais jamais vu un tel paysage.', ta: 'அப்படி ஒரு காட்சியை நான் அதுவரை பார்த்ததே இல்லை.' },
      { fr: 'Elle avait déjà quitté la salle.', ta: 'அவள் ஏற்கனவே அறையை விட்டு வெளியேறியிருந்தாள்.' },
      { fr: 'Il m’a avoué qu’il avait menti.', ta: 'தான் பொய் சொன்னதாக அவன் ஒப்புக்கொண்டான்.' },
      { fr: 'Quand nous sommes arrivés, tout le monde était déjà parti.', ta: 'நாங்கள் வந்தபோது எல்லோரும் ஏற்கெனவே கிளம்பியிருந்தார்கள்.' }
    ],
    quiz: [
      { question: 'Si seulement j’___ plus tôt ! (partir)', options: ['étais parti', 'serais parti', 'suis parti'], answer: 0 },
      { question: 'Il a dit qu’il ___ la vérité. (dire — முன்பு)', options: ['a dit', 'avait dit', 'dirait'], answer: 1 },
      { fr: 'Dans un récit, qu’exprime le plus-que-parfait ?', question: 'PQP கதையில் எதைக் காட்டும்?', options: ['பின்னோக்கு (முந்தைய நிகழ்வு)', 'எதிர்காலம்', 'கட்டளை'], answer: 0 }
    ]
  },
  {
    id: 16,
    cover: '🏁',
    title: 'முன் எதிர்காலம்',
    french: 'Futur antérieur',
    description: 'முடிந்திருக்கும் எதிர்காலச் செயல், அனுமானம்.',
    explanation: [
      'அமைப்பு: avoir / être (futur simple) + participe: j’aurai fini, elle sera arrivée.',
      'எதிர்காலத்தில் முந்தைய செயல்: "Quand tu auras lu ce livre, tu comprendras." "Dès que / lorsque / une fois que / après que" உடன் அடிக்கடி.',
      'கடந்தகால அனுமானம்: "Il n’est pas là ; il aura raté son train." (அவன் ரயிலைத் தவறவிட்டிருக்க வேண்டும்). காலக்கெடு: "D’ici 2030, nous aurons construit..."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'Futur antérieur',
        parts: [
          { text: 'Une fois que', ta: 'ஒருமுறை ... ஆனவுடன்' },
          { text: 'j’aurai terminé', ta: 'futur antérieur' },
          { text: '→', op: true },
          { text: 'je t’appellerai', ta: 'futur simple' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Une fois que tu auras compris, ce sera facile.', ta: 'புரிந்துகொண்டவுடன் எளிதாகிவிடும்.' },
      { fr: 'D’ici juin, j’aurai fini ma thèse.', ta: 'ஜூனுக்குள் என் ஆய்வேட்டை முடித்திருப்பேன்.' },
      { fr: 'Il aura oublié notre rendez-vous.', ta: 'அவன் நம் சந்திப்பை மறந்திருக்கக்கூடும்.' },
      { fr: 'Lorsqu’ils seront partis, on rangera.', ta: 'அவர்கள் கிளம்பிய பின் நாம் ஒழுங்குபடுத்துவோம்.' },
      { fr: 'Dès que j’aurai reçu le colis, je te préviendrai.', ta: 'பொதி கிடைத்தவுடன் உனக்குத் தெரிவிப்பேன்.' }
    ],
    quiz: [
      { question: 'Dès que j’___ mon salaire, je paierai. (recevoir)', options: ['ai reçu', 'aurai reçu', 'recevrai'], answer: 1 },
      { fr: '« Elle aura manqué le bus » — ici, le sens est :', question: '"Elle aura manqué le bus" — இங்கே பொருள்:', options: ['எதிர்காலத் திட்டம்', 'அனுமானம்', 'கட்டளை'], answer: 1 },
      { question: 'D’ici ce soir, nous ___ arrivés.', options: ['aurons', 'serons', 'sommes'], answer: 1 }
    ]
  },
  {
    id: 17,
    cover: '📜',
    title: 'இலக்கியக் கடந்த காலம்: Passé simple',
    french: 'Passé simple : compréhension et emploi',
    description: 'இலக்கியம் மற்றும் வரலாற்றின் கடந்த காலம்.',
    explanation: [
      'Passé simple பேச்சில் பயன்படுவதில்லை; நாவல்கள், கதைகள், வரலாற்று நூல்களில் passé composé க்குப் பதில் வரும். பெரும்பாலும் il/elle மற்றும் ils/elles வடிவங்களை அடையாளம் காணத் தெரிந்தால் போதும்.',
      '-er வினைகள்: il parla, ils parlèrent. -ir/-re வினைகள்: il finit, ils finirent; il prit, ils prirent. சில: il fut (être), il eut (avoir), il fit (faire), il vint (venir), il vit (voir).',
      'கதையில்: passé simple = நிகழ்வுகள், imparfait = பின்னணி: "Il faisait nuit. Soudain, il entendit un bruit et ouvrit la porte."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'அடையாளம் காண வேண்டிய வடிவங்கள்',
        headers: ['infinitif', 'il / elle', 'ils / elles'],
        rows: [
          ['parler', 'parl|a|', 'parl|èrent|'],
          ['finir', 'fin|it|', 'fin|irent|'],
          ['être', '|fut|', '|furent|'],
          ['avoir', '|eut|', '|eurent|'],
          ['faire', '|fit|', '|firent|'],
          ['venir', '|vint|', '|vinrent|']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Il était une fois un roi qui eut trois filles.', ta: 'ஒரு காலத்தில் மூன்று மகள்கள் கொண்ட ஒரு அரசன் இருந்தான்.' },
      { fr: 'Napoléon fut couronné en 1804.', ta: 'நெப்போலியன் 1804 இல் முடிசூட்டப்பட்டார்.' },
      { fr: 'Elle ouvrit la lettre et pleura.', ta: 'அவள் கடிதத்தைத் திறந்து அழுதாள்.' },
      { fr: 'Ils vécurent heureux.', ta: 'அவர்கள் மகிழ்ச்சியாக வாழ்ந்தனர்.' },
      { fr: 'Le roi fit construire un grand palais.', ta: 'அரசன் ஒரு பெரிய அரண்மனையைக் கட்டுவித்தான்.' }
    ],
    quiz: [
      { question: '"il fit" — infinitif?', options: ['finir', 'faire', 'fuir'], answer: 1 },
      { question: '"ils furent" — infinitif?', options: ['avoir', 'être', 'faire'], answer: 1 },
      { question: 'Passé simple எங்கே பயன்படுகிறது?', options: ['அன்றாடப் பேச்சு', 'இலக்கியம், வரலாறு', 'குறுஞ்செய்திகள்'], answer: 1 }
    ]
  },
  {
    id: 18,
    cover: '👯‍♀️',
    title: 'இரட்டைச் சுட்டுப்பெயர்கள் (pronom) — ஆழமாக',
    french: 'Double pronominalisation approfondie',
    description: 'கடந்த காலம், infinitif, கட்டளை, y + en.',
    explanation: [
      'Passé composé இல் இரண்டு சுட்டுப்பெயர்களும் (pronom) avoir/être க்கு முன், COD முன்னால் இருப்பதால் இணக்கம் (accord): "Ces lettres ? Je les lui ai envoyées."',
      'infinitif உடன்: "Je vais te la présenter." "Il faut le leur dire." எதிர்மறைக் (négation) கட்டளை: "Ne me le dis pas." நேர்மறை: "Dis-le-moi." "Parle-lui-en."',
      'y + en ஒன்றாக: "Il y en a." "Je vous y emmène." வரிசை எப்போதும்: me/te/se/nous/vous → le/la/les → lui/leur → y → en.'
    ],
    vocabulary: [
      { fr: 'La nouvelle ? Je la lui ai annoncée.', ta: 'செய்தியா? அதை அவனுக்கு அறிவித்தேன்.' },
      { fr: 'Je vais vous l’expliquer.', ta: 'அதை உங்களுக்கு விளக்குகிறேன்.' },
      { fr: 'Parle-lui-en demain.', ta: 'நாளை அவனிடம் அதைப் பற்றிப் பேசு.' },
      { fr: 'Ne nous en parlez plus.', ta: 'இனி எங்களிடம் அதைப் பற்றிப் பேசாதீர்கள்.' },
      { fr: 'Il n’y en a plus.', ta: 'இனி அங்கே எதுவும் இல்லை.' }
    ],
    quiz: [
      { question: 'J’ai offert ces fleurs à ma mère. → Je ___ ai offertes.', options: ['lui les', 'les lui', 'leur les'], answer: 1 },
      { question: 'Montre-moi tes photos. → Montre-___ !', options: ['moi-les', 'les-moi', 'me-les'], answer: 1 },
      { question: 'Il emmène ses enfants au parc. → Il ___ emmène.', options: ['les y', 'y les', 'leur y'], answer: 0 }
    ]
  },
  {
    id: 19,
    cover: '🧬',
    title: 'கூட்டுத் தொடர்புச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Pronoms relatifs composés : lequel, auquel, duquel',
    description: 'முன்னிடைச் சொல் + lequel.',
    explanation: [
      'முன்னிடைச் சொல்லுக்குப் பிறகு பொருளைக் குறிக்க: lequel, laquelle, lesquels, lesquelles: "le stylo avec lequel j’écris", "la raison pour laquelle je pars".',
      'à உடன் இணைவு: auquel, à laquelle, auxquels, auxquelles: "le projet auquel je pense", "les questions auxquelles il a répondu".',
      'de உடன் (நீண்ட முன்னிடைச் சொல்): duquel, de laquelle, desquels, desquelles: "le parc près duquel j’habite". நபர்களுக்கு "qui" பயன்படுத்தலாம்: "l’ami avec qui je voyage".'
    ],
    visuals: [
      {
        type: 'table',
        title: 'lequel குடும்பம்',
        headers: ['', 'ஆ.ஒ', 'பெ.ஒ', 'ஆ.ப', 'பெ.ப'],
        rows: [
          ['(prép.) +', 'lequel', 'laquelle', 'lesquels', 'lesquelles'],
          ['à +', '|auquel|', 'à laquelle', '|auxquels|', '|auxquelles|'],
          ['de +', '|duquel|', 'de laquelle', '|desquels|', '|desquelles|']
        ]
      }
    ],
    vocabulary: [
      { fr: 'la raison pour laquelle je suis ici', ta: 'நான் இங்கே இருப்பதற்கான காரணம்' },
      { fr: 'l’entreprise dans laquelle il travaille', ta: 'அவன் வேலை செய்யும் நிறுவனம்' },
      { fr: 'le concours auquel elle participe', ta: 'அவள் பங்கேற்கும் போட்டி' },
      { fr: 'la maison à côté de laquelle il y a un lac', ta: 'அருகில் ஏரி உள்ள வீடு' },
      { fr: 'les problèmes auxquels nous faisons face', ta: 'நாம் எதிர்கொள்ளும் பிரச்சினைகள்' }
    ],
    quiz: [
      { question: 'C’est la table sur ___ j’ai posé les clés.', options: ['lequel', 'laquelle', 'lesquelles'], answer: 1 },
      { question: 'Le film ___ je pense... (penser à)', options: ['duquel', 'auquel', 'lequel'], answer: 1 },
      { question: 'L’hôtel près ___ nous dînons...', options: ['duquel', 'auquel', 'lequel'], answer: 0 }
    ]
  },
  {
    id: 20,
    cover: '🕸️',
    title: 'சிக்கலான தொடர்புச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Pronoms relatifs complexes',
    description: 'ce à quoi, ce dont, quoi, où (நேரம்), dont (உடைமை — possession).',
    explanation: [
      'முன்பெயர் இல்லாத முன்னிடைச் சொல்லுடன்: ce à quoi (à + chose): "Ce à quoi je pense, c’est..."; ce dont: "Ce dont il se plaint...".',
      '"dont" உடைமையைக் (possession) காட்ட: "l’homme dont la fille est médecin" (மகள் மருத்துவராக உள்ள மனிதர்). "un livre dont j’ai oublié le titre".',
      '"où" நேரத்துக்கும்: "le jour où", "l’époque où", "au moment où". "quoi" முன்னிடைச் சொல்லுக்குப் பின் (பொதுவான பொருள்): "Il n’y a pas de quoi."'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'எதை எப்போது?',
        items: [
          { emoji: '💭', fr: 'ce à quoi', ta: 'à + பொருள் (முன்பெயர் இல்லை)' },
          { emoji: '🗣️', fr: 'ce dont', ta: 'de + பொருள் (முன்பெயர் இல்லை)' },
          { emoji: '👨‍👧', fr: 'dont + உடைமை (possession)', ta: 'l’homme dont la fille...' },
          { emoji: '📅', fr: 'où + நேரம்', ta: 'le jour où...' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Ce à quoi je rêve, c’est de voyager.', ta: 'நான் கனவு காண்பது பயணம் செய்வதுதான்.' },
      { fr: 'Ce dont tu as besoin, c’est de repos.', ta: 'உனக்குத் தேவை ஓய்வுதான்.' },
      { fr: 'une ville dont les rues sont étroites', ta: 'குறுகிய தெருக்களைக் கொண்ட நகரம்' },
      { fr: 'l’année où j’ai rencontré ma femme', ta: 'என் மனைவியைச் சந்தித்த ஆண்டு' },
      { fr: 'Merci ! — Il n’y a pas de quoi.', ta: 'நன்றி! — பரவாயில்லை.' }
    ],
    quiz: [
      { question: '___ je m’intéresse, c’est l’histoire. (s’intéresser à)', options: ['Ce dont', 'Ce à quoi', 'Ce que'], answer: 1 },
      { question: 'C’est un auteur ___ les livres sont célèbres.', options: ['que', 'dont', 'où'], answer: 1 },
      { question: 'Je me souviens du jour ___ tu es né.', options: ['que', 'où', 'dont'], answer: 1 }
    ]
  },
  {
    id: 21,
    cover: '🏷️',
    title: 'Participe présent மற்றும் வினைப் பெயரடை (adjectif)',
    french: 'Participes présents et adjectifs verbaux',
    description: 'fatiguant / fatigant — நுணுக்கமான எழுத்து வேறுபாடுகள்.',
    explanation: [
      'Participe présent (வினை, மாறாது): "des enfants obéissant à leurs parents". Adjectif verbal (பெயரடை, பால்/எண் இணக்கம் (accord)): "des enfants obéissants".',
      'சோதனை: பின்னால் பொருள் / வினையடை இருந்தால் → participe; "très" சேர்க்க முடிந்தால் → adjectif.',
      'எழுத்து மாறுபடும் ஜோடிகள்: fatiguant / fatigant, convainquant / convaincant, différant / différent, précédant / précédent, négligeant / négligent.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'எழுத்து மாறும் ஜோடிகள்',
        headers: ['Participe présent', 'Adjectif verbal'],
        rows: [
          ['fatig|u|ant', 'fatigant(e)'],
          ['convain|qu|ant', 'convain|c|ant(e)'],
          ['différ|a|nt', 'différ|e|nt(e)'],
          ['précéd|a|nt', 'précéd|e|nt(e)'],
          ['néglige|a|nt', 'néglig|e|nt(e)']
        ]
      }
    ],
    vocabulary: [
      { fr: 'un travail fatigant', ta: 'களைப்பூட்டும் வேலை (பெயரடை — adjectif)' },
      { fr: 'En fatiguant ses élèves, il...', ta: 'தன் மாணவர்களைக் களைப்படையச் செய்து... (வினை)' },
      { fr: 'des arguments convaincants', ta: 'நம்பவைக்கும் வாதங்கள்' },
      { fr: 'la semaine précédente', ta: 'முந்தைய வாரம்' },
      { fr: 'une histoire passionnante', ta: 'ஆர்வமூட்டும் கதை' }
    ],
    quiz: [
      { question: 'Ce voyage était très ___ .', options: ['fatiguant', 'fatigant'], answer: 1 },
      { question: 'Des preuves ___ (நம்பவைக்கும்)', options: ['convainquantes', 'convaincantes'], answer: 1 },
      { question: 'Les étudiants ___ trois langues... (வினை, பொருளுடன்)', options: ['parlant', 'parlants'], answer: 0 }
    ]
  }
];
