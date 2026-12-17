// B1 – Grammaire, part 1 (topics 1–13 not covered by the original lessons).

export default [
  {
    id: 11,
    cover: '🎯',
    title: 'COD மற்றும் COI — ஆழமாக',
    french: 'Les pronoms COD et COI approfondis',
    description: 'கடந்த காலம், கட்டளை, infinitif உடன் சுட்டுப்பெயர்களின் (pronom) இடம்.',
    explanation: [
      'Passé composé இல் சுட்டுப்பெயர் (pronom) avoir/être க்கு முன்: "Je l’ai vu." "Je lui ai parlé." COD முன்னால் வருவதால் இணக்கம் (accord): "Ces photos, je les ai prises."',
      'infinitif உடன் சுட்டுப்பெயர் (pronom) infinitif க்கு முன்: "Je vais le faire." "Je peux t’aider ?" "Il faut leur répondre."',
      'வினையைப் பாருங்கள்: téléphoner à, parler à, répondre à, demander à → COI (lui/leur); aider, appeler, écouter, attendre → COD (le/la/les).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'COD அல்லது COI?',
        columns: [
          { title: 'COD (நேரடி)', tone: 'blue', items: [{ fr: 'appeler qqn → je l’appelle' }, { fr: 'aider qqn → je l’aide' }, { fr: 'attendre qqn → je l’attends' }] },
          { title: 'COI (à + நபர்)', tone: 'green', items: [{ fr: 'téléphoner à qqn → je lui téléphone' }, { fr: 'répondre à qqn → je lui réponds' }, { fr: 'sourire à qqn → je lui souris' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je l’ai rencontrée hier.', ta: 'நான் அவளை நேற்று சந்தித்தேன்.' },
      { fr: 'Tu leur as écrit ?', ta: 'நீ அவர்களுக்கு எழுதினாயா?' },
      { fr: 'Je vais l’appeler ce soir.', ta: 'நான் இன்று மாலை அவனை அழைக்கப் போகிறேன்.' },
      { fr: 'Ne lui dis rien !', ta: 'அவனிடம் எதுவும் சொல்லாதே!' },
      { fr: 'Je peux vous aider ?', ta: 'நான் உங்களுக்கு உதவலாமா?' }
    ],
    quiz: [
      { question: 'J’aide ma mère. → Je ___ aide.', options: ['lui', 'l’', 'la'], answer: 1 },
      { question: 'Je téléphone à mes amis. → Je ___ téléphone.', options: ['les', 'leur', 'lui'], answer: 1 },
      { question: 'Je vais voir Paul. → Je vais ___ voir.', options: ['le', 'lui', 'l’'], answer: 0 }
    ]
  },
  {
    id: 12,
    cover: '👯',
    title: 'இரட்டைச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'La double pronominalisation',
    description: 'Je te le donne. Je le lui donne. — இரண்டு சுட்டுப்பெயர்கள் (pronom) ஒன்றாக.',
    explanation: [
      'ஒரு வாக்கியத்தில் COD மற்றும் COI இரண்டும் சுட்டுப்பெயராக (pronom) மாறினால், ஒரு நிலையான வரிசை உண்டு.',
      'வரிசை: me / te / nous / vous → le / la / les → lui / leur → y → en. "Il me le donne." "Je le lui donne." "Je leur en parle."',
      'கட்டளையில் (நேர்மறை): வினை + COD + COI: "Donne-le-moi !" "Envoie-la-leur !"'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'சுட்டுப்பெயர் (pronom) வரிசை',
        parts: [
          { text: 'me te nous vous', ta: '1' },
          { text: '→', op: true },
          { text: 'le la les', ta: '2' },
          { text: '→', op: true },
          { text: 'lui leur', ta: '3' },
          { text: '→', op: true },
          { text: 'y', ta: '4' },
          { text: '→', op: true },
          { text: 'en', ta: '5' }
        ],
        example: { fr: 'Le livre ? Je te le prête.', ta: 'புத்தகமா? அதை உனக்கு இரவல் தருகிறேன்.' }
      }
    ],
    vocabulary: [
      { fr: 'Je te le donne.', ta: 'நான் அதை உனக்குத் தருகிறேன்.' },
      { fr: 'Elle le lui a dit.', ta: 'அவள் அதை அவனிடம் சொன்னாள்.' },
      { fr: 'Je vous en prie.', ta: 'தயவுசெய்து / பரவாயில்லை.' },
      { fr: 'Il y en a beaucoup.', ta: 'அங்கே நிறைய உள்ளன.' },
      { fr: 'Donne-le-moi !', ta: 'அதை என்னிடம் கொடு!' }
    ],
    quiz: [
      { question: 'Je donne la clé à Paul. → Je ___ donne.', options: ['lui la', 'la lui', 'le lui'], answer: 1 },
      { question: 'Tu me montres les photos ? → Tu ___ montres ?', options: ['me les', 'les me', 'leur les'], answer: 0 },
      { question: 'Il offre des fleurs à sa mère. → Il ___ offre.', options: ['lui en', 'en lui', 'la lui'], answer: 0 }
    ]
  },
  {
    id: 13,
    cover: '☝️',
    title: 'சுட்டுப் பெயர்ச்சொற்கள்',
    french: 'Les pronoms démonstratifs',
    description: 'celui, celle, ceux, celles — "இது / அது / ... உடையது".',
    explanation: [
      'பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் இருக்க: celui (ஆ.ஒ), celle (பெ.ஒ), ceux (ஆ.ப), celles (பெ.ப). தனியாக வராது — -ci/-là, de, அல்லது qui/que உடன்.',
      '"Quel gâteau ? — Celui-ci." (இது). "Ma voiture et celle de mon frère" (என் சகோதரனுடையது). "Celui qui parle est mon prof."',
      'பொருளற்ற "ça / cela / ceci": "Ça coûte combien ?" "Cela dépend." (முறைசார்).'
    ],
    visuals: [
      {
        type: 'table',
        title: 'வடிவங்கள்',
        headers: ['', 'ஒருமை', 'பன்மை'],
        rows: [
          ['ஆண்பால்', '|celui|', '|ceux|'],
          ['பெண்பால்', '|celle|', '|celles|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '👗', fr: 'Je préfère celle-ci.', ta: 'எனக்கு இது பிடிக்கும் (பெண்பால் பொருள்).' },
      { emoji: '🚗', fr: 'C’est la voiture de Paul ? — Non, c’est celle de Marie.', ta: 'இது பாலின் காரா? — இல்லை, மேரியுடையது.' },
      { emoji: '🧑‍🎓', fr: 'Ceux qui étudient réussissent.', ta: 'படிப்பவர்கள் வெற்றி பெறுவார்கள்.' },
      { emoji: '📚', fr: 'Ce livre-ci ou celui-là ?', ta: 'இந்தப் புத்தகமா அந்தப் புத்தகமா?' },
      { emoji: '🤷', fr: 'Cela dépend.', ta: 'அது பொறுத்தது.' }
    ],
    quiz: [
      { question: 'Mes chaussures et ___ de ma sœur.', options: ['celui', 'celles', 'ceux'], answer: 1 },
      { question: '___ qui arrive en retard paie le café. (ஆ.ஒ)', options: ['Celui', 'Celle', 'Ceux'], answer: 0 },
      { question: 'Quel film ? — ___-là.', options: ['Celle', 'Celui', 'Ceux'], answer: 1 }
    ]
  },
  {
    id: 14,
    cover: '🗝️',
    title: 'உடைமைப் (possession) பெயர்ச்சொற்கள்',
    french: 'Les pronoms possessifs',
    description: 'le mien, la tienne, les nôtres — "என்னுடையது".',
    explanation: [
      'உடைமைச் சொல் (possessif) + பெயர்ச்சொல்லுக்குப் பதில்: "mon livre" → "le mien" (என்னுடையது). பொருளின் பால், எண்ணுக்கு ஏற்ப மாறும்.',
      'வடிவங்கள்: le mien / la mienne / les miens / les miennes; le tien...; le sien...; le nôtre / la nôtre / les nôtres; le vôtre...; le leur / la leur / les leurs.',
      'à / de உடன் இணைவு: "Je pense au mien" (à + le mien), "Il parle des siens".'
    ],
    visuals: [
      {
        type: 'table',
        title: 'உடைமைப் (possession) பெயர்ச்சொற்கள்',
        headers: ['', 'ஆ.ஒ', 'பெ.ஒ', 'ஆ.ப', 'பெ.ப'],
        rows: [
          ['je', 'le mien', 'la mienne', 'les miens', 'les miennes'],
          ['tu', 'le tien', 'la tienne', 'les tiens', 'les tiennes'],
          ['il / elle', 'le sien', 'la sienne', 'les siens', 'les siennes'],
          ['nous', 'le nôtre', 'la nôtre', 'les nôtres', 'les nôtres'],
          ['vous', 'le vôtre', 'la vôtre', 'les vôtres', 'les vôtres'],
          ['ils / elles', 'le leur', 'la leur', 'les leurs', 'les leurs']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Ce stylo, c’est le mien.', ta: 'இந்தப் பேனா என்னுடையது.' },
      { fr: 'Ta maison est plus grande que la mienne.', ta: 'உன் வீடு என்னுடையதை விடப் பெரியது.' },
      { fr: 'Nos enfants jouent avec les leurs.', ta: 'எங்கள் குழந்தைகள் அவர்களுடையவர்களுடன் விளையாடுகிறார்கள்.' },
      { fr: 'C’est à vous ? — Oui, c’est le nôtre.', ta: 'இது உங்களுடையதா? — ஆம், எங்களுடையது.' },
      { fr: 'Je pense souvent aux miens.', ta: 'என் உறவினர்களை அடிக்கடி நினைக்கிறேன்.' }
    ],
    quiz: [
      { question: 'C’est ta voiture ? — Oui, c’est ___ .', options: ['le mien', 'la mienne', 'les miennes'], answer: 1 },
      { question: 'Mes parents et ___ (உன்னுடையவர்கள்)', options: ['les tiens', 'les tiennes', 'le tien'], answer: 0 },
      { question: 'Leur jardin est beau, mais ___ est plus grand. (எங்களுடையது)', options: ['le nôtre', 'la nôtre', 'les nôtres'], answer: 0 }
    ]
  },
  {
    id: 15,
    cover: '🌫️',
    title: 'பொதுச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms indéfinis',
    description: 'chacun, plusieurs, certains, quelques-uns, aucun, n’importe qui.',
    explanation: [
      'அளவு: chacun(e) (ஒவ்வொருவரும்), plusieurs (பலர்), certains / certaines (சிலர்), quelques-uns (சில), tous / toutes (அனைவரும்).',
      'எதிர்மறை (négation): aucun(e) ... ne (ஒன்றும் இல்லை / யாரும் இல்லை): "Aucun étudiant n’est venu." "Je n’en ai aucun."',
      '"n’importe" (எதுவாயினும்): n’importe qui (யாராயினும்), n’importe quoi (எதுவாயினும் / முட்டாள்தனம்), n’importe où, n’importe quand.'
    ],
    vocabulary: [
      { emoji: '🙋', fr: 'Chacun a son avis.', ta: 'ஒவ்வொருவருக்கும் அவர் கருத்து உண்டு.' },
      { emoji: '👥', fr: 'Plusieurs sont partis.', ta: 'பலர் கிளம்பிவிட்டனர்.' },
      { emoji: '🧑‍🤝‍🧑', fr: 'Certains pensent que...', ta: 'சிலர் ... என்று நினைக்கிறார்கள்' },
      { emoji: '🚫', fr: 'Je n’ai aucune idée.', ta: 'எனக்கு எந்த யோசனையும் இல்லை.' },
      { emoji: '🤪', fr: 'Tu dis n’importe quoi !', ta: 'நீ என்ன உளறுகிறாய்!' },
      { emoji: '🌍', fr: 'On peut aller n’importe où.', ta: 'எங்கு வேண்டுமானாலும் போகலாம்.' }
    ],
    quiz: [
      { question: '"Je n’ai aucune idée" —', options: ['எனக்கு நிறைய யோசனைகள்', 'எனக்கு எந்த யோசனையும் இல்லை', 'எனக்கு ஒரு யோசனை'], answer: 1 },
      { question: '___ des élèves ont réussi. (சிலர்)', options: ['Chacun', 'Certains', 'Aucun'], answer: 1 },
      { question: '"n’importe qui" —', options: ['யாருமில்லை', 'யாராயினும்', 'எல்லோரும்'], answer: 1 }
    ]
  },
  {
    id: 16,
    cover: '🤔',
    title: 'கேள்விப் பெயரடைகளும் (adjectif) சுட்டுப்பெயர்களும் (pronom)',
    french: 'Les adjectifs et pronoms interrogatifs',
    description: 'quel / quelle ? lequel / laquelle ? — "எந்த? எது?"',
    explanation: [
      'பெயரடை (adjectif) "quel" பெயர்ச்சொல்லுடன்: quel livre ?, quelle robe ?, quels films ?, quelles chaussures ? "Quelle est ta couleur préférée ?"',
      'சுட்டுப்பெயர் (pronom) "lequel" பெயர்ச்சொல்லுக்குப் பதில் (பல தேர்வுகளிலிருந்து): lequel, laquelle, lesquels, lesquelles: "J’ai deux robes. Laquelle tu préfères ?"',
      'à / de உடன்: auquel, auxquels / duquel, desquels: "Auquel de ces films penses-tu ?"'
    ],
    visuals: [
      {
        type: 'table',
        title: 'quel → lequel',
        headers: ['', 'பெயரடை (+ பெயர்)', 'சுட்டுப்பெயர் (தனியாக)'],
        rows: [
          ['ஆ.ஒ', 'quel', '|lequel|'],
          ['பெ.ஒ', 'quelle', '|laquelle|'],
          ['ஆ.ப', 'quels', '|lesquels|'],
          ['பெ.ப', 'quelles', '|lesquelles|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🎨', fr: 'Quelle est ta couleur préférée ?', ta: 'உனக்குப் பிடித்த நிறம் எது?' },
      { emoji: '📚', fr: 'Quels livres lisez-vous ?', ta: 'நீங்கள் எந்தப் புத்தகங்களைப் படிக்கிறீர்கள்?' },
      { emoji: '👟', fr: 'Lesquelles tu veux ?', ta: 'உனக்கு எவை வேண்டும்?' },
      { emoji: '🍰', fr: 'Lequel est le meilleur ?', ta: 'எது சிறந்தது?' },
      { emoji: '😮', fr: 'Quelle surprise !', ta: 'என்ன ஆச்சரியம்!' }
    ],
    quiz: [
      { question: '___ heure est-il ?', options: ['Quel', 'Quelle', 'Laquelle'], answer: 1 },
      { question: 'Il y a trois gâteaux. ___ veux-tu ?', options: ['Quel', 'Lequel', 'Laquelle'], answer: 1 },
      { question: '___ chaussures préfères-tu ?', options: ['Quels', 'Quelles', 'Lesquelles'], answer: 1 }
    ]
  },
  {
    id: 17,
    cover: '🧷',
    title: 'தொடர்பு உட்பிரிவுகள்',
    french: 'Les propositions subordonnées relatives',
    description: 'ce qui, ce que, ce dont — "எது ... அது".',
    explanation: [
      'முன்பெயர் (antécédent) இல்லாதபோது "ce" சேர்க்கவும்: ce qui (எழுவாய் — sujet), ce que (பொருள்), ce dont (de + ...).',
      '"Ce qui m’intéresse, c’est la musique." (எனக்கு ஆர்வமூட்டுவது இசை). "Dis-moi ce que tu veux." (உனக்கு என்ன வேண்டும் என்று சொல்).',
      '"Ce dont j’ai besoin, c’est de repos." (avoir besoin de → dont). முன்னிடைச் சொல்லுடன்: "la personne avec qui je travaille".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'ce qui / ce que / ce dont',
        columns: [
          { title: 'ce qui + வினை', tone: 'blue', items: [{ fr: 'Ce qui est important...' }] },
          { title: 'ce que + எழுவாய் (sujet)', tone: 'green', items: [{ fr: 'Ce que je veux...' }] },
          { title: 'ce dont (de)', tone: 'pink', items: [{ fr: 'Ce dont je parle...' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Ce qui me plaît, c’est ton sourire.', ta: 'எனக்குப் பிடித்தது உன் புன்னகை.' },
      { fr: 'Je ne comprends pas ce que tu dis.', ta: 'நீ சொல்வது எனக்குப் புரியவில்லை.' },
      { fr: 'C’est ce dont je rêve.', ta: 'நான் கனவு காண்பது இதுதான்.' },
      { fr: 'la collègue avec qui je déjeune', ta: 'நான் மதிய உணவு சாப்பிடும் சக ஊழியர்' },
      { fr: 'Fais ce que tu veux.', ta: 'உனக்கு விருப்பமானதைச் செய்.' }
    ],
    quiz: [
      { question: 'Dis-moi ___ tu penses.', options: ['ce qui', 'ce que', 'ce dont'], answer: 1 },
      { question: '___ m’inquiète, c’est le prix.', options: ['Ce qui', 'Ce que', 'Ce dont'], answer: 0 },
      { question: 'Voilà ___ j’ai besoin.', options: ['ce que', 'ce qui', 'ce dont'], answer: 2 }
    ]
  },
  {
    id: 18,
    cover: '📩',
    title: 'Que உடன் வரும் உட்பிரிவுகள்',
    french: 'Les propositions complétives',
    description: 'Je pense que... / Je veux que... — indicatif அல்லது subjonctif?',
    explanation: [
      'complétive = "que" உடன் தொடங்கும் உட்பிரிவு, முக்கிய வினையின் பொருளாக: "Je sais que tu es là."',
      'நம்பிக்கை, கூற்று, உறுதி → indicatif: penser que, croire que, dire que, savoir que, être sûr que: "Je pense qu’il viendra."',
      'விருப்பம், கட்டாயம், உணர்வு, சந்தேகம் → subjonctif: vouloir que, il faut que, aimer que, avoir peur que, douter que: "Je veux qu’il vienne." எதிர்மறை (négation) "Je ne pense pas qu’il vienne" → subjonctif.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'Indicatif அல்லது Subjonctif?',
        columns: [
          { title: 'Indicatif (உறுதி)', tone: 'blue', items: [{ fr: 'je pense que' }, { fr: 'je sais que' }, { fr: 'il est sûr que' }] },
          { title: 'Subjonctif (விருப்பம்/உணர்வு)', tone: 'pink', items: [{ fr: 'je veux que' }, { fr: 'il faut que' }, { fr: 'j’ai peur que' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je crois qu’il a raison.', ta: 'அவன் சரி என்று நம்புகிறேன்.' },
      { fr: 'Elle dit qu’elle est fatiguée.', ta: 'தான் சோர்வாக இருப்பதாக அவள் சொல்கிறாள்.' },
      { fr: 'Je veux que tu sois heureux.', ta: 'நீ மகிழ்ச்சியாக இருக்க வேண்டும் என்று விரும்புகிறேன்.' },
      { fr: 'Il faut que nous partions.', ta: 'நாங்கள் கிளம்ப வேண்டும்.' },
      { fr: 'Je ne pense pas qu’il soit là.', ta: 'அவன் இங்கே இருப்பான் என்று நினைக்கவில்லை.' }
    ],
    quiz: [
      { question: 'Je sais qu’il ___ malade. (être)', options: ['est', 'soit'], answer: 0 },
      { question: 'Je veux que tu ___ . (venir)', options: ['viens', 'viennes'], answer: 1 },
      { question: 'Je ne crois pas qu’elle ___ raison. (avoir)', options: ['a', 'ait'], answer: 1 }
    ]
  },
  {
    id: 19,
    cover: '🔍',
    title: 'காரணம்',
    french: 'La cause : parce que, puisque, comme, étant donné que',
    description: 'காரணத்தை வெவ்வேறு நுணுக்கங்களுடன் சொல்லுதல்.',
    explanation: [
      '"parce que" — புதிய காரணம், "pourquoi ?" க்குப் பதில். "puisque" — கேட்பவருக்குத் தெரிந்த காரணம்: "Puisque tu es là, aide-moi !" (நீ இங்கேதான் இருக்கிறாய், உதவு!)',
      '"comme" — எப்போதும் வாக்கியத் தொடக்கத்தில்: "Comme il pleuvait, nous sommes restés." "étant donné que / vu que" — முறைசார், உண்மையான சூழல்.',
      'பெயர்ச்சொல்லுடன்: à cause de (எதிர்மறை — négation), grâce à (நேர்மறை), en raison de (முறைசார் — அறிவிப்புகளில்): "en raison des travaux".'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'காரணச் சொற்கள்',
        items: [
          { emoji: '❓', fr: 'parce que', ta: 'ஏனென்றால் (புதிய தகவல்)' },
          { emoji: '🤝', fr: 'puisque', ta: 'தெரிந்த காரணம்' },
          { emoji: '⬅️', fr: 'comme', ta: 'தொடக்கத்தில் மட்டும்' },
          { emoji: '📋', fr: 'étant donné que', ta: 'முறைசார்' },
          { emoji: '📢', fr: 'en raison de', ta: '+ பெயர், அறிவிப்பு' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Comme j’étais malade, je ne suis pas venu.', ta: 'உடம்பு சரியில்லாததால் நான் வரவில்லை.' },
      { fr: 'Puisque tu insistes, je viens.', ta: 'நீ வற்புறுத்துவதால், நான் வருகிறேன்.' },
      { fr: 'Étant donné que le train est annulé, prenons le bus.', ta: 'ரயில் ரத்தானதால், பேருந்தில் செல்வோம்.' },
      { fr: 'Le magasin est fermé en raison des travaux.', ta: 'பணிகள் காரணமாகக் கடை மூடப்பட்டுள்ளது.' },
      { fr: 'Grâce à ton aide, j’ai fini à temps.', ta: 'உன் உதவியால் நேரத்துக்கு முடித்தேன்.' }
    ],
    quiz: [
      { question: '___ il faisait froid, j’ai mis un manteau. (தொடக்கத்தில்)', options: ['Parce que', 'Comme', 'Car'], answer: 1 },
      { fr: 'Quand utilise-t-on « puisque » ?', question: '"Puisque" எப்போது?', options: ['புதிய காரணம்', 'இருவருக்கும் தெரிந்த காரணம்', 'நோக்கம்'], answer: 1 },
      { question: 'Vol annulé ___ la grève.', options: ['parce que', 'en raison de', 'comme'], answer: 1 }
    ]
  },
  {
    id: 20,
    cover: '➡️',
    title: 'விளைவு',
    french: 'La conséquence : donc, alors, si bien que',
    description: 'அதனால், ஆகவே, அதன் விளைவாக.',
    explanation: [
      'எளியவை: donc (ஆகவே), alors (அதனால் — பேச்சில்), c’est pourquoi (அதனால்தான்): "Il pleut, donc je prends un parapluie."',
      '"si bien que / de sorte que" + indicatif — விளைவு: "Il a beaucoup travaillé, si bien qu’il a réussi."',
      'தீவிரம் + விளைவு: si / tellement + பெயரடை (adjectif) + que: "Il était si fatigué qu’il s’est endormi." tant de / tellement de + பெயர் + que: "J’ai tellement de travail que je ne dors pas."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'தீவிரம் → விளைவு',
        parts: [
          { text: 'Il était', ta: 'அவன் இருந்தான்' },
          { text: 'si fatigué', ta: 'அவ்வளவு சோர்வாக' },
          { text: 'qu’', op: true },
          { text: 'il s’est endormi', ta: 'தூங்கிவிட்டான்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’ai raté le bus, donc je suis en retard.', ta: 'பேருந்தைத் தவறவிட்டேன், ஆகவே தாமதம்.' },
      { fr: 'Il n’y avait plus de place, alors on est partis.', ta: 'இடம் இல்லை, அதனால் கிளம்பினோம்.' },
      { fr: 'Elle a bien révisé, si bien qu’elle a eu 18/20.', ta: 'நன்றாகப் படித்ததால் அவள் 18/20 பெற்றாள்.' },
      { fr: 'C’était tellement drôle que j’ai pleuré.', ta: 'அவ்வளவு வேடிக்கையாக இருந்ததால் அழுதேன்.' },
      { fr: 'C’est pourquoi je suis ici.', ta: 'அதனால்தான் நான் இங்கே இருக்கிறேன்.' }
    ],
    quiz: [
      { question: 'Il fait beau, ___ on va à la plage.', options: ['parce que', 'donc', 'puisque'], answer: 1 },
      { question: 'Il parlait ___ vite que je n’ai rien compris.', options: ['si', 'tant de', 'donc'], answer: 0 },
      { fr: 'Qu’exprime « si bien que » ?', question: '"si bien que" எதைக் காட்டுகிறது?', options: ['காரணம்', 'விளைவு', 'நோக்கம்'], answer: 1 }
    ]
  },
  {
    id: 21,
    cover: '🎯',
    title: 'நோக்கம்',
    french: 'Le but : pour que, afin que, pour',
    description: 'pour + infinitif / pour que + subjonctif.',
    explanation: [
      'ஒரே எழுவாய் (sujet) → pour / afin de + infinitif: "Je travaille pour gagner de l’argent."',
      'வேறு எழுவாய் (sujet) → pour que / afin que + subjonctif: "Je parle lentement pour que tu comprennes." (நீ புரிந்துகொள்வதற்காக மெதுவாகப் பேசுகிறேன்)',
      'எதிர்மறை (négation) நோக்கம்: pour ne pas + infinitif ("pour ne pas oublier"), de peur que / de crainte que + subjonctif (... ஆகிவிடுமோ என்ற பயத்தில்).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'எழுவாய் (sujet) ஒன்றா, வேறா?',
        columns: [
          { title: 'அதே எழுவாய் (sujet) → pour + inf.', tone: 'blue', items: [{ fr: 'J’économise pour voyager.' }] },
          { title: 'வேறு எழுவாய் (sujet) → pour que + subj.', tone: 'pink', items: [{ fr: 'J’économise pour que mes enfants voyagent.' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je note tout pour ne pas oublier.', ta: 'மறக்காமல் இருக்க எல்லாவற்றையும் குறித்துக்கொள்கிறேன்.' },
      { fr: 'Parle fort pour que tout le monde entende.', ta: 'எல்லோருக்கும் கேட்கும்படி சத்தமாகப் பேசு.' },
      { fr: 'Je vous envoie le plan afin que vous trouviez l’adresse.', ta: 'முகவரியைக் கண்டுபிடிக்க வரைபடம் அனுப்புகிறேன்.' },
      { fr: 'Il est parti tôt de peur qu’il y ait des bouchons.', ta: 'போக்குவரத்து நெரிசல் இருக்குமோ என்று சீக்கிரம் கிளம்பினான்.' },
      { fr: 'J’économise pour acheter une voiture.', ta: 'கார் வாங்கப் பணம் சேமிக்கிறேன்.' }
    ],
    quiz: [
      { question: 'J’explique encore pour que tu ___ . (comprendre)', options: ['comprends', 'comprennes', 'comprendre'], answer: 1 },
      { question: 'Je cours ___ rester en forme.', options: ['pour', 'pour que', 'parce que'], answer: 0 },
      { question: 'Je me lève tôt pour ___ rater le train.', options: ['pas', 'ne pas', 'ne'], answer: 1 }
    ]
  }
];
