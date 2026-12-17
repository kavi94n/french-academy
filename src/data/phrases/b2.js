// Construire des phrases — B2 : 10 séries de 10 questions (subjonctif avancé, hypothèses irréelles,
// participes, discours rapporté au passé, mise en relief, relatifs composés, cause et conséquence,
// concession, futur antérieur, registre soutenu). Forme : voir data/phrase-catalog.js.
// BROUILLON (à relire par un enseignant de FLE tamoulophone).

export default [
  {
    id: 1,
    title: { fr: 'Le subjonctif avancé', ta: 'விருப்ப வினை வடிவம் — மேம்பட்ட நிலை' },
    questions: [
      {
        type: 'choice', focus: 'subjonctif',
        text: "Je partirai à moins qu'il ne ___.", options: ['pleuve', 'pleut', 'pleuvra'], answer: 'pleuve', full: "Je partirai à moins qu'il ne pleuve.",
        why: { pleut: '« pleut » indicatif; « à moins que »-க்குப் பின் subjonctif.', pleuvra: '« pleuvra » எதிர்காலம்.' },
        rule: '« à moins que » (…இல்லாவிட்டால்) + subjonctif. எழுத்து நடையில் வரும் « ne » (ne explétif) எதிர்மறை அல்ல.'
      },
      {
        type: 'order', focus: 'subjonctif',
        ta: 'யாரும் கவனிக்காமல் அவன் வெளியேறினான்.',
        words: ['il', 'est', 'sorti', 'sans', 'que', 'personne', 'le', 'remarque'],
        answers: ['Il est sorti sans que personne le remarque.'],
        rule: '« sans que » (…இல்லாமல், வேறு எழுவாய்) + subjonctif: sans que personne le remarque.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Je suis content que tu ___ ton examen hier.', options: ['aies réussi', 'as réussi', 'réussisses'], answer: 'aies réussi', full: 'Je suis content que tu aies réussi ton examen hier.',
        why: { 'as réussi': '« as réussi » indicatif; être content que-க்குப் பின் subjonctif.', 'réussisses': 'subjonctif présent; « hier » முடிந்த செயல் → subjonctif passé.' },
        rule: 'subjonctif passé = avoir / être (subjonctif) + participe: que tu aies réussi. முன்பே முடிந்த செயலுக்கு (temps).'
      },
      {
        type: 'build', focus: 'subjonctif',
        ta: 'நாம் தாமதமாகிவிடுவோமோ என்ற பயத்தில் அவன் வாடகைக் கார் எடுத்தான்.',
        given: ['de peur que', 'être', 'en retard'],
        words: ['il', 'a', 'pris', 'un', 'taxi', 'de', 'peur', 'que', 'nous', 'soyons', 'sommes', 'en', 'retard'],
        answers: ['Il a pris un taxi de peur que nous soyons en retard.'],
        rule: '« de peur que » (…என்ற பயத்தில்) + subjonctif: que nous soyons (être).'
      },
      {
        type: 'fix', focus: 'subjonctif',
        wrong: "Bien qu'il a beaucoup travaillé, il n'a pas réussi.",
        answers: ["Bien qu'il ait beaucoup travaillé, il n'a pas réussi."],
        rule: '« bien que » + subjonctif; முடிந்த செயல் → subjonctif passé: qu’il ait travaillé.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: '___ il fasse froid, les enfants jouent dehors.', options: ["Quoiqu'", "Puisqu'", "Parce qu'"], answer: "Quoiqu'", full: "Quoiqu'il fasse froid, les enfants jouent dehors.",
        why: { "Puisqu'": '« puisque » காரணம் + indicatif; இங்கே முரண், subjonctif.', "Parce qu'": '« parce que » காரணம் + indicatif.' },
        rule: '« quoique » = bien que (…இருந்தாலும், connecteur) + subjonctif: quoiqu’il fasse froid.'
      },
      {
        type: 'order', focus: 'subjonctif',
        ta: 'அவர் வந்து சேரும் வரை நாங்கள் காத்திருப்போம்.',
        words: ['nous', 'attendrons', "jusqu'à", 'ce', "qu'", 'il', 'arrive'],
        answers: ["Nous attendrons jusqu'à ce qu'il arrive."],
        rule: '« jusqu’à ce que » (…வரை) + subjonctif: jusqu’à ce qu’il arrive.'
      },
      {
        type: 'combine', focus: 'subjonctif',
        parts: ['Il est possible', 'Le train a du retard'],
        words: ['il', 'est', 'possible', 'que', 'le', 'train', 'ait', 'a', 'du', 'retard', 'soit'],
        answers: ['Il est possible que le train ait du retard.'],
        rule: 'சாத்தியம் (il est possible que) + subjonctif: que le train ait (avoir).'
      },
      {
        type: 'fix', focus: 'subjonctif',
        wrong: "Il est probable qu'il vienne demain.",
        answers: ["Il est probable qu'il viendra demain."],
        rule: '« il est probable que » (அதிக வாய்ப்பு) + indicatif. « il est possible que » மட்டுமே subjonctif எடுக்கும்.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Il faut que vous ___ ce formulaire avant lundi.', options: ['remplissiez', 'remplissez', 'remplirez'], answer: 'remplissiez', full: 'Il faut que vous remplissiez ce formulaire avant lundi.',
        why: { remplissez: '« remplissez » indicatif (நிகழ்காலம்).', remplirez: '« remplirez » எதிர்காலம்.' },
        rule: 'subjonctif-இல் vous → -iez (conjugaison): que vous remplissiez (remplir).'
      }
    ]
  },
  {
    id: 2,
    title: { fr: 'Hypothèses irréelles et regrets', ta: 'நடக்காத கற்பனைகளும் வருத்தங்களும்' },
    questions: [
      {
        type: 'choice', focus: 'hypothese',
        text: "Si j'avais su, je ___ plus tôt.", options: ['serais venu', 'viendrais', 'étais venu'], answer: 'serais venu', full: "Si j'avais su, je serais venu plus tôt.",
        why: { viendrais: 'conditionnel présent; கடந்தகாலக் கற்பனைக்கு conditionnel passé.', 'étais venu': 'plus-que-parfait si-க்குப் பின் மட்டும் வரும்.' },
        rule: 'நடக்காத கடந்த காலம் (hypothèse): si + plus-que-parfait, conditionnel passé: je serais venu.'
      },
      {
        type: 'order', focus: 'hypothese',
        ta: 'நீ என்னிடம் கேட்டிருந்தால், நான் உனக்கு உதவியிருப்பேன்.',
        words: ['si', 'tu', 'me', "l'", 'avais', 'demandé', 'je', "t'", 'aurais', 'aidé'],
        answers: ["Si tu me l'avais demandé, je t'aurais aidé.", "Je t'aurais aidé si tu me l'avais demandé."],
        rule: 'நடக்காத கடந்த காலம் (hypothèse): si + plus-que-parfait (avais demandé), பின்னர் conditionnel passé (aurais aidé).'
      },
      {
        type: 'choice', focus: 'hypothese',
        text: "S'il n'avait pas plu hier, nous ___ à la plage aujourd'hui.", options: ['serions', 'aurions été', 'sommes'], answer: 'serions', full: "S'il n'avait pas plu hier, nous serions à la plage aujourd'hui.",
        why: { 'aurions été': 'விளைவு இன்றைக்கு (aujourd’hui) → conditionnel présent.', sommes: 'indicatif; கற்பனை விளைவு அல்ல.' },
        rule: 'கலப்பு நிபந்தனை (hypothèse): கடந்தகாலக் காரணம் plus-que-parfait-இல், இன்றைய விளைவு conditionnel présent-இல்.'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'உன் இடத்தில் நான் இருந்திருந்தால், அந்தப் பதவியை ஏற்றிருப்பேன்.',
        given: ['à ta place', 'accepter', 'poste'],
        words: ['à', 'ta', 'place', "j'", 'aurais', 'accepté', 'accepterais', 'ce', 'poste', 'cette'],
        answers: ["À ta place, j'aurais accepté ce poste.", "J'aurais accepté ce poste à ta place."],
        rule: 'கடந்தகால அறிவுரை: « à ta place » + conditionnel passé (temps): j’aurais accepté.'
      },
      {
        type: 'fix', focus: 'hypothese',
        wrong: 'Si nous serions partis plus tôt, nous aurions eu le train.',
        answers: ['Si nous étions partis plus tôt, nous aurions eu le train.'],
        rule: 'si-க்குப் பின் conditionnel ஒருபோதும் வராது (hypothèse): si nous étions partis (plus-que-parfait).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "___ tu me supplierais, je ne changerais pas d'avis.", options: ['Quand bien même', 'Même si', 'Puisque'], answer: 'Quand bien même', full: "Quand bien même tu me supplierais, je ne changerais pas d'avis.",
        why: { 'Même si': '« même si »-க்குப் பின் conditionnel வராது (même si tu me suppliais).', Puisque: '« puisque » காரணம், முரண் அல்ல.' },
        rule: '« quand bien même » (…ஆனாலும் கூட, எழுத்து நடை, connecteur) + conditionnel.'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'நான் இன்னும் அதிகமாகப் படித்திருக்க வேண்டும்.',
        words: ["j'", 'aurais', 'dû', 'étudier', 'davantage'],
        answers: ["J'aurais dû étudier davantage."],
        rule: 'வருத்தம் (regret): conditionnel passé — j’aurais dû + infinitif (…செய்திருக்க வேண்டும்).'
      },
      {
        type: 'combine', focus: 'hypothese',
        parts: ["Il ne m'a pas prévenu", 'Je ne suis pas venu'],
        words: ["s'il", "m'", 'avait', 'prévenu', 'je', 'serais', 'venu', 'suis', 'aurait'],
        answers: ["S'il m'avait prévenu, je serais venu.", "Je serais venu s'il m'avait prévenu."],
        rule: 'நடக்காததைக் கற்பனை செய்தல் (hypothèse): si + plus-que-parfait (m’avait prévenu), conditionnel passé (serais venu).'
      },
      {
        type: 'fix', focus: 'hypothese',
        wrong: "Au cas où tu as besoin d'aide, appelle-moi.",
        answers: ["Au cas où tu aurais besoin d'aide, appelle-moi."],
        rule: '« au cas où » (…நடந்தால்) + conditionnel (hypothèse): au cas où tu aurais besoin.'
      },
      {
        type: 'choice', focus: 'hypothese',
        text: "Sans ton aide, je n'___ jamais réussi.", options: ['aurais', 'avais', 'aurai'], answer: 'aurais', full: "Sans ton aide, je n'aurais jamais réussi.",
        why: { avais: 'plus-que-parfait நிபந்தனைப் பகுதிக்கு; இது விளைவுப் பகுதி.', aurai: 'futur antérieur (எதிர்காலம்).' },
        rule: '« sans » + பெயர்ச்சொல் = மறைமுக நிபந்தனை (hypothèse): sans ton aide = si tu ne m’avais pas aidé → conditionnel passé.'
      }
    ]
  },
  {
    id: 3,
    title: { fr: 'Participes et gérondif', ta: 'வினையெச்சங்களும் gérondif-உம்' },
    questions: [
      {
        type: 'choice', focus: 'temps',
        text: '___ fini son travail, il est rentré chez lui.', options: ['Ayant', 'Avant', 'En'], answer: 'Ayant', full: 'Ayant fini son travail, il est rentré chez lui.',
        why: { Avant: '« avant »-க்குப் பின் « de » + infinitif தேவை.', En: '« en » + -ant (gérondif); « en fini » இல்லை.' },
        rule: 'கூட்டு வினையெச்சம் (participe passé composé) = ayant / étant + participe: முன்பே முடிந்த செயல் (…முடித்த பின், temps).'
      },
      {
        type: 'order', focus: 'accord',
        ta: 'தாமதமாகப் புறப்பட்டதால், அவள் ரயிலைத் தவறவிட்டாள்.',
        words: ['étant', 'partie', 'en', 'retard', 'elle', 'a', 'raté', 'le', 'train'],
        answers: ['Étant partie en retard, elle a raté le train.', 'Elle a raté le train, étant partie en retard.'],
        rule: 'être உடன் வரும் வினை → étant + participe, இசைவுடன் (accord): partie (பெண்பால்).'
      },
      {
        type: 'choice', focus: 'accord',
        text: 'Les étudiants ___ le français peuvent s’inscrire.', options: ['parlant', 'parlants', 'en parlant'], answer: 'parlant', full: 'Les étudiants parlant le français peuvent s’inscrire.',
        why: { parlants: 'participe présent மாறாது (invariable), -s இல்லை.', 'en parlant': 'gérondif ஒரு செயலின் முறையைக் காட்டும்; இங்கே பெயர்ச்சொல்லை விவரிக்கிறோம்.' },
        rule: 'participe présent (-ant) = qui + வினை, இசைவு இல்லை (accord): les étudiants parlant le français = qui parlent le français.'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'செய்தியைப் படித்துக்கொண்டே அவள் புன்னகைத்தாள்.',
        given: ['lire', 'message', 'sourire'],
        words: ['elle', 'a', 'souri', 'en', 'lisant', 'lire', 'le', 'message', 'par'],
        answers: ['Elle a souri en lisant le message.', 'En lisant le message, elle a souri.'],
        rule: 'ஒரே நேரச் செயல் → gérondif (temps): en lisant (lire → lisant).'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: "C'est une histoire très émouvant.",
        answers: ["C'est une histoire très émouvante."],
        rule: 'பெயரடையாக மாறிய -ant (adjectif verbal) இசையும் (accord): une histoire émouvante. participe présent மட்டுமே மாறாதது.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "___ de temps, je n'ai pas pu finir.", options: ['Faute', 'Grâce', 'Malgré'], answer: 'Faute', full: "Faute de temps, je n'ai pas pu finir.",
        why: { 'Grâce': '« grâce à » நேர்மறைக் காரணம்; « grâce de » இல்லை.', 'Malgré': '« malgré »-க்குப் பின் « de » வராது.' },
        rule: '« faute de » + பெயர்ச்சொல் (…இல்லாததால், connecteur de cause): faute de temps.'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'நடந்தே வேலைக்குச் செல்வதால், அவன் பணத்தைச் சேமிக்கிறான்.',
        words: ['en', 'allant', 'au', 'travail', 'à', 'pied', 'il', 'économise', 'de', "l'", 'argent'],
        answers: ["En allant au travail à pied, il économise de l'argent.", "Il économise de l'argent en allant au travail à pied."],
        rule: 'gérondif முறையையும் காரணத்தையும் காட்டும் (temps): en allant à pied.'
      },
      {
        type: 'combine', focus: 'subordonnee',
        parts: ['Il ne connaissait personne', 'Il est resté dans son coin'],
        words: ['ne', 'connaissant', 'personne', 'il', 'est', 'resté', 'dans', 'son', 'coin', 'connaît', 'en'],
        answers: ['Ne connaissant personne, il est resté dans son coin.'],
        rule: 'participe présent காரணத்தைக் காட்டும் (subordonnée): ne connaissant personne = comme il ne connaissait personne.'
      },
      {
        type: 'fix', focus: 'subordonnee',
        wrong: 'En sortant du métro, la pluie a commencé.',
        answers: ['Quand je suis sorti du métro, la pluie a commencé.', "En sortant du métro, j'ai vu qu'il commençait à pleuvoir."],
        rule: 'gérondif-இன் எழுவாய் முதன்மை வாக்கியத்தின் எழுவாயாகவே இருக்க வேண்டும் (subordonnée); மழை மெட்ரோவிலிருந்து வெளியே வரவில்லை!'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Les enfants, ___ fatigués, se sont endormis tout de suite.', options: ['étant', 'ayant', 'avant'], answer: 'étant', full: 'Les enfants, étant fatigués, se sont endormis tout de suite.',
        why: { ayant: '« ayant » + participe passé (ayant mangé); « fatigués » ஒரு நிலை → étant.', avant: '« avant » காலத்தைக் குறிக்கும்.' },
        rule: 'நிலை / காரணம்: étant (être-இன் participe présent, conjugaison) + பெயரடை: étant fatigués.'
      }
    ]
  },
  {
    id: 4,
    title: { fr: 'Rapporter des paroles au passé', ta: 'கடந்த காலத்தில் சொன்னதைத் திருப்பிச் சொல்லுதல்' },
    questions: [
      {
        type: 'choice', focus: 'discours',
        text: "Il a affirmé qu'il ___ la vérité.", options: ['disait', 'dise', 'dira'], answer: 'disait', full: "Il a affirmé qu'il disait la vérité.",
        why: { dise: '« affirmer que » + indicatif, subjonctif அல்ல.', dira: 'கடந்தகால அறிவிப்பில் futur → conditionnel (dirait).' },
        rule: 'கடந்தகால அயற்கூற்று (discours rapporté): நிகழ்காலம் → imparfait: « Je dis la vérité » → il disait la vérité.'
      },
      {
        type: 'choice', focus: 'temps',
        text: "Elle m'a dit qu'elle ___ déjà mangé.", options: ['avait', 'a', 'aura'], answer: 'avait', full: "Elle m'a dit qu'elle avait déjà mangé.",
        why: { a: '« a mangé » passé composé; கடந்தகால அறிவிப்பில் plus-que-parfait.', aura: '« aura » எதிர்காலம்.' },
        rule: '« J’ai déjà mangé » → கடந்தகால அயற்கூற்றில் plus-que-parfait (temps): elle avait mangé.'
      },
      {
        type: 'order', focus: 'discours',
        ta: 'மறுநாள் அழைப்பதாக அவர் உறுதியளித்தார்.',
        words: ['il', 'a', 'promis', "qu'", 'il', 'appellerait', 'le', 'lendemain'],
        answers: ["Il a promis qu'il appellerait le lendemain."],
        rule: 'கடந்தகால அயற்கூற்றில் (discours rapporté) futur → conditionnel (appellerait), demain → le lendemain (மறுநாள்).'
      },
      {
        type: 'build', focus: 'discours',
        ta: 'நான் ஏன் அழுகிறேன் என்று அவள் என்னிடம் கேட்டாள்.',
        given: ['demander', 'pourquoi', 'pleurer'],
        words: ['elle', "m'", 'a', 'demandé', 'pourquoi', 'je', 'pleurais', 'pleure', 'est-ce', 'que'],
        answers: ["Elle m'a demandé pourquoi je pleurais."],
        rule: 'அயற்கூற்றுக் கேள்வி (discours rapporté): est-ce que இல்லை; நிகழ்காலம் → imparfait: pourquoi je pleurais.'
      },
      {
        type: 'fix', focus: 'discours',
        wrong: "Il m'a demandé si je viendrai le lendemain.",
        answers: ["Il m'a demandé si je viendrais le lendemain."],
        rule: 'கடந்தகால அயற்கூற்றில் futur → conditionnel (discours rapporté): je viendrais.'
      },
      {
        type: 'choice', focus: 'discours',
        text: "Le ministre ___ que la situation allait s'améliorer.", options: ['a assuré', 'a demandé', 'a interdit'], answer: 'a assuré', full: "Le ministre a assuré que la situation allait s'améliorer.",
        why: { 'a demandé': '« demander que » + subjonctif; இங்கே indicatif (allait).', 'a interdit': '« interdire que » + subjonctif, பொருளும் பொருந்தாது.' },
        rule: 'அறிவிக்கும் வினைகள் (verbes introducteurs): assurer, affirmer, prétendre, reconnaître, expliquer + que + indicatif.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Il est malade ; ___, il ne viendra pas ce soir.', options: ['dès lors', 'pourtant', 'bien que'], answer: 'dès lors', full: 'Il est malade ; dès lors, il ne viendra pas ce soir.',
        why: { pourtant: '« pourtant » முரணுக்கு; இங்கே விளைவு.', 'bien que': '« bien que » + subjonctif, முரணுக்கு.' },
        rule: '« dès lors » (ஆகவே, எழுத்து நடை) விளைவைக் காட்டும் இணைப்புச்சொல் (conséquence).'
      },
      {
        type: 'combine', focus: 'discours',
        parts: ['Le directeur a annoncé', "« Nous allons fermer l'usine. »"],
        words: ['le', 'directeur', 'a', 'annoncé', "qu'", 'ils', 'allaient', 'allons', 'fermer', "l'", 'usine', 'nous'],
        answers: ["Le directeur a annoncé qu'ils allaient fermer l'usine."],
        rule: 'அயற்கூற்றில் (discours rapporté) nous → ils; aller நிகழ்காலம் → imparfait: ils allaient fermer.'
      },
      {
        type: 'fix', focus: 'discours',
        wrong: "Il m'a dit de ne pas que je m'inquiète.",
        answers: ["Il m'a dit de ne pas m'inquiéter."],
        rule: 'எதிர்மறைக் கட்டளை → dire de ne pas + infinitif (discours rapporté): de ne pas m’inquiéter.'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'அன்று மாலை மழை பெய்யும் என்று வானிலை அறிக்கை சொன்னது.',
        words: ['la', 'météo', 'annonçait', "qu'", 'il', 'pleuvrait', 'ce', 'soir-là'],
        answers: ["La météo annonçait qu'il pleuvrait ce soir-là."],
        rule: 'கடந்தகால அறிவிப்பில் ce soir → ce soir-là (அன்று மாலை); futur → conditionnel: il pleuvrait (concordance des temps).'
      }
    ]
  },
  {
    id: 5,
    title: { fr: 'Mettre en relief', ta: 'ஒரு கருத்தை வலியுறுத்துதல்' },
    questions: [
      {
        type: 'choice', focus: 'relatif',
        text: "C'est mon frère ___ m'a appris à nager.", options: ['qui', 'que', 'dont'], answer: 'qui', full: "C'est mon frère qui m'a appris à nager.",
        why: { que: 'que-க்குப் பின் வேறு எழுவாய் வேண்டும்; இங்கே « mon frère » எழுவாய்.', dont: '« de » எதுவும் இல்லை.' },
        rule: 'வலியுறுத்தல் (mise en relief): c’est … qui (எழுவாய்க்கு), c’est … que (மற்றவற்றுக்கு).'
      },
      {
        type: 'choice', focus: 'relatif',
        text: "C'est à Paris ___ nous nous sommes rencontrés.", options: ['que', 'où', 'qui'], answer: 'que', full: "C'est à Paris que nous nous sommes rencontrés.",
        why: { 'où': '« à Paris » ஏற்கனவே இடத்தைக் காட்டுகிறது; c’est + முன்னிடைச்சொல் → que.', qui: 'இது எழுவாய் அல்ல.' },
        rule: 'முன்னிடைச்சொல்லுடன் வரும் பகுதியை வலியுறுத்த (mise en relief): c’est + à / de / pour + … + que: c’est à Paris que…'
      },
      {
        type: 'order', focus: 'ordre',
        ta: 'எனக்கு மிகவும் பிடித்தது சமைப்பதுதான்.',
        words: ['ce', 'que', "j'", 'aime', 'le', 'plus', "c'est", 'cuisiner'],
        answers: ["Ce que j'aime le plus, c'est cuisiner."],
        rule: '« Ce que …, c’est … » அமைப்பு (ordre) ஒரு கருத்தை முன்னிலைப்படுத்தும்.'
      },
      {
        type: 'build', focus: 'relatif',
        ta: 'அவன் எதுவும் சொல்லாமல் போனதுதான் என்னைக் காயப்படுத்தியது.',
        given: ['ce qui', 'blesser', 'partir'],
        words: ['ce', 'qui', 'que', "m'", 'a', 'blessé', "c'est", "qu'", 'il', 'soit', 'est', 'parti', 'sans', 'rien', 'dire'],
        answers: ["Ce qui m'a blessé, c'est qu'il soit parti sans rien dire.", "Ce qui m'a blessé, c'est qu'il est parti sans rien dire."],
        rule: '« Ce qui … (எழுவாய்), c’est que … » (pronom relatif): ce qui m’a blessé. உணர்ச்சிக்குப் பின் subjonctif-உம் வரலாம் (soit parti).'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: "C'est moi qui a raison.",
        answers: ["C'est moi qui ai raison."],
        rule: '« c’est moi qui »-க்குப் பின் வினை « moi » (je) உடன் இசையும் (accord): qui ai raison. (c’est toi qui as, c’est nous qui avons.)'
      },
      {
        type: 'choice', focus: 'ordre',
        text: 'La ___ du nouveau pont a duré deux ans.', options: ['construction', 'construire', 'construit'], answer: 'construction', full: 'La construction du nouveau pont a duré deux ans.',
        why: { construire: '« construire » வினைச்சொல் (infinitif); « la »-க்குப் பின் பெயர்ச்சொல் வேண்டும்.', construit: '« construit » participe; பெயர்ச்சொல் அல்ல.' },
        rule: 'பெயர்ச்சொல்லாக்கம் (nominalisation): construire → la construction. எழுத்து நடையில் அதிகம் பயன்படும் அமைப்பு (ordre).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Il était ___ fatigué qu'il s'est endormi au travail.", options: ['si', 'tant', 'beaucoup'], answer: 'si', full: "Il était si fatigué qu'il s'est endormi au travail.",
        why: { tant: '« tant » வினையுடன் (il travaille tant que…); பெயரடைக்கு முன் si / tellement.', beaucoup: '« beaucoup » பெயரடைக்கு முன் வராது.' },
        rule: 'விளைவு (conséquence): si / tellement + பெயரடை + que: si fatigué qu’il s’est endormi.'
      },
      {
        type: 'combine', focus: 'ordre',
        parts: ['Le loyer a augmenté', 'Cela inquiète les locataires'],
        words: ['la', 'hausse', 'du', 'loyer', 'inquiète', 'les', 'locataires', 'augmente', 'le'],
        answers: ['La hausse du loyer inquiète les locataires.'],
        rule: 'பெயர்ச்சொல்லாக்கம் (nominalisation): le loyer a augmenté → la hausse du loyer; இரண்டு வாக்கியங்கள் ஒன்றாகின்றன.'
      },
      {
        type: 'order', focus: 'relatif',
        ta: 'நான் உன்னிடம் பேச வேண்டியது இதைப் பற்றித்தான்.',
        words: ["c'est", 'de', 'cela', 'que', 'je', 'dois', 'te', 'parler'],
        answers: ["C'est de cela que je dois te parler."],
        rule: 'முன்னிடைச்சொல்லுடன் வலியுறுத்தல்: parler DE cela → c’est de cela que… (pronom relatif « que »).'
      },
      {
        type: 'fix', focus: 'ordre',
        wrong: "C'est à toi que je pense à toi.",
        answers: ["C'est à toi que je pense."],
        rule: 'mise en relief-இல் முன்னிலைப்படுத்திய பகுதி (à toi) வாக்கியத்தில் மீண்டும் வராது (ordre).'
      }
    ]
  },
  {
    id: 6,
    title: { fr: 'Lequel, auquel, duquel', ta: 'கூட்டுத் தொடர்புப் பதிலிடுபெயர்கள்' },
    questions: [
      {
        type: 'choice', focus: 'relatif',
        text: 'Le projet ___ je travaille est passionnant.', options: ['sur lequel', 'dont', 'que'], answer: 'sur lequel', full: 'Le projet sur lequel je travaille est passionnant.',
        why: { dont: 'travailler SUR → sur lequel; « dont » « de »-க்கு மட்டும்.', que: 'travailler-க்கு நேரடிச் செயப்படுபொருள் இல்லை.' },
        rule: 'முன்னிடைச்சொல் (sur, avec, pour, dans) + lequel / laquelle / lesquels / lesquelles (pronom relatif): le projet sur lequel…'
      },
      {
        type: 'choice', focus: 'relatif',
        text: "La collègue ___ j'ai donné le dossier est absente.", options: ['à qui', 'dont', 'que'], answer: 'à qui', full: "La collègue à qui j'ai donné le dossier est absente.",
        why: { dont: 'donner À quelqu’un; « dont » « de »-க்கு.', que: '« le dossier » ஏற்கனவே நேரடிச் செயப்படுபொருள்.' },
        rule: 'donner À + மனிதர் → à qui (அல்லது à laquelle) (pronom relatif).'
      },
      {
        type: 'choice', focus: 'accord',
        text: "C'est une question ___ je n'ai pas pensé.", options: ['à laquelle', 'auquel', 'dont'], answer: 'à laquelle', full: "C'est une question à laquelle je n'ai pas pensé.",
        why: { auquel: 'question பெண்பால் → à laquelle (accord).', dont: 'penser À; « dont » அல்ல.' },
        rule: 'à + lequel → auquel, à + laquelle → à laquelle, à + lesquels → auxquels: பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப (accord).'
      },
      {
        type: 'order', focus: 'relatif',
        ta: 'நான் அருகில் வசிக்கும் பூங்கா மிக அழகானது.',
        words: ['le', 'parc', 'près', 'duquel', "j'", 'habite', 'est', 'très', 'beau'],
        answers: ["Le parc près duquel j'habite est très beau."],
        rule: 'près de (அருகில்), à côté de, au bord de + lequel → duquel (de + lequel) (pronom relatif).'
      },
      {
        type: 'build', focus: 'relatif',
        ta: 'நான் ஆர்வம் காட்டுவது வரலாற்றில்தான்.',
        given: ['ce à quoi', "s'intéresser", 'histoire'],
        words: ['ce', 'à', 'quoi', 'que', 'je', "m'", 'intéresse', "c'est", "l'", 'histoire', 'dont'],
        answers: ["Ce à quoi je m'intéresse, c'est l'histoire."],
        rule: 's’intéresser À quelque chose (ஒன்றில் ஆர்வம் காட்டுதல்) → « ce à quoi » (pronom relatif): ce à quoi je m’intéresse.'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Les amis avec lesquelles je voyage sont drôles.',
        answers: ['Les amis avec lesquels je voyage sont drôles.', 'Les amis avec qui je voyage sont drôles.'],
        rule: 'amis ஆண்பால் பன்மை → lesquels (accord). மனிதர்களுக்கு « avec qui » என்றும் சொல்லலாம்.'
      },
      {
        type: 'connector', focus: 'relatif',
        text: 'Il a démissionné, ___ tout le monde a été surpris.', options: ['ce dont', 'ce que', 'ce qui'], answer: 'ce dont', full: 'Il a démissionné, ce dont tout le monde a été surpris.',
        why: { 'ce que': 'être surpris DE → « ce dont », « ce que » அல்ல.', 'ce qui': 'எழுவாய் « tout le monde » ஏற்கனவே உள்ளது.' },
        rule: 'முழு வாக்கியத்தைக் குறிக்கும் ce + pronom relatif: être surpris DE → ce dont.'
      },
      {
        type: 'combine', focus: 'relatif',
        parts: ["J'ai écrit une lettre", "Je n'ai jamais reçu de réponse à cette lettre"],
        words: ["j'", 'ai', 'écrit', 'une', 'lettre', 'à', 'laquelle', 'je', "n'", 'ai', 'jamais', 'reçu', 'de', 'réponse', 'lequel', 'dont'],
        answers: ["J'ai écrit une lettre à laquelle je n'ai jamais reçu de réponse."],
        rule: 'réponse À cette lettre → à laquelle (lettre பெண்பால், pronom relatif).'
      },
      {
        type: 'order', focus: 'connecteur',
        ta: 'நான் என் வேலையை விட்டதற்கான காரணம் இதுதான்.',
        words: ["c'est", 'la', 'raison', 'pour', 'laquelle', "j'", 'ai', 'quitté', 'mon', 'travail'],
        answers: ["C'est la raison pour laquelle j'ai quitté mon travail."],
        rule: '« la raison pour laquelle » (…க்கான காரணம்) காரணத்தைச் சொல்லும் பொதுவான வடிவம் (connecteur de cause).'
      },
      {
        type: 'fix', focus: 'relatif',
        wrong: "Voici le stylo avec quoi j'ai signé.",
        answers: ["Voici le stylo avec lequel j'ai signé."],
        rule: 'முன்னால் பெயர்ச்சொல் (le stylo) இருந்தால் « quoi » அல்ல, « lequel » (pronom relatif): avec lequel.'
      }
    ]
  },
  {
    id: 7,
    title: { fr: 'Cause et conséquence', ta: 'காரணமும் விளைவும்' },
    questions: [
      {
        type: 'choice', focus: 'connecteur',
        text: '___ la grève, les trains ne circulent pas.', options: ['En raison de', 'Grâce à', 'Puisque'], answer: 'En raison de', full: 'En raison de la grève, les trains ne circulent pas.',
        why: { 'Grâce à': '« grâce à » நேர்மறைக் காரணம்; வேலைநிறுத்தம் ஒரு சிரமம்.', Puisque: '« puisque »-க்குப் பின் வாக்கியம் (எழுவாய் + வினை).' },
        rule: '« en raison de » + பெயர்ச்சொல் (…காரணமாக, அலுவல் நடை, connecteur de cause).'
      },
      {
        type: 'choice', focus: 'connecteur',
        text: 'Il a beaucoup neigé, ___ les routes sont bloquées.', options: ['si bien que', 'bien que', 'pour que'], answer: 'si bien que', full: 'Il a beaucoup neigé, si bien que les routes sont bloquées.',
        why: { 'bien que': '« bien que » முரண் + subjonctif.', 'pour que': '« pour que » நோக்கம் + subjonctif.' },
        rule: '« si bien que » (அதனால், இதன் விளைவாக) + indicatif (connecteur de conséquence).'
      },
      {
        type: 'order', focus: 'adverbe',
        ta: 'அவர் மிக மெதுவாகப் பேசியதால் எல்லோருக்கும் புரிந்தது.',
        words: ['il', 'a', 'parlé', 'si', 'lentement', 'que', 'tout', 'le', 'monde', 'a', 'compris'],
        answers: ['Il a parlé si lentement que tout le monde a compris.'],
        rule: 'si + வினையடை (adverbe) + que = விளைவு: si lentement que tout le monde a compris.'
      },
      {
        type: 'build', focus: 'connecteur',
        ta: 'நமக்கு நேரம் இருப்பதால், நடந்தே போகலாம்.',
        given: ['étant donné que', 'temps', 'à pied'],
        words: ['étant', 'donné', 'que', 'nous', 'avons', 'ayons', 'le', 'temps', 'nous', 'pouvons', 'y', 'aller', 'à', 'pied'],
        answers: ['Étant donné que nous avons le temps, nous pouvons y aller à pied.'],
        rule: '« étant donné que » (…என்பதால், தெரிந்த காரணம்) + indicatif (connecteur de cause).'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: 'Vu que il fait beau, on mange dehors.',
        answers: ["Vu qu'il fait beau, on mange dehors."],
        rule: 'que + il → qu’il (élision). « vu que » (…என்பதால்) + indicatif (connecteur).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Il a tellement travaillé ___ sa santé en a souffert.', options: ['que', 'pour', 'donc'], answer: 'que', full: 'Il a tellement travaillé que sa santé en a souffert.',
        why: { pour: '« pour » நோக்கத்துக்கு, விளைவுக்கு அல்ல.', donc: '« tellement … que » அமைப்பில் « donc » வராது.' },
        rule: 'விளைவு (conséquence): வினை + tellement / tant + que: il a tellement travaillé que…'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'பணம் இல்லாததால், அவர்கள் விடுமுறைக்குச் செல்லவில்லை.',
        words: ['faute', "d'", 'argent', 'ils', 'ne', 'sont', 'pas', 'partis', 'en', 'vacances'],
        answers: ["Faute d'argent, ils ne sont pas partis en vacances.", "Ils ne sont pas partis en vacances faute d'argent."],
        rule: 'faute de + பெயர்ச்சொல் = காரணம்; passé composé எதிர்மறை (négation): ne sont pas partis.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ["Il s'est entraîné tous les jours", 'Il a gagné la course'],
        words: ['à', 'force', 'de', "s'", 'entraîner', 'il', 'a', 'gagné', 'la', 'course', 'grâce'],
        answers: ["À force de s'entraîner, il a gagné la course.", "Il a gagné la course à force de s'entraîner."],
        rule: '« à force de » + infinitif (தொடர்ந்து செய்ததன் பலனாக, connecteur de cause): à force de s’entraîner.'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: 'Comme il pleuvait, alors nous sommes restés.',
        answers: ['Comme il pleuvait, nous sommes restés.'],
        rule: '« comme » ஏற்கனவே காரணத்தைக் காட்டுவதால் (connecteur) « alors » தேவையில்லை.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Il est parti tôt ___ éviter les embouteillages.', options: ['de façon à', 'si bien que', 'à cause de'], answer: 'de façon à', full: 'Il est parti tôt de façon à éviter les embouteillages.',
        why: { 'si bien que': '« si bien que » விளைவு; infinitif-க்கு முன் வராது.', 'à cause de': '« à cause de » காரணம் + பெயர்ச்சொல்.' },
        rule: 'நோக்கம்: « de façon à » / « de manière à » + infinitif (preposition): de façon à éviter.'
      }
    ]
  },
  {
    id: 8,
    title: { fr: 'Opposition et concession', ta: 'முரணும் ஒப்புதலும்' },
    questions: [
      {
        type: 'choice', focus: 'connecteur',
        text: "J'ai ___ lui expliquer, il ne comprend pas.", options: ['beau', 'bien', 'mal'], answer: 'beau', full: "J'ai beau lui expliquer, il ne comprend pas.",
        why: { bien: '« avoir bien » இந்தப் பொருளைத் தராது.', mal: '« avoir mal » = வலித்தல்.' },
        rule: '« avoir beau » + infinitif (…எவ்வளவு செய்தாலும் பயனில்லை, connecteur de concession).'
      },
      {
        type: 'choice', focus: 'preposition',
        text: '___ difficultés, elle a terminé ses études.', options: ['En dépit des', 'Bien que', 'Quoique'], answer: 'En dépit des', full: 'En dépit des difficultés, elle a terminé ses études.',
        why: { 'Bien que': '« bien que » + subjonctif வாக்கியம்; பெயர்ச்சொல்லுக்கு முன் வராது.', Quoique: '« quoique » + subjonctif வாக்கியம்.' },
        rule: '« en dépit de » = malgré + பெயர்ச்சொல் (எழுத்து நடை, preposition): en dépit des (de + les) difficultés.'
      },
      {
        type: 'order', focus: 'connecteur',
        ta: 'அவர் பணக்காரர், ஆனால் அவருடைய சகோதரர் ஏழை.',
        words: ['il', 'est', 'riche', 'tandis', 'que', 'son', 'frère', 'est', 'pauvre'],
        answers: ['Il est riche tandis que son frère est pauvre.'],
        rule: '« tandis que » (…ஆக இருக்க, மறுபக்கம்) இரண்டு நிலைகளை எதிரெதிராக ஒப்பிடும் (opposition).'
      },
      {
        type: 'build', focus: 'negation',
        ta: 'அவன் எவ்வளவு முயன்றாலும், பெட்டியைத் திறக்க முடியவில்லை.',
        given: ['avoir beau', 'essayer', 'ouvrir'],
        words: ['il', 'a', 'beau', 'essayer', 'essaie', 'il', 'ne', 'peut', 'pas', 'ouvrir', 'la', 'boîte'],
        answers: ['Il a beau essayer, il ne peut pas ouvrir la boîte.'],
        rule: 'avoir beau + infinitif (essayer); இரண்டாம் பகுதி எதிர்மறை (négation): il ne peut pas ouvrir.'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: "Malgré qu'elle soit malade, elle travaille.",
        answers: ["Bien qu'elle soit malade, elle travaille.", 'Malgré sa maladie, elle travaille.'],
        rule: '« malgré » + பெயர்ச்சொல் (malgré sa maladie); வாக்கியத்துடன் « bien que » + subjonctif (connecteur).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Il est intelligent ; ___, il manque de méthode.', options: ['cela dit', "c'est pourquoi", 'ainsi'], answer: 'cela dit', full: 'Il est intelligent ; cela dit, il manque de méthode.',
        why: { "c'est pourquoi": '« c’est pourquoi » விளைவு; இங்கே முரண்.', ainsi: '« ainsi » விளைவு / முறை.' },
        rule: '« cela dit » (அப்படிச் சொன்னாலும்) ஒரு நேர்மறைக் கருத்துக்குப் பின் ஒரு கட்டுப்பாட்டைச் சேர்க்கும் (concession).'
      },
      {
        type: 'order', focus: 'connecteur',
        ta: 'நான் உடன்படாவிட்டாலும், உன் கருத்தை மதிக்கிறேன்.',
        words: ['même', 'si', 'je', 'ne', 'suis', 'pas', "d'accord", 'je', 'respecte', 'ton', 'avis'],
        answers: ["Même si je ne suis pas d'accord, je respecte ton avis.", "Je respecte ton avis même si je ne suis pas d'accord."],
        rule: '« même si » (…ஆனாலும்) + indicatif (connecteur de concession).'
      },
      {
        type: 'combine', focus: 'subjonctif',
        parts: ['Il a beaucoup plu', 'Le match a eu lieu'],
        words: ['bien', "qu'", 'il', 'ait', 'a', 'beaucoup', 'plu', 'pleut', 'le', 'match', 'eu', 'lieu'],
        answers: ["Bien qu'il ait beaucoup plu, le match a eu lieu.", "Le match a eu lieu bien qu'il ait beaucoup plu."],
        rule: '« bien que » + subjonctif passé (முடிந்த செயல்): bien qu’il ait plu (pleuvoir → plu).'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: 'Quoique il soit tard, je reste.',
        answers: ["Quoiqu'il soit tard, je reste."],
        rule: 'quoique + il → quoiqu’il (உயிரெழுத்துக்கு முன் சுருக்கம், élision). « quoique » + subjonctif (connecteur).'
      },
      {
        type: 'choice', focus: 'adverbe',
        text: "Il n'a pas révisé ; il a ___ réussi.", options: ['quand même', 'alors', 'donc'], answer: 'quand même', full: "Il n'a pas révisé ; il a quand même réussi.",
        why: { alors: '« alors » விளைவு; இங்கே எதிர்பாராத முடிவு.', donc: '« donc » விளைவு.' },
        rule: '« quand même » (அப்படியிருந்தும், adverbe) துணைவினைக்குப் பின்: il a quand même réussi.'
      }
    ]
  },
  {
    id: 9,
    title: { fr: 'Le futur antérieur et le temps', ta: 'முன் எதிர்காலமும் கால வெளிப்பாடுகளும்' },
    questions: [
      {
        type: 'choice', focus: 'temps',
        text: 'Quand tu ___ tes devoirs, tu pourras jouer.', options: ['auras fini', 'finiras', 'as fini'], answer: 'auras fini', full: 'Quand tu auras fini tes devoirs, tu pourras jouer.',
        why: { finiras: 'விளையாட்டுக்கு முன்பே முடிய வேண்டிய செயல் → futur antérieur.', 'as fini': 'passé composé; எதிர்காலச் சூழலில் futur antérieur தேவை.' },
        rule: 'முன் எதிர்காலம் (futur antérieur) = avoir / être (futur) + participe: எதிர்காலத்தில் இன்னொரு செயலுக்கு முன் முடியும் செயல்.'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'நீ வந்து சேரும்போது, நான் ஏற்கனவே புறப்பட்டிருப்பேன்.',
        words: ['quand', 'tu', 'arriveras', 'je', 'serai', 'déjà', 'parti'],
        answers: ['Quand tu arriveras, je serai déjà parti.', 'Je serai déjà parti quand tu arriveras.'],
        rule: 'futur antérieur (temps): je serai parti (partir → être). « déjà » துணைவினைக்குப் பின்.'
      },
      {
        type: 'choice', focus: 'subjonctif',
        text: "Reste ici jusqu'à ce que je ___.", options: ['revienne', 'reviens', 'reviendrai'], answer: 'revienne', full: "Reste ici jusqu'à ce que je revienne.",
        why: { reviens: '« reviens » indicatif; jusqu’à ce que-க்குப் பின் subjonctif வேண்டும்.', 'reviendrai': '« reviendrai » எதிர்காலம்.' },
        rule: '« jusqu’à ce que » (…வரை) + subjonctif: que je revienne (revenir).'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'சாப்பிட்டு முடித்தவுடன் நாங்கள் புறப்படுவோம்.',
        given: ['dès que', 'avoir fini', 'partir'],
        words: ['dès', 'que', 'nous', 'aurons', 'avons', 'fini', 'de', 'manger', 'nous', 'partirons'],
        answers: ['Dès que nous aurons fini de manger, nous partirons.', 'Nous partirons dès que nous aurons fini de manger.'],
        rule: '« dès que » + futur antérieur (முதலில் முடியும் செயல், temps) + futur simple (பின்னர் நடப்பது).'
      },
      {
        type: 'fix', focus: 'subjonctif',
        wrong: "Après qu'il soit parti, nous avons rangé.",
        answers: ["Après qu'il est parti, nous avons rangé."],
        rule: '« après que » + indicatif (subjonctif அல்ல — பொதுவான தவறு). « avant que » மட்டும் subjonctif எடுக்கும்.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: '___ tu auras signé le contrat, tu commenceras le travail.', options: ['Une fois que', 'Avant que', 'Pendant'], answer: 'Une fois que', full: 'Une fois que tu auras signé le contrat, tu commenceras le travail.',
        why: { 'Avant que': '« avant que » + subjonctif; இங்கே futur antérieur உள்ளது.', Pendant: '« pendant » + பெயர்ச்சொல்.' },
        rule: '« une fois que » (…முடிந்தவுடன், connecteur de temps) + futur antérieur.'
      },
      {
        type: 'order', focus: 'relatif',
        ta: 'அவர் பேசிக்கொண்டிருந்த அந்தக் கணத்தில் தொலைபேசி ஒலித்தது.',
        words: ['au', 'moment', 'où', 'il', 'parlait', 'le', 'téléphone', 'a', 'sonné'],
        answers: ['Au moment où il parlait, le téléphone a sonné.', 'Le téléphone a sonné au moment où il parlait.'],
        rule: '« au moment où » (…அந்தக் கணத்தில்): காலத்தைக் குறிக்கும் « où » (pronom relatif).'
      },
      {
        type: 'combine', focus: 'temps',
        parts: ['Il a fini ses études', 'Il est parti au Canada'],
        words: ['après', 'avoir', 'fini', 'ses', 'études', 'il', 'est', 'parti', 'au', 'Canada', 'être', 'finir'],
        answers: ['Après avoir fini ses études, il est parti au Canada.', 'Il est parti au Canada après avoir fini ses études.'],
        rule: '« après » + infinitif passé (avoir fini), ஒரே எழுவாய் (temps).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: "Dès qu'il aura rentré, nous mangerons.",
        answers: ["Dès qu'il sera rentré, nous mangerons."],
        rule: 'rentrer être உடன் வரும் (conjugaison) → futur antérieur: il sera rentré.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Ça fait trois ans ___ je travaille ici.', options: ['que', 'depuis', 'pendant'], answer: 'que', full: 'Ça fait trois ans que je travaille ici.',
        why: { depuis: '« ça fait … que » அமைப்பில் « depuis » வராது.', pendant: '« pendant » முடிந்துவிட்ட கால அளவுக்கு.' },
        rule: '« ça fait / il y a + கால அளவு + que » = depuis (…ஆக, இன்னும் தொடர்கிறது).'
      }
    ]
  },
  {
    id: 10,
    title: { fr: 'Le registre soutenu', ta: 'அலுவல் / முறையான நடை' },
    questions: [
      {
        type: 'choice', focus: 'conjugaison',
        text: "Je vous prie d'___, Madame, l'expression de mes salutations distinguées.", options: ['agréer', 'agréez', 'agréé'], answer: 'agréer', full: "Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.",
        why: { 'agréez': 'prier de + infinitif; « agréez » கட்டளை வடிவம்.', 'agréé': '« agréé » கடந்தகால வினையெச்சம் (participe passé).' },
        rule: 'முறையான கடித முடிவு: « Je vous prie d’agréer… » — prier de + infinitif (conjugaison).'
      },
      {
        type: 'order', focus: 'preposition',
        ta: 'உங்கள் விரைவான பதிலுக்கு முன்கூட்டியே நன்றி.',
        words: ['je', 'vous', 'remercie', 'par', 'avance', 'de', 'votre', 'réponse', 'rapide'],
        answers: ['Je vous remercie par avance de votre réponse rapide.'],
        rule: 'remercier DE + பெயர்ச்சொல் (preposition); « par avance » = முன்கூட்டியே.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Je me permets de vous écrire ___ à votre annonce.', options: ['suite', 'après', 'depuis'], answer: 'suite', full: 'Je me permets de vous écrire suite à votre annonce.',
        why: { 'après': '« après à » இல்லை.', depuis: '« depuis à » இல்லை; depuis காலத்துக்கு.' },
        rule: 'அலுவல் கடிதம்: « suite à » / « en réponse à » + பெயர்ச்சொல் (…ஐத் தொடர்ந்து, preposition).'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'உங்கள் நிறுவனத்தில் சேர நான் மிகவும் விரும்புகிறேன்.',
        given: ['souhaiter', 'vivement', 'rejoindre'],
        words: ['je', 'souhaite', 'souhaiterais', 'vivement', 'rejoindre', 'votre', 'entreprise', 'à', 'de'],
        answers: ['Je souhaite vivement rejoindre votre entreprise.', 'Je souhaiterais vivement rejoindre votre entreprise.'],
        rule: 'souhaiter + infinitif (de இல்லை); conditionnel (souhaiterais) இன்னும் மரியாதையானது (conjugaison).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Je vous serez reconnaissant de me répondre.',
        answers: ['Je vous serais reconnaissant de me répondre.'],
        rule: 'je → conditionnel « serais» (மரியாதையான கோரிக்கை, conjugaison). « serez » vous-க்கான எதிர்காலம்.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Je souhaiterais suivre cette formation ; ___, je dispose d'une solide expérience.", options: ['en effet', 'en revanche', 'pourtant'], answer: 'en effet', full: "Je souhaiterais suivre cette formation ; en effet, je dispose d'une solide expérience.",
        why: { 'en revanche': '« en revanche » முரண்; இங்கே நியாயப்படுத்துகிறோம்.', pourtant: '« pourtant » முரண்.' },
        rule: '« en effet » முன்னால் சொன்னதை நியாயப்படுத்தும் / விளக்கும் (justification, connecteur).'
      },
      {
        type: 'order', focus: 'pronom',
        ta: 'ஒரு நேர்காணலுக்கு நான் உங்களுக்காகத் தயாராக இருக்கிறேன்.',
        words: ['je', 'me', 'tiens', 'à', 'votre', 'disposition', 'pour', 'un', 'entretien'],
        answers: ['Je me tiens à votre disposition pour un entretien.'],
        rule: '« se tenir à la disposition de » (தயாராக இருத்தல்) — pronom « me » வினைக்கு முன்: je me tiens.'
      },
      {
        type: 'combine', focus: 'ordre',
        parts: ["J'ai cinq ans d'expérience", 'Je maîtrise la conduite de chariots'],
        words: ['fort', 'de', 'cinq', 'ans', "d'", 'expérience', 'je', 'maîtrise', 'la', 'conduite', 'de', 'chariots', 'avec'],
        answers: ["Fort de cinq ans d'expérience, je maîtrise la conduite de chariots."],
        rule: '« fort de » + பெயர்ச்சொல் (…கொண்டிருப்பதால், அலுவல் நடை) உங்கள் பலத்தை வாக்கியத் தொடக்கத்தில் (ordre) முன்வைக்கும்.'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: 'Je vous contacte afin que de connaître vos horaires.',
        answers: ['Je vous contacte afin de connaître vos horaires.'],
        rule: 'ஒரே எழுவாய் → « afin de » + infinitif; « afin que » + subjonctif வேறு எழுவாய்க்கு மட்டும் (connecteur).'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Veuillez ___ mes sincères excuses pour ce retard.', options: ['accepter', 'acceptez', 'accepté'], answer: 'accepter', full: 'Veuillez accepter mes sincères excuses pour ce retard.',
        why: { acceptez: '« veuillez » ஏற்கனவே கட்டளை; அதன் பின் infinitif.', 'accepté': '« accepté » கடந்தகால வினையெச்சம் (participe passé).' },
        rule: '« Veuillez » (vouloir-இன் மரியாதைக் கட்டளை வடிவம்) + infinitif (conjugaison): veuillez accepter.'
      }
    ]
  },
  {
    id: 11,
    final: true,
    title: { fr: 'Test final B2 : écrire ses phrases', ta: 'B2 இறுதித் தேர்வு: உங்கள் சொந்த வாக்கியங்கள்' },
    questions: [
      {
        type: 'free', focus: 'hypothese',
        ta: 'கடந்த காலம் வேறாக இருந்திருந்தால் என்ன நடந்திருக்கும்? (si + plus-que-parfait, conditionnel passé)',
        task: 'Imaginez un passé différent : écrivez une phrase avec si + plus-que-parfait et le conditionnel passé.',
        answers: ["Si j'étais arrivé en France plus tôt, j'aurais appris le français plus vite.", "Si j'avais continué mes études, je serais devenu ingénieur.", "Si nous étions restés au Sri Lanka, nos enfants n'auraient pas appris le français."],
        rule: 'நடக்காத கடந்த காலம் (hypothèse): si + plus-que-parfait (j’étais arrivé), conditionnel passé (j’aurais appris).',
        example: "Si j'avais su conduire, j'aurais trouvé du travail plus facilement."
      },
      {
        type: 'reformulate', focus: 'ordre',
        ta: 'வினையைப் பெயர்ச்சொல்லாக்கி, « … inquiète les familles » என்று முடியும் வாக்கியம் எழுதுங்கள்.',
        task: 'Transformez la phrase en groupe nominal (nominalisation) et terminez par « inquiète les familles ».',
        base: 'Les prix augmentent.',
        answers: ["L'augmentation des prix inquiète les familles.", 'La hausse des prix inquiète les familles.'],
        rule: 'பெயர்ச்சொல்லாக்கம் (nominalisation): augmenter → l’augmentation, monter → la hausse; les prix → des prix (de + les).'
      },
      {
        type: 'fix', focus: 'subjonctif',
        task: 'Corrigez la phrase.',
        wrong: "Bien qu'il a raison, personne ne l'écoute.",
        answers: ["Bien qu'il ait raison, personne ne l'écoute."],
        rule: '« bien que » (…இருந்தாலும்) + subjonctif: avoir → qu’il ait.'
      },
      {
        type: 'transform', focus: 'relatif',
        ta: '« pour laquelle » கொண்டு இரண்டு வாக்கியங்களையும் ஒன்றாக்குங்கள்.',
        task: 'Reliez les deux phrases avec « pour laquelle ».',
        parts: ["Voici l'entreprise.", 'Je travaille pour cette entreprise depuis cinq ans.'],
        answers: ["Voici l'entreprise pour laquelle je travaille depuis cinq ans."],
        rule: 'travailler POUR + entreprise (பெண்பால்) → pour laquelle (pronom relatif).'
      },
      {
        type: 'reformulate', focus: 'discours',
        ta: '« Il a dit » என்று தொடங்கிக் கடந்தகால அயற்கூற்றாக மாற்றுங்கள்.',
        task: 'Rapportez la phrase au passé, en commençant par « Il a dit ».',
        base: 'Je viendrai demain.',
        answers: ["Il a dit qu'il viendrait le lendemain."],
        rule: 'கடந்தகால அயற்கூற்று (discours rapporté): je → il, futur → conditionnel (viendrait), demain → le lendemain.'
      },
      {
        type: 'develop', focus: 'connecteur',
        ta: '« avoir beau » கொண்டு வாக்கியத்தை விரிவாக்குங்கள்.',
        task: 'Développez la phrase avec « avoir beau ».',
        base: "Je n'arrive pas à dormir.",
        answers: ["J'ai beau me coucher tôt, je n'arrive pas à dormir.", "J'ai beau compter les moutons, je n'arrive pas à dormir.", "J'ai beau essayer, je n'arrive pas à dormir."],
        rule: '« avoir beau » + infinitif (…எவ்வளவு செய்தாலும்), பின்னர் விளைவு: j’ai beau essayer, je n’arrive pas à dormir (concession).'
      },
      {
        type: 'free', focus: 'connecteur',
        ta: 'நகர வாழ்க்கை பற்றி நுணுக்கமான கருத்து: ஒரு நன்மை, ஒரு தீமை (certes … mais, en revanche).',
        task: 'Donnez un avis nuancé sur la vie en ville : un avantage et un inconvénient (certes… mais, en revanche).',
        answers: ['Certes, la vie en ville est pratique, mais elle est souvent stressante.', 'La ville offre beaucoup de services ; en revanche, les loyers sont très chers.', 'Bien que la ville soit animée, je préfère le calme de la campagne.'],
        rule: 'நுணுக்கமான வாதம் (connecteurs): certes … mais (ஒப்புக்கொண்டு மறுத்தல்), en revanche (மறுபுறம்), bien que + subjonctif.'
      },
      {
        type: 'fix', focus: 'subordonnee',
        task: 'Corrigez la phrase.',
        wrong: "En attendant le bus, une voiture m'a éclaboussé.",
        answers: ["Pendant que j'attendais le bus, une voiture m'a éclaboussé.", "En attendant le bus, j'ai été éclaboussé par une voiture."],
        rule: 'gérondif-இன் எழுவாய் முதன்மை வாக்கியத்தின் எழுவாயாக இருக்க வேண்டும் (subordonnée): பேருந்துக்குக் காத்திருந்தது கார் அல்ல, நான்.'
      },
      {
        type: 'transform', focus: 'connecteur',
        ta: '« étant donné que » அல்லது « vu que » கொண்டு ஒன்றாக்குங்கள்.',
        task: 'Reliez les deux phrases avec « étant donné que » ou « vu que ».',
        parts: ['Le magasin est fermé.', 'Nous irons demain.'],
        answers: ['Étant donné que le magasin est fermé, nous irons demain.', 'Vu que le magasin est fermé, nous irons demain.', 'Nous irons demain étant donné que le magasin est fermé.'],
        rule: 'தெரிந்த காரணம் (cause): étant donné que / vu que + indicatif, பொதுவாக வாக்கியத் தொடக்கத்தில்.'
      },
      {
        type: 'free', focus: 'temps',
        ta: 'எதிர்காலத் திட்டம் ஒன்றை « quand » அல்லது « dès que » + futur antérieur கொண்டு எழுதுங்கள்.',
        task: 'Écrivez un projet avec « quand » ou « dès que » + futur antérieur.',
        answers: ["Quand j'aurai obtenu le DELF B2, je chercherai un nouveau travail.", "Dès que j'aurai économisé assez d'argent, j'achèterai une maison.", 'Quand nous aurons fini les travaux, nous inviterons nos amis.'],
        rule: 'futur antérieur (முதலில் முடியும் செயல்: j’aurai obtenu) + futur simple (பின்னர்: je chercherai) (temps).'
      },
      {
        type: 'reformulate', focus: 'relatif',
        ta: '« mon père » என்பதை « c’est … qui » கொண்டு முன்னிலைப்படுத்துங்கள்.',
        task: "Mettez « mon père » en relief avec « c'est … qui ».",
        base: "Mon père m'a appris le tamoul.",
        answers: ["C'est mon père qui m'a appris le tamoul."],
        rule: 'எழுவாயை வலியுறுத்த (mise en relief): c’est + எழுவாய் + qui + வினை.'
      },
      {
        type: 'develop', focus: 'subjonctif',
        ta: '« Je suis heureux que » + subjonctif passé கொண்டு விரிவாக்குங்கள்.',
        task: 'Développez avec « Je suis heureux que » (ou « heureuse que ») + subjonctif passé.',
        base: 'Tu es venu.',
        answers: ['Je suis heureux que tu sois venu.', 'Je suis heureuse que tu sois venu.', 'Je suis heureux que tu sois venue.'],
        rule: 'உணர்ச்சி + que + subjonctif passé (முடிந்த செயல்): que tu sois venu (venir → être).'
      },
      {
        type: 'fix', focus: 'relatif',
        task: 'Corrigez la phrase.',
        wrong: "Le sujet dont je m'intéresse est l'écologie.",
        answers: ["Le sujet auquel je m'intéresse est l'écologie."],
        rule: 's’intéresser À → auquel (à + lequel), « dont » அல்ல (pronom relatif).'
      },
      {
        type: 'transform', focus: 'temps',
        ta: '« ayant » கொண்டு முதல் வாக்கியத்தைச் சுருக்கி ஒன்றாக்குங்கள்.',
        task: 'Reliez les deux phrases avec un participe passé composé (ayant + participe).',
        parts: ['Il a perdu son passeport.', 'Il est allé au consulat.'],
        answers: ['Ayant perdu son passeport, il est allé au consulat.'],
        rule: 'participe passé composé (ayant perdu) = முன்பே நடந்த காரணம், ஒரே எழுவாய் (temps).'
      },
      {
        type: 'free', focus: 'conjugaison',
        ta: 'வேலைக்கான கடிதத்தின் இறுதி வணக்க வாக்கியத்தை எழுதுங்கள்.',
        task: "Écrivez la formule de politesse finale d'une lettre de motivation.",
        answers: ["Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", "Dans l'attente de votre réponse, je vous prie de recevoir mes sincères salutations.", "Je vous remercie de votre attention et vous prie d'agréer mes salutations distinguées."],
        rule: 'முறையான முடிவு: je vous prie d’agréer / de recevoir + l’expression de mes salutations distinguées (prier de + infinitif, conjugaison).'
      }
    ]
  }
];
