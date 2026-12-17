// Construire des phrases — B1 : 10 séries de 10 questions (plus-que-parfait, conditionnel, subjonctif,
// pronoms relatifs dont / ce qui / ce que / lequel, doubles pronoms, discours indirect, voix passive,
// gérondif et but, argumenter, hypothèses). Forme : voir data/phrase-catalog.js.
// BROUILLON (à relire par un enseignant de FLE tamoulophone).

export default [
  {
    id: 1,
    title: { fr: 'Raconter au passé', ta: 'கடந்த காலத்தைச் சொல்லுதல்' },
    questions: [
      {
        type: 'choice', focus: 'temps',
        text: 'Quand je suis arrivé, le film ___ déjà commencé.', options: ['avait', 'a', 'aura'], answer: 'avait', full: 'Quand je suis arrivé, le film avait déjà commencé.',
        why: { a: '« a commencé » passé composé; இங்கே என் வருகைக்கு முன்பே முடிந்த செயல்.', aura: '« aura commencé » எதிர்காலம் (futur antérieur).' },
        rule: 'முற்றிய இறந்தகாலம் (plus-que-parfait) = avoir / être (imparfait) + participe passé: il avait commencé. கடந்த காலத்தில் இன்னொரு செயலுக்கு முன்பே நடந்ததைச் சொல்லும்.'
      },
      {
        type: 'order', focus: 'temps',
        ta: 'அவள் ஏற்கனவே சாப்பிட்டிருந்தாள்.',
        words: ['elle', 'avait', 'déjà', 'mangé'],
        answers: ['Elle avait déjà mangé.'],
        rule: '« déjà » (ஏற்கனவே) துணைவினைக்கும் (auxiliaire) participe-க்கும் இடையில் வரும்: elle avait déjà mangé.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Il ___ beau, alors nous sommes sortis.', options: ['faisait', 'a fait', 'fera'], answer: 'faisait', full: 'Il faisait beau, alors nous sommes sortis.',
        why: { 'a fait': 'வானிலையை விவரிக்க (description) imparfait, passé composé அல்ல.', fera: '« fera » எதிர்காலம்.' },
        rule: 'பின்னணி / விவரணம் → imparfait (il faisait beau); நடந்த நிகழ்வு → passé composé (nous sommes sortis).'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'நாங்கள் வந்தபோது, ரயில் ஏற்கனவே புறப்பட்டிருந்தது.',
        given: ['quand', 'arriver', 'train', 'partir'],
        words: ['quand', 'nous', 'sommes', 'arrivés', 'le', 'train', 'était', 'avait', 'déjà', 'parti'],
        answers: ['Quand nous sommes arrivés, le train était déjà parti.', 'Le train était déjà parti quand nous sommes arrivés.'],
        rule: 'partir être உடன் → plus-que-parfait: il était parti. முதலில் நடந்தது plus-que-parfait-இல், பிறகு நடந்தது passé composé-இல்.'
      },
      {
        type: 'fix', focus: 'temps',
        wrong: "Je ne savais pas qu'il a déménagé l'année d'avant.",
        answers: ["Je ne savais pas qu'il avait déménagé l'année d'avant."],
        rule: 'கடந்த காலத்தில் (je ne savais pas), அதற்கும் முன்பு நடந்ததைச் சொல்ல plus-que-parfait (concordance des temps): il avait déménagé.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Il était malade, ___ il est venu travailler.', options: ['malgré cela', 'grâce à cela', "c'est pourquoi"], answer: 'malgré cela', full: 'Il était malade, malgré cela il est venu travailler.',
        why: { 'grâce à cela': '« grâce à cela » நேர்மறைக் காரணம்; இங்கே எதிர்பாராத முடிவு.', "c'est pourquoi": '« c’est pourquoi » (அதனால்தான்) விளைவு; இங்கே முரண்.' },
        rule: '« malgré cela » (அப்படியிருந்தும்) எதிர்பாராத முரணைக் காட்டும் இணைப்புச்சொல் (concession).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ["J'avais perdu mes clés", "J'ai dormi chez mon frère"],
        words: ["j'", 'avais', 'perdu', 'mes', 'clés', 'alors', "j'", 'ai', 'dormi', 'chez', 'mon', 'frère', 'ai', 'sa'],
        answers: ["J'avais perdu mes clés, alors j'ai dormi chez mon frère."],
        rule: 'முதலில் நடந்த காரணம் plus-que-parfait-இல் (j’avais perdu), அதன் விளைவு passé composé-இல்; « alors » (அதனால்) இணைக்கும் (connecteur).'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'அதற்கு முன் நான் ஒருபோதும் விமானத்தில் பயணம் செய்ததில்லை.',
        words: ['je', "n'", 'avais', 'jamais', 'pris', "l'", 'avion', 'avant'],
        answers: ["Je n'avais jamais pris l'avion avant."],
        rule: 'plus-que-parfait எதிர்மறை (négation): ne + avais + jamais + participe → je n’avais jamais pris.'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: "Les lettres qu'il avait écrit sont perdues.",
        answers: ["Les lettres qu'il avait écrites sont perdues."],
        rule: 'que (= les lettres, பெண்பால் பன்மை COD) avoir-க்கு முன் வருவதால் participe இசையும் (accord): écrites.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Nous ___ en Inde pendant trois ans, puis nous sommes rentrés.', options: ['avons vécu', 'vivions', 'vivrons'], answer: 'avons vécu', full: 'Nous avons vécu en Inde pendant trois ans, puis nous sommes rentrés.',
        why: { vivions: 'முடிந்துவிட்ட, அளவிடப்பட்ட காலம் (pendant trois ans) → passé composé.', vivrons: '« vivrons » எதிர்காலம்.' },
        rule: 'தொடக்கமும் முடிவும் உள்ள கால அளவு (pendant trois ans) → passé composé: nous avons vécu (vivre → vécu).'
      }
    ]
  },
  {
    id: 2,
    title: { fr: 'Le conditionnel', ta: 'நிபந்தனை வினை வடிவம் (conditionnel)' },
    questions: [
      {
        type: 'choice', focus: 'conjugaison',
        text: "Je ___ un café, s'il vous plaît.", options: ['voudrais', 'voudrai', 'voudrions'], answer: 'voudrais', full: "Je voudrais un café, s'il vous plaît.",
        why: { voudrai: '« voudrai » futur simple; மரியாதையான கோரிக்கைக்கு conditionnel.', voudrions: '« voudrions » nous உடன் மட்டும்.' },
        rule: 'conditionnel présent = futur-இன் அடி + imparfait முடிவுகள் (-ais, -ait, -ions…): je voudrais. மரியாதையான கோரிக்கைக்குப் பயன்படும்.'
      },
      {
        type: 'order', focus: 'question',
        ta: 'தயவுசெய்து நீங்கள் எனக்கு உதவ முடியுமா?',
        words: ['pourriez-vous', "m'", 'aider', "s'il", 'vous', 'plaît'],
        answers: ["Pourriez-vous m'aider, s'il vous plaît ?"],
        rule: 'மிக மரியாதையான கேள்வி (question): pouvoir conditionnel-இல் + இடமாற்றம்: Pourriez-vous… ?'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'À ta place, je ___ un médecin.', options: ['consulterais', 'consulterai', 'consultais'], answer: 'consulterais', full: 'À ta place, je consulterais un médecin.',
        why: { consulterai: '« consulterai » futur; « à ta place » கற்பனைச் சூழல் → conditionnel.', consultais: '« consultais » imparfait (கடந்த காலம்).' },
        rule: 'அறிவுரை: « à ta place » (உன் இடத்தில் நான் இருந்தால்) + conditionnel: je consulterais.'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'நான் கனடாவில் வாழ விரும்புவேன்.',
        given: ['aimer', 'vivre', 'Canada'],
        words: ["j'", 'aimerais', 'aimerai', 'vivre', 'au', 'en', 'Canada'],
        answers: ["J'aimerais vivre au Canada."],
        rule: 'விருப்பம் (souhait): aimer conditionnel-இல் → j’aimerais + infinitif. Canada ஆண்பால் → au.'
      },
      {
        type: 'fix', focus: 'hypothese',
        wrong: "Si j'avais le temps, je voyagerai plus.",
        answers: ["Si j'avais le temps, je voyagerais plus."],
        rule: 'நிபந்தனை (hypothèse): si + imparfait → conditionnel (-ais): je voyagerais. « -ai » futur, இங்கே தவறு.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Tu devrais te reposer, ___ tu vas tomber malade.', options: ['autrement', 'pourtant', 'puisque'], answer: 'autrement', full: 'Tu devrais te reposer, autrement tu vas tomber malade.',
        why: { pourtant: '« pourtant » முரணுக்கு; இங்கே எச்சரிக்கை.', puisque: '« puisque » காரணத்துக்கு.' },
        rule: '« autrement » (இல்லாவிட்டால்) = sinon: எச்சரிக்கையைக் காட்டும் இணைப்புச்சொல் (connecteur).'
      },
      {
        type: 'order', focus: 'discours',
        ta: 'அவர்கள் வருவார்கள் என்று அவன் சொன்னான்.',
        words: ['il', 'a', 'dit', "qu'", 'ils', 'viendraient'],
        answers: ["Il a dit qu'ils viendraient."],
        rule: 'கடந்த காலத்தில் சொல்லப்பட்ட எதிர்காலம் → conditionnel (futur dans le passé, discours indirect): ils viendraient.'
      },
      {
        type: 'combine', focus: 'hypothese',
        parts: ["J'ai plus d'argent (hypothèse)", "J'achète une maison"],
        words: ['si', "j'", 'avais', 'aurais', 'plus', "d'", 'argent', "j'", 'achèterais', 'achèterai', 'une', 'maison'],
        answers: ["Si j'avais plus d'argent, j'achèterais une maison.", "J'achèterais une maison si j'avais plus d'argent."],
        rule: 'கற்பனை நிபந்தனை (hypothèse): si + imparfait (j’avais), பின்னர் conditionnel (j’achèterais). « si j’aurais » தவறு!'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Je voudrait réserver une table pour deux.',
        answers: ['Je voudrais réserver une table pour deux.'],
        rule: 'je → conditionnel முடிவு -ais (conjugaison): je voudrais. « -ait » il / elle உடன் மட்டும்.'
      },
      {
        type: 'choice', focus: 'temps',
        text: 'Nous avons raté le bus : nous ___ partir plus tôt.', options: ['aurions dû', 'avons dû', 'devrons'], answer: 'aurions dû', full: 'Nous avons raté le bus : nous aurions dû partir plus tôt.',
        why: { 'avons dû': '« avons dû » உண்மையில் நடந்தது; இங்கே வருத்தம் (regret).', devrons: '« devrons » எதிர்காலம்.' },
        rule: 'வருத்தம் (regret): conditionnel passé = avoir conditionnel-இல் + participe: nous aurions dû (…செய்திருக்க வேண்டும்).'
      }
    ]
  },
  {
    id: 3,
    title: { fr: 'Le subjonctif', ta: 'விருப்ப வினை வடிவம் (subjonctif)' },
    questions: [
      {
        type: 'choice', focus: 'subjonctif',
        text: 'Il faut que tu ___ tes papiers.', options: ['prennes', 'prends', 'prendras'], answer: 'prennes', full: 'Il faut que tu prennes tes papiers.',
        why: { prends: '« prends » நிகழ்காலம் (indicatif); « il faut que »-க்குப் பின் subjonctif.', prendras: '« prendras » எதிர்காலம்.' },
        rule: 'விருப்ப வினை வடிவம் (subjonctif): « il faut que » + subjonctif. prendre → que tu prennes.'
      },
      {
        type: 'choice', focus: 'subjonctif',
        text: "Je veux que vous ___ à l'heure.", options: ['soyez', 'êtes', 'serez'], answer: 'soyez', full: "Je veux que vous soyez à l'heure.",
        why: { 'êtes': '« êtes » indicatif; vouloir que-க்குப் பின் subjonctif.', serez: '« serez » எதிர்காலம்.' },
        rule: 'விருப்பம் / கட்டளை (vouloir que) + subjonctif. être ஒழுங்கற்றது: que je sois, que vous soyez.'
      },
      {
        type: 'order', focus: 'subjonctif',
        ta: 'நீ வர வேண்டும் என்று நான் விரும்புகிறேன்.',
        words: ["j'", 'aimerais', 'que', 'tu', 'viennes'],
        answers: ["J'aimerais que tu viennes."],
        rule: 'aimer que + subjonctif (வேறு எழுவாய்): que tu viennes (venir → viennes).'
      },
      {
        type: 'build', focus: 'subjonctif',
        ta: 'எல்லோரும் புரிந்துகொள்ளும்படி அவள் மெதுவாகப் பேசுகிறாள்.',
        given: ['pour que', 'comprendre', 'tout le monde'],
        words: ['elle', 'parle', 'lentement', 'pour', 'que', 'tout', 'le', 'monde', 'comprenne', 'comprend', 'afin'],
        answers: ['Elle parle lentement pour que tout le monde comprenne.'],
        rule: 'நோக்கம் (but): « pour que » + subjonctif: pour que tout le monde comprenne (comprendre).'
      },
      {
        type: 'fix', focus: 'subjonctif',
        wrong: 'Il faut que nous partons maintenant.',
        answers: ['Il faut que nous partions maintenant.'],
        rule: 'subjonctif: nous → -ions: que nous partions. « partons » நிகழ்காலம் (indicatif).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Je t’appelle ___ tu partes.', options: ['avant que', 'après que', 'pendant que'], answer: 'avant que', full: 'Je t’appelle avant que tu partes.',
        why: { 'après que': '« après que » + indicatif; இங்கே subjonctif (partes) உள்ளது.', 'pendant que': '« pendant que » + indicatif (ஒரே நேரத்தில்).' },
        rule: '« avant que » (…க்கு முன்) + subjonctif (connecteur de temps): avant que tu partes.'
      },
      {
        type: 'order', focus: 'subjonctif',
        ta: 'நீ என்னுடன் வருவதில் எனக்கு மகிழ்ச்சி.',
        words: ['je', 'suis', 'content', 'que', 'tu', 'viennes', 'avec', 'moi'],
        answers: ['Je suis content que tu viennes avec moi.'],
        rule: 'உணர்ச்சி (être content que, triste que, avoir peur que…) + subjonctif.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Il pleut', 'Nous sortons quand même'],
        words: ['bien', "qu'", 'il', 'pleuve', 'pleut', 'nous', 'sortons', 'quand', 'même'],
        answers: ["Bien qu'il pleuve, nous sortons.", "Nous sortons bien qu'il pleuve."],
        rule: '« bien que » (…இருந்தாலும், connecteur) + subjonctif: bien qu’il pleuve (pleuvoir). « quand même » தேவையில்லை.'
      },
      {
        type: 'fix', focus: 'subjonctif',
        wrong: "Je pense qu'il soit malade.",
        answers: ["Je pense qu'il est malade."],
        rule: 'je pense que (உறுதியான கருத்து) + indicatif: il est. எதிர்மறையில் மட்டும் subjonctif: je ne pense pas qu’il soit malade.'
      },
      {
        type: 'choice', focus: 'subjonctif',
        text: "Je ne crois pas qu'il ___ raison.", options: ['ait', 'a', 'aura'], answer: 'ait', full: "Je ne crois pas qu'il ait raison.",
        why: { a: 'சந்தேகம் (ne pas croire que)-க்குப் பின் subjonctif; « a » indicatif.', aura: '« aura » எதிர்காலம்.' },
        rule: 'சந்தேகம் (ne pas croire que, douter que) + subjonctif: avoir → qu’il ait.'
      }
    ]
  },
  {
    id: 4,
    title: { fr: 'Dont, ce qui, ce que, lequel', ta: 'தொடர்புப் பதிலிடுபெயர்கள்: dont, ce qui, ce que, lequel' },
    questions: [
      {
        type: 'choice', focus: 'relatif',
        text: "C'est le livre ___ je t'ai parlé.", options: ['dont', 'que', 'où'], answer: 'dont', full: "C'est le livre dont je t'ai parlé.",
        why: { que: 'parler DE quelque chose → « dont », « que » அல்ல.', 'où': '« où » இடம் / காலத்துக்கு.' },
        rule: '« dont » = de + பெயர்ச்சொல் (pronom relatif): parler de ce livre → le livre dont je t’ai parlé.'
      },
      {
        type: 'choice', focus: 'relatif',
        text: 'Dis-moi ___ te fait peur.', options: ['ce qui', 'ce que', 'ce dont'], answer: 'ce qui', full: 'Dis-moi ce qui te fait peur.',
        why: { 'ce que': 'que-க்குப் பின் ஓர் எழுவாய் வேண்டும்; இங்கே fait-க்கு எழுவாய் இல்லை.', 'ce dont': '« de » எதுவும் இல்லை.' },
        rule: '« ce qui » = எது (எழுவாய், sujet): ce qui te fait peur.'
      },
      {
        type: 'choice', focus: 'relatif',
        text: 'Je ne comprends pas ___ tu veux dire.', options: ['ce que', 'ce qui', 'dont'], answer: 'ce que', full: 'Je ne comprends pas ce que tu veux dire.',
        why: { 'ce qui': 'எழுவாய் « tu » ஏற்கனவே உள்ளது; ce que தேவை.', dont: '« dont »-க்கு முன் ஒரு பெயர்ச்சொல் வேண்டும்.' },
        rule: '« ce que » = எதை (செயப்படுபொருள், COD): ce que tu veux dire.'
      },
      {
        type: 'order', focus: 'relatif',
        ta: 'எனக்குத் தேவையான பொருள் இதுதான்.',
        words: ["c'est", 'la', 'chose', 'dont', "j'", 'ai', 'besoin'],
        answers: ["C'est la chose dont j'ai besoin."],
        rule: 'avoir besoin DE (…தேவை) → « de » உள்ளதால் « dont » (pronom relatif): la chose dont j’ai besoin.'
      },
      {
        type: 'build', focus: 'relatif',
        ta: 'நாங்கள் சந்தித்த நாள் எனக்கு நினைவிருக்கிறது.',
        given: ['se souvenir', 'jour', 'rencontrer'],
        words: ['je', 'me', 'souviens', 'du', 'jour', 'où', 'que', 'nous', 'nous', 'sommes', 'rencontrés', 'rencontré'],
        answers: ['Je me souviens du jour où nous nous sommes rencontrés.'],
        rule: 'காலத்தைக் குறிக்கவும் « où » (pronom relatif): le jour où… se souvenir de + le jour → du jour.'
      },
      {
        type: 'fix', focus: 'relatif',
        wrong: "La femme que je t'ai parlé est infirmière.",
        answers: ["La femme dont je t'ai parlé est infirmière."],
        rule: 'parler DE quelqu’un (ஒருவரைப் பற்றிப் பேசுதல்) → « que » அல்ல, « dont » (pronom relatif): la femme dont je t’ai parlé.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "On peut sortir, ___ la pluie s'est arrêtée.", options: ['puisque', 'bien que', 'alors que'], answer: 'puisque', full: "On peut sortir, puisque la pluie s'est arrêtée.",
        why: { 'bien que': '« bien que » + subjonctif, முரணுக்கு.', 'alors que': '« alors que » முரண் / ஒப்பீட்டுக்கு.' },
        rule: '« puisque » (…ஆகவே, எல்லோருக்கும் தெரிந்த காரணம், connecteur) + indicatif.'
      },
      {
        type: 'combine', focus: 'relatif',
        parts: ["J'habite dans une ville", 'Cette ville est très calme'],
        words: ['la', 'ville', 'où', "j'", 'habite', 'est', 'très', 'calme', 'que', 'dont'],
        answers: ["La ville où j'habite est très calme."],
        rule: 'இடம் → « où » (pronom relatif): la ville où j’habite.'
      },
      {
        type: 'order', focus: 'relatif',
        ta: 'மகன் மருத்துவராக இருக்கும் அந்தப் பெண்மணியை எனக்குத் தெரியும்.',
        words: ['je', 'connais', 'la', 'dame', 'dont', 'le', 'fils', 'est', 'médecin'],
        answers: ['Je connais la dame dont le fils est médecin.'],
        rule: 'உடைமை (le fils de la dame) → « dont »: la dame dont le fils est médecin.'
      },
      {
        type: 'choice', focus: 'accord',
        text: "Voici la table sur ___ j'ai posé mes clés.", options: ['laquelle', 'lequel', 'quoi'], answer: 'laquelle', full: "Voici la table sur laquelle j'ai posé mes clés.",
        why: { lequel: 'table பெண்பால் → laquelle (accord).', quoi: '« quoi » முன்னால் பெயர்ச்சொல் இல்லாதபோது மட்டும்.' },
        rule: 'முன்னிடைச்சொல் (sur, avec, pour) + lequel / laquelle / lesquels / lesquelles, பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப (accord).'
      }
    ]
  },
  {
    id: 5,
    title: { fr: 'Les doubles pronoms, en et y', ta: 'இரட்டைப் பதிலிடுபெயர்கள், en, y' },
    questions: [
      {
        type: 'choice', focus: 'pronom',
        text: 'Tu as donné le livre à Paul ? Oui, je le ___ ai donné.', options: ['lui', 'leur', 'y'], answer: 'lui', full: 'Tu as donné le livre à Paul ? Oui, je le lui ai donné.',
        why: { leur: '« leur » பன்மைக்கு; Paul ஒருவர்.', y: '« y » இடம் / பொருளுக்கு; மனிதருக்கு « lui ».' },
        rule: 'இரட்டைப் பதிலிடுபெயர் வரிசை (pronoms): le / la / les முதலில், பின்னர் lui / leur: je le lui ai donné.'
      },
      {
        type: 'order', focus: 'pronom',
        ta: 'அவள் அதை எனக்குச் சொன்னாள்.',
        words: ['elle', 'me', "l'", 'a', 'dit'],
        answers: ["Elle me l'a dit."],
        rule: 'me / te / nous / vous முதலில், பின்னர் le / la / les (pronoms): elle me l’a dit.'
      },
      {
        type: 'choice', focus: 'pronom',
        text: "Des enfants ? Oui, j'___ ai trois.", options: ['en', 'les', 'y'], answer: 'en', full: "Des enfants ? Oui, j'en ai trois.",
        why: { les: 'எண்ணிக்கை (trois) உள்ளபோது « en », « les » அல்ல.', y: '« y » இடத்துக்கு.' },
        rule: 'அளவு / எண்ணிக்கையுடன் « en » (pronom): des enfants → j’en ai trois.'
      },
      {
        type: 'build', focus: 'pronom',
        ta: 'உன் தேர்வைப் பற்றி நினைக்கிறாயா? — ஆம், அதைப் பற்றி அடிக்கடி நினைக்கிறேன்.',
        given: ['oui', 'penser à', 'souvent'],
        words: ['oui', "j'", 'y', 'en', 'pense', 'penses', 'souvent'],
        answers: ["Oui, j'y pense souvent."],
        rule: 'penser À + பொருள் → « y » (pronom): j’y pense. (மனிதருக்கு: je pense à lui.)'
      },
      {
        type: 'fix', focus: 'pronom',
        wrong: "Il m'en a parlé de son voyage.",
        answers: ["Il m'a parlé de son voyage.", "Il m'en a parlé."],
        rule: '« en » ஏற்கனவே « de son voyage » என்பதை மாற்றுகிறது (pronom); இரண்டையும் சேர்த்துச் சொல்லக் கூடாது.'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'நான் அதை அவர்களிடம் சொல்லவில்லை.',
        words: ['je', 'ne', 'le', 'leur', 'ai', 'pas', 'dit'],
        answers: ['Je ne le leur ai pas dit.'],
        rule: 'எதிர்மறை (négation): ne + பதிலிடுபெயர்கள் + avoir + pas + participe → je ne le leur ai pas dit.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Elle a trouvé ce travail ___ son cousin.', options: ['grâce à', 'à cause de', 'parce que'], answer: 'grâce à', full: 'Elle a trouvé ce travail grâce à son cousin.',
        why: { 'à cause de': '« à cause de » எதிர்மறைக் காரணத்துக்கு.', 'parce que': '« parce que »-க்குப் பின் எழுவாய் + வினை வேண்டும்.' },
        rule: '« grâce à » + பெயர்ச்சொல் = நேர்மறைக் காரணம் (connecteur de cause): …இன் உதவியால்.'
      },
      {
        type: 'combine', focus: 'pronom',
        parts: ['Tu vas à la piscine ?', 'Oui, je vais à la piscine demain'],
        words: ['oui', "j'", 'y', 'vais', 'vas', 'demain', 'en'],
        answers: ["Oui, j'y vais demain."],
        rule: '« y » = à la piscine (இடம், pronom). மீண்டும் சொல்லாமல் இருக்க: j’y vais.'
      },
      {
        type: 'fix', focus: 'ordre',
        wrong: 'Donne-moi le !',
        answers: ['Donne-le-moi !'],
        rule: 'உடன்பாட்டுக் கட்டளையில் (impératif) வரிசை (ordre): le / la / les முதலில், பின்னர் moi / lui, இணைப்புக் கோடுகளுடன்: Donne-le-moi !'
      },
      {
        type: 'choice', focus: 'pronom',
        text: 'Tu as parlé à tes parents ? Non, je ne ___ ai pas encore parlé.', options: ['leur', 'les', 'lui'], answer: 'leur', full: 'Tu as parlé à tes parents ? Non, je ne leur ai pas encore parlé.',
        why: { les: 'parler À → மறைமுகம் (COI); « les » அல்ல.', lui: '« lui » ஒருமை; parents பன்மை.' },
        rule: 'parler à + பலர் → « leur » (COI பன்மை, pronom): je ne leur ai pas parlé.'
      }
    ]
  },
  {
    id: 6,
    title: { fr: 'Le discours indirect', ta: 'அயற்கூற்று (discours indirect)' },
    questions: [
      {
        type: 'choice', focus: 'discours',
        text: 'Il me demande ___ je suis libre ce soir.', options: ['si', 'que', 'ce que'], answer: 'si', full: 'Il me demande si je suis libre ce soir.',
        why: { que: 'ஆம் / இல்லை கேள்வி → « si », « que » அல்ல.', 'ce que': '« ce que » « qu’est-ce que » கேள்விக்கு மட்டும்.' },
        rule: 'அயற்கூற்று (discours indirect): ஆம் / இல்லை கேள்வி → demander si.'
      },
      {
        type: 'choice', focus: 'discours',
        text: 'Elle veut savoir ___ tu fais le week-end.', options: ['ce que', 'si', "qu'est-ce que"], answer: 'ce que', full: 'Elle veut savoir ce que tu fais le week-end.',
        why: { si: 'இது ஆம் / இல்லை கேள்வி அல்ல.', "qu'est-ce que": 'அயற்கூற்றில் « qu’est-ce que » → « ce que ».' },
        rule: 'அயற்கூற்றில் (discours indirect) « Qu’est-ce que tu fais ? » → elle veut savoir ce que tu fais; கேள்விக்குறி இல்லை.'
      },
      {
        type: 'order', focus: 'pronom',
        ta: 'தான் களைப்பாக இருப்பதாக அவன் சொல்கிறான்.',
        words: ['il', 'dit', "qu'", 'il', 'est', 'fatigué'],
        answers: ["Il dit qu'il est fatigué."],
        rule: 'dire que + வாக்கியம்; « je » → « il » என மாறும் (pronom): il dit qu’il est fatigué.'
      },
      {
        type: 'build', focus: 'discours',
        ta: 'தான் மறுநாள் வருவதாக அவள் சொன்னாள்.',
        given: ['dire', 'venir', 'lendemain'],
        words: ['elle', 'a', 'dit', "qu'", 'elle', 'viendrait', 'viendra', 'le', 'lendemain', 'demain'],
        answers: ["Elle a dit qu'elle viendrait le lendemain."],
        rule: 'கடந்த காலத்தில் அயற்கூற்று (discours indirect): futur → conditionnel (viendrait), demain → le lendemain.'
      },
      {
        type: 'fix', focus: 'discours',
        wrong: "Il m'a demandé où est-ce que j'habitais.",
        answers: ["Il m'a demandé où j'habitais."],
        rule: 'அயற்கூற்றில் (discours indirect) « est-ce que » இல்லை, இடமாற்றமும் இல்லை: il m’a demandé où j’habitais.'
      },
      {
        type: 'order', focus: 'discours',
        ta: 'கதவை மூடுமாறு அவர் என்னிடம் கேட்டார்.',
        words: ['il', "m'", 'a', 'demandé', 'de', 'fermer', 'la', 'porte'],
        answers: ["Il m'a demandé de fermer la porte."],
        rule: 'கட்டளை (impératif) அயற்கூற்றில் → demander de + infinitif: « Ferme la porte ! » → il m’a demandé de fermer la porte.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Il a dit qu'il viendrait, ___ il n'est pas venu.", options: ['cependant', 'ainsi', 'de plus'], answer: 'cependant', full: "Il a dit qu'il viendrait, cependant il n'est pas venu.",
        why: { ainsi: '« ainsi » (இவ்வாறு) விளைவு / முறைக்கு.', 'de plus': '« de plus » (மேலும்) கூடுதல் தகவலுக்கு.' },
        rule: '« cependant » (எனினும்) முரணைக் காட்டும் இணைப்புச்சொல் (opposition), pourtant போல.'
      },
      {
        type: 'combine', focus: 'discours',
        parts: ['Le médecin dit', '« Restez au lit trois jours. »'],
        words: ['le', 'médecin', 'dit', 'de', 'que', 'rester', 'restez', 'au', 'lit', 'trois', 'jours'],
        answers: ['Le médecin dit de rester au lit trois jours.'],
        rule: 'கட்டளை → dire de + infinitif (discours indirect): le médecin dit de rester.'
      },
      {
        type: 'fix', focus: 'discours',
        wrong: "Mon fils me demande qu'est-ce qu'on mange ce soir.",
        answers: ["Mon fils me demande ce qu'on mange ce soir."],
        rule: 'அயற்கூற்றில் (discours indirect) « qu’est-ce que » → « ce que »: il demande ce qu’on mange.'
      },
      {
        type: 'choice', focus: 'temps',
        text: "Hier, elle m'a dit qu'elle ___ fatiguée.", options: ['était', 'sera', 'soit'], answer: 'était', full: "Hier, elle m'a dit qu'elle était fatiguée.",
        why: { sera: '« sera » எதிர்காலம்; அவள் கடந்த காலத்தில் தன் நிலையைச் சொன்னாள்.', soit: '« soit » விருப்ப வடிவம் (subjonctif); dire que-க்குப் பின் indicatif.' },
        rule: 'கடந்தகால அறிவிப்பு (elle m’a dit) → நிகழ்காலம் imparfait ஆகிறது (concordance des temps): « Je suis fatiguée » → elle était fatiguée.'
      }
    ]
  },
  {
    id: 7,
    title: { fr: 'La voix passive', ta: 'செயப்பாட்டு வினை (voix passive)' },
    questions: [
      {
        type: 'choice', focus: 'passif',
        text: 'La lettre ___ envoyée hier.', options: ['a été', 'est été', 'a'], answer: 'a été', full: 'La lettre a été envoyée hier.',
        why: { 'est été': 'être-இன் passé composé « a été », « est été » இல்லை.', a: 'செயப்பாட்டு வினைக்கு être தேவை.' },
        rule: 'செயப்பாட்டு வினை (voix passive) = être + participe passé. கடந்த காலம்: a été + envoyée.'
      },
      {
        type: 'order', focus: 'passif',
        ta: 'இந்த வீடு என் தாத்தாவால் கட்டப்பட்டது.',
        words: ['cette', 'maison', 'a', 'été', 'construite', 'par', 'mon', 'grand-père'],
        answers: ['Cette maison a été construite par mon grand-père.'],
        rule: 'செய்தவர் « par » மூலம் (voix passive); participe எழுவாயுடன் இசையும்: maison → construite.'
      },
      {
        type: 'choice', focus: 'accord',
        text: 'Les résultats seront ___ demain.', options: ['publiés', 'publié', 'publiées'], answer: 'publiés', full: 'Les résultats seront publiés demain.',
        why: { 'publié': '« publié » ஒருமை; résultats பன்மை.', 'publiées': '« publiées » பெண்பால்; résultats ஆண்பால்.' },
        rule: 'செயப்பாட்டு வினையில் participe எழுவாயுடன் இசையும் (accord): les résultats (ஆண்பால் பன்மை) → publiés.'
      },
      {
        type: 'build', focus: 'passif',
        ta: 'விடைத்தாள்கள் ஆசிரியர்களால் திருத்தப்படுகின்றன.',
        given: ['copies', 'corriger', 'professeurs'],
        words: ['les', 'copies', 'sont', 'ont', 'corrigées', 'corrigés', 'par', 'les', 'professeurs'],
        answers: ['Les copies sont corrigées par les professeurs.'],
        rule: 'நிகழ்காலச் செயப்பாட்டு வினை (voix passive): être நிகழ்காலம் + participe: sont corrigées (copies பெண்பால் பன்மை).'
      },
      {
        type: 'fix', focus: 'preposition',
        wrong: 'Le gâteau a été préparé de ma mère.',
        answers: ['Le gâteau a été préparé par ma mère.'],
        rule: 'செயப்பாட்டு வினையில் செய்தவரைக் காட்ட « par » (preposition): préparé par ma mère.'
      },
      {
        type: 'order', focus: 'passif',
        ta: 'இந்தக் கடை ஞாயிறன்று மூடப்பட்டிருக்கும்.',
        words: ['ce', 'magasin', 'est', 'fermé', 'le', 'dimanche'],
        answers: ['Ce magasin est fermé le dimanche.', 'Le dimanche, ce magasin est fermé.'],
        rule: 'நிலையைக் காட்டும் செயப்பாட்டு வினை (voix passive): être + participe: le magasin est fermé.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Le match a été annulé ___ la pluie.', options: ['à cause de', 'grâce à', 'parce que'], answer: 'à cause de', full: 'Le match a été annulé à cause de la pluie.',
        why: { 'grâce à': '« grâce à » நேர்மறைக் காரணத்துக்கு.', 'parce que': '« parce que » பெயர்ச்சொல்லுக்கு முன் வராது.' },
        rule: '« à cause de » + பெயர்ச்சொல் = எதிர்மறைக் காரணம் (connecteur de cause).'
      },
      {
        type: 'combine', focus: 'passif',
        parts: ['On a fermé la route', 'Nous avons pris un autre chemin'],
        words: ['la', 'route', 'a', 'été', 'fermée', 'fermé', 'donc', 'nous', 'avons', 'pris', 'un', 'autre', 'chemin', 'par'],
        answers: ['La route a été fermée, donc nous avons pris un autre chemin.'],
        rule: '« On a fermé la route » → செயப்பாட்டு வினை (voix passive): la route a été fermée (route பெண்பால் → fermée).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Les enfants sont été invités à la fête.',
        answers: ['Les enfants ont été invités à la fête.'],
        rule: 'passé composé செயப்பாட்டு வினை: avoir été + participe (conjugaison): ils ont été invités. « sont été » இல்லை.'
      },
      {
        type: 'choice', focus: 'pronom',
        text: 'Ici, ___ parle tamoul.', options: ['on', 'il', 'se'], answer: 'on', full: 'Ici, on parle tamoul.',
        why: { il: '« il parle » = அவன் பேசுகிறான்; பொதுவான பொருள் இல்லை.', se: '« se parle » தனியாக எழுவாய் இல்லாமல் வராது.' },
        rule: '« on » (பொதுவான எழுவாய், pronom) செயப்பாட்டு வினைக்கு மாற்றாக அடிக்கடி வரும்: ici, on parle tamoul = le tamoul est parlé ici.'
      }
    ]
  },
  {
    id: 8,
    title: { fr: 'Gérondif, but et moment', ta: 'gérondif, நோக்கம், நேரம்' },
    questions: [
      {
        type: 'choice', focus: 'temps',
        text: "J'écoute la radio ___ cuisinant.", options: ['en', 'par', 'pour'], answer: 'en', full: "J'écoute la radio en cuisinant.",
        why: { par: '« par » + -ant வராது.', pour: '« pour »-க்குப் பின் infinitif வரும் (pour cuisiner).' },
        rule: 'gérondif = en + participe présent (-ant): ஒரே நேரத்தில் நடக்கும் இரண்டு செயல்கள் (temps).'
      },
      {
        type: 'order', focus: 'subordonnee',
        ta: 'பயிற்சி செய்வதன் மூலமே நீ முன்னேறுவாய்.',
        words: ["c'est", 'en', 'pratiquant', 'que', 'tu', 'progresseras'],
        answers: ["C'est en pratiquant que tu progresseras."],
        rule: 'gérondif முறையையும் காட்டும் (…செய்வதன் மூலம்): en pratiquant. « c’est … que » வலியுறுத்தும் அமைப்பு (subordonnée).'
      },
      {
        type: 'choice', focus: 'preposition',
        text: '___ de partir, ferme les fenêtres.', options: ['Avant', 'Après', 'Pendant'], answer: 'Avant', full: 'Avant de partir, ferme les fenêtres.',
        why: { 'Après': '« après »-க்குப் பின் infinitif passé (après être parti).', Pendant: '« pendant » + பெயர்ச்சொல் (pendant le voyage).' },
        rule: '« avant de » + infinitif (…க்கு முன், preposition): avant de partir.'
      },
      {
        type: 'build', focus: 'temps',
        ta: 'சாப்பிட்ட பிறகு, நாங்கள் உலாவச் சென்றோம்.',
        given: ['après', 'manger', 'se promener'],
        words: ['après', 'avoir', 'être', 'mangé', 'nous', 'sommes', 'allés', 'nous', 'promener', 'promené'],
        answers: ['Après avoir mangé, nous sommes allés nous promener.'],
        rule: '« après » (…பிறகு) + infinitif passé (avoir / être + participe): après avoir mangé (temps).'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Il est tombé en courir.',
        answers: ['Il est tombé en courant.'],
        rule: 'gérondif: en + participe présent (-ant) (conjugaison): courir → en courant. infinitif அல்ல.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Je me lève tôt ___ arriver à l'heure.", options: ["afin d'", 'parce que', 'pour que'], answer: "afin d'", full: "Je me lève tôt afin d'arriver à l'heure.",
        why: { 'parce que': '« parce que » காரணத்துக்கு; infinitif-க்கு முன் வராது.', 'pour que': '« pour que »-க்குப் பின் subjonctif வாக்கியம் (வேறு எழுவாய்).' },
        rule: 'நோக்கம் (but, connecteur): « afin de » / « pour » + infinitif (ஒரே எழுவாய்): afin d’arriver.'
      },
      {
        type: 'order', focus: 'connecteur',
        ta: 'தேர்வுக்குத் தயாராக அவன் இரவு முழுவதும் படித்தான்.',
        words: ['il', 'a', 'étudié', 'toute', 'la', 'nuit', 'pour', 'préparer', "l'", 'examen'],
        answers: ["Il a étudié toute la nuit pour préparer l'examen."],
        rule: 'நோக்கம் (but): pour + infinitif: pour préparer l’examen.'
      },
      {
        type: 'combine', focus: 'temps',
        parts: ['Il a ouvert la porte', 'Il a vu le colis'],
        words: ['en', 'ouvrant', 'ouvert', 'la', 'porte', 'il', 'a', 'vu', 'le', 'colis', 'par'],
        answers: ['En ouvrant la porte, il a vu le colis.', 'Il a vu le colis en ouvrant la porte.'],
        rule: 'ஒரே எழுவாயின் இரண்டு ஒரே நேரச் செயல்கள் → gérondif: en ouvrant (ouvrir → ouvrant).'
      },
      {
        type: 'fix', focus: 'temps',
        wrong: 'Après manger, je fais la vaisselle.',
        answers: ['Après avoir mangé, je fais la vaisselle.'],
        rule: '« après »-க்குப் பின் infinitif passé (temps): après avoir mangé. « après manger » எழுத்தில் தவறு.'
      },
      {
        type: 'choice', focus: 'subjonctif',
        text: "Il parle fort ___ tout le monde l'entende.", options: ['pour que', 'parce que', 'tandis que'], answer: 'pour que', full: "Il parle fort pour que tout le monde l'entende.",
        why: { 'parce que': '« parce que » + indicatif, காரணம்; இங்கே subjonctif (entende).', 'tandis que': '« tandis que » ஒப்பீடு / ஒரே நேரம்.' },
        rule: '« pour que » + subjonctif (வேறு எழுவாய்): pour que tout le monde l’entende (entendre).'
      }
    ]
  },
  {
    id: 9,
    title: { fr: 'Donner son opinion, argumenter', ta: 'கருத்துச் சொல்லுதல், வாதிடுதல்' },
    questions: [
      {
        type: 'connector', focus: 'connecteur',
        text: '___, le télétravail est utile.', options: ['À mon avis', 'Grâce à', 'Bien que'], answer: 'À mon avis', full: 'À mon avis, le télétravail est utile.',
        why: { 'Grâce à': '« grâce à » + பெயர்ச்சொல் (காரணம்).', 'Bien que': '« bien que » + subjonctif வாக்கியம்.' },
        rule: 'கருத்துச் சொல்ல (connecteurs d’opinion): à mon avis, selon moi, je pense que.'
      },
      {
        type: 'order', focus: 'subjonctif',
        ta: 'அது ஒரு நல்ல யோசனை என்று நான் நினைக்கவில்லை.',
        words: ['je', 'ne', 'pense', 'pas', 'que', 'ce', 'soit', 'une', 'bonne', 'idée'],
        answers: ['Je ne pense pas que ce soit une bonne idée.'],
        rule: 'ne pas penser que (சந்தேகம்) + subjonctif: que ce soit (être).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'La ville est pratique ; ___, la campagne est plus calme.', options: ['en revanche', 'par conséquent', 'de plus'], answer: 'en revanche', full: 'La ville est pratique ; en revanche, la campagne est plus calme.',
        why: { 'par conséquent': '« par conséquent » விளைவுக்கு.', 'de plus': '« de plus » கூடுதல் தகவலுக்கு; இங்கே முரண்பட்ட ஒப்பீடு.' },
        rule: '« en revanche » (மறுபுறம்) இரண்டு விஷயங்களை முரண்பட ஒப்பிடும் (opposition).'
      },
      {
        type: 'build', focus: 'connecteur',
        ta: 'நிறைய வேலைவாய்ப்பு இருப்பதால், பலர் நகரத்தில் வசிக்கிறார்கள்.',
        given: ['comme', 'travail', 'ville'],
        words: ['comme', 'il', 'y', 'a', 'du', 'beaucoup', 'de', 'travail', 'beaucoup', 'de', 'gens', 'vivent', 'vit', 'en', 'ville'],
        answers: ['Comme il y a beaucoup de travail, beaucoup de gens vivent en ville.'],
        rule: '« comme » (…ஆக இருப்பதால்) காரணம் (cause), வாக்கியத் தொடக்கத்தில் வரும். beaucoup de + பெயர்ச்சொல் (சுட்டுச்சொல் இல்லை).'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: "Malgré qu'il pleut, nous sortons.",
        answers: ['Malgré la pluie, nous sortons.', "Bien qu'il pleuve, nous sortons."],
        rule: '« malgré » + பெயர்ச்சொல் (malgré la pluie). வாக்கியத்துடன் « bien que » + subjonctif (connecteur).'
      },
      {
        type: 'choice', focus: 'subjonctif',
        text: 'Il est important que chacun ___ son avis.', options: ['donne', 'donnera', 'donnait'], answer: 'donne', full: 'Il est important que chacun donne son avis.',
        why: { donnera: '« donnera » எதிர்காலம்; இங்கே subjonctif.', donnait: '« donnait » கடந்த காலம் (imparfait).' },
        rule: '« il est important que » + subjonctif: que chacun donne (-er வினைகளில் il-க்கு -e).'
      },
      {
        type: 'order', focus: 'connecteur',
        ta: 'எனவே, நாம் இன்னும் அதிகமாக மறுசுழற்சி செய்ய வேண்டும்.',
        words: ['par', 'conséquent', 'nous', 'devons', 'recycler', 'davantage'],
        answers: ['Par conséquent, nous devons recycler davantage.', 'Nous devons recycler davantage par conséquent.'],
        rule: '« par conséquent » (எனவே) முடிவை / விளைவைக் காட்டும் (conséquence), வழக்கமாக வாக்கியத் தொடக்கத்தில்.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Le loyer est cher', "L'appartement est petit"],
        words: ['non', 'seulement', 'le', 'loyer', 'est', 'cher', 'mais', 'en', 'plus', "l'", 'appartement', 'est', 'petit', 'donc'],
        answers: ["Non seulement le loyer est cher, mais en plus l'appartement est petit."],
        rule: '« non seulement … mais en plus » (…மட்டுமல்ல, மேலும்…) இரண்டு வாதங்களைச் சேர்க்கும் (connecteur d’addition).'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Selon moi, les transports publics sont trop cher.',
        answers: ['Selon moi, les transports publics sont trop chers.'],
        rule: 'பெயரடை எழுவாயுடன் இசையும் (accord): les transports (ஆண்பால் பன்மை) → chers.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Je suis ___ accord avec toi.', options: ["d'", 'en', 'de'], answer: "d'", full: "Je suis d'accord avec toi.",
        why: { en: '« en accord » வேறு பொருள், இங்கே வராது.', de: 'உயிரெழுத்துக்கு முன் de → d’ (élision).' },
        rule: 'உடன்பாடு: être d’accord avec quelqu’un (preposition). மறுப்பு: je ne suis pas d’accord.'
      }
    ]
  },
  {
    id: 10,
    title: { fr: 'Hypothèses et souhaits', ta: 'கற்பனை நிபந்தனைகளும் விருப்பங்களும்' },
    questions: [
      {
        type: 'choice', focus: 'hypothese',
        text: "Si j'étais toi, j'___ ce travail.", options: ['accepterais', 'accepterai', 'accepte'], answer: 'accepterais', full: "Si j'étais toi, j'accepterais ce travail.",
        why: { accepterai: '« accepterai » futur; si + imparfait-க்குப் பின் conditionnel.', accepte: '« accepte » நிகழ்காலம்.' },
        rule: 'கற்பனை நிபந்தனை (hypothèse): si + imparfait (si j’étais), conditionnel (j’accepterais).'
      },
      {
        type: 'order', focus: 'hypothese',
        ta: 'எனக்கு நேரம் இருந்தால், நான் உனக்கு உதவுவேன்.',
        words: ['si', "j'", 'avais', 'le', 'temps', 'je', "t'", 'aiderais'],
        answers: ["Si j'avais le temps, je t'aiderais.", "Je t'aiderais si j'avais le temps."],
        rule: 'கற்பனை நிபந்தனை (hypothèse): si + imparfait, பின்னர் conditionnel: si j’avais…, je t’aiderais.'
      },
      {
        type: 'choice', focus: 'hypothese',
        text: 'Si tu ___ plus tôt, tu ne serais pas fatigué.', options: ['te couchais', 'te coucherais', 'te couches'], answer: 'te couchais', full: 'Si tu te couchais plus tôt, tu ne serais pas fatigué.',
        why: { 'te coucherais': 'si-க்குப் பின் conditionnel ஒருபோதும் வராது.', 'te couches': 'si + நிகழ்காலம் → futur உடன்; இங்கே conditionnel (serais) உள்ளது.' },
        rule: 'நிபந்தனைப் பகுதியில் imparfait (si tu te couchais), விளைவுப் பகுதியில் conditionnel (tu ne serais pas) (hypothèse).'
      },
      {
        type: 'build', focus: 'hypothese',
        ta: 'மழை பெய்யக்கூடும் என்பதால் ஒரு குடையை எடுத்துக்கொள்.',
        given: ['au cas où', 'pleuvoir', 'parapluie'],
        words: ['prends', 'un', 'parapluie', 'au', 'cas', 'où', 'il', 'pleuvrait', 'pleut', 'si'],
        answers: ['Prends un parapluie au cas où il pleuvrait.'],
        rule: '« au cas où » (…நடந்தால் என்பதற்காக, hypothèse) + conditionnel: au cas où il pleuvrait.'
      },
      {
        type: 'fix', focus: 'hypothese',
        wrong: "Si j'aurais su, je serais venu.",
        answers: ["Si j'avais su, je serais venu."],
        rule: 'நடக்காத கடந்தகாலக் கற்பனை (hypothèse): si + plus-que-parfait (j’avais su), conditionnel passé (je serais venu). « si j’aurais » ஒருபோதும் இல்லை.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Je viendrai ___ tu m'invites.", options: ['à condition que', 'à moins que', 'bien que'], answer: 'à condition que', full: "Je viendrai à condition que tu m'invites.",
        why: { 'à moins que': '« à moins que » (…இல்லாவிட்டால்) எதிர்மாறான பொருள்.', 'bien que': '« bien que » முரணுக்கு (…இருந்தாலும்).' },
        rule: '« à condition que » (…என்ற நிபந்தனையில், connecteur) + subjonctif: à condition que tu m’invites.'
      },
      {
        type: 'order', focus: 'conjugaison',
        ta: 'நான் பணக்காரனாக இருந்தால், உலகம் முழுவதும் சுற்றுவேன்.',
        words: ['si', "j'", 'étais', 'riche', 'je', 'ferais', 'le', 'tour', 'du', 'monde'],
        answers: ["Si j'étais riche, je ferais le tour du monde.", "Je ferais le tour du monde si j'étais riche."],
        rule: 'faire conditionnel-இல் ஒழுங்கற்றது (conjugaison): je ferais. être imparfait: j’étais.'
      },
      {
        type: 'combine', focus: 'hypothese',
        parts: ["Tu n'as pas révisé", 'Tu as échoué'],
        words: ['si', 'tu', 'avais', 'as', 'révisé', 'tu', 'aurais', 'réussi', 'serais'],
        answers: ['Si tu avais révisé, tu aurais réussi.', 'Tu aurais réussi si tu avais révisé.'],
        rule: 'நடக்காத கடந்த காலம் (hypothèse): si + plus-que-parfait (avais révisé), conditionnel passé (aurais réussi).'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: 'Même si il fait froid, je sors.',
        answers: ["Même s'il fait froid, je sors."],
        rule: 'si + il → s’il (élision). « même si » (…ஆனாலும், connecteur) + indicatif.'
      },
      {
        type: 'choice', focus: 'subjonctif',
        text: "J'aimerais tellement que tu ___ là.", options: ['sois', 'es', 'seras'], answer: 'sois', full: "J'aimerais tellement que tu sois là.",
        why: { es: '« es » indicatif; aimer que-க்குப் பின் subjonctif.', seras: '« seras » எதிர்காலம்.' },
        rule: 'விருப்பம் (aimer que, souhaiter que) + subjonctif: que tu sois (être).'
      }
    ]
  },
  {
    id: 11,
    final: true,
    title: { fr: 'Test final B1 : écrire ses phrases', ta: 'B1 இறுதித் தேர்வு: உங்கள் சொந்த வாக்கியங்கள்' },
    questions: [
      {
        type: 'free', focus: 'hypothese',
        ta: 'நிறைய பணம் கிடைத்தால் என்ன செய்வீர்கள்? (si + imparfait, conditionnel)',
        task: "Que feriez-vous si vous gagniez beaucoup d'argent ? Répondez avec si + imparfait et le conditionnel.",
        answers: ["Si je gagnais beaucoup d'argent, j'achèterais une maison pour mes parents.", "Si je gagnais beaucoup d'argent, je voyagerais dans le monde entier.", "Si je gagnais beaucoup d'argent, j'aiderais ma famille au Sri Lanka."],
        rule: 'கற்பனை நிபந்தனை (hypothèse): si + imparfait (je gagnais), conditionnel (j’achèterais, j’aiderais). si-க்குப் பின் conditionnel வராது.',
        example: "Si j'avais plus de temps, j'apprendrais à jouer de la guitare."
      },
      {
        type: 'reformulate', focus: 'passif',
        ta: 'இந்த வாக்கியத்தைச் செயப்பாட்டு வினையாக மாற்றுங்கள்.',
        task: 'Mettez la phrase à la voix passive.',
        base: 'Le maire a inauguré la nouvelle bibliothèque.',
        answers: ['La nouvelle bibliothèque a été inaugurée par le maire.'],
        rule: 'செயப்பாட்டு வினை (voix passive): செயப்படுபொருள் எழுவாய் ஆகிறது + a été + participe (bibliothèque → inaugurée) + par + செய்தவர்.'
      },
      {
        type: 'fix', focus: 'subjonctif',
        task: 'Corrigez la phrase.',
        wrong: 'Il faut que tu fais attention.',
        answers: ['Il faut que tu fasses attention.'],
        rule: '« il faut que » + subjonctif: faire → que tu fasses (ஒழுங்கற்றது).'
      },
      {
        type: 'transform', focus: 'relatif',
        ta: '« dont » கொண்டு இரண்டு வாக்கியங்களையும் ஒன்றாக்குங்கள்.',
        task: 'Reliez les deux phrases avec « dont ».',
        parts: ["J'ai un ami.", 'Le père de cet ami est pilote.'],
        answers: ["J'ai un ami dont le père est pilote."],
        rule: 'உடைமை (le père de cet ami) → « dont » (pronom relatif): un ami dont le père est pilote.'
      },
      {
        type: 'reformulate', focus: 'discours',
        ta: 'அயற்கூற்றாக மாற்றுங்கள்: அவள் என்னிடம் கேட்டாள்: « Tu viens ce soir ? »',
        task: "Rapportez la question au discours indirect, en commençant par « Elle m'a demandé ».",
        base: 'Tu viens ce soir ?',
        answers: ["Elle m'a demandé si je venais ce soir.", "Elle m'a demandé si je venais ce soir-là."],
        rule: 'ஆம் / இல்லை கேள்வி → demander si; கடந்தகால அறிவிப்பில் நிகழ்காலம் → imparfait (je venais); tu → je (discours indirect).'
      },
      {
        type: 'develop', focus: 'temps',
        ta: 'gérondif (en + -ant) கொண்டு விரிவாக்குங்கள்: எப்படிக் கற்றீர்கள்?',
        task: 'Développez la phrase avec un gérondif (en + -ant) qui dit comment.',
        base: "J'ai appris le français.",
        answers: ["J'ai appris le français en regardant des films.", "J'ai appris le français en parlant avec mes collègues.", "J'ai appris le français en écoutant la radio."],
        rule: 'gérondif = en + participe présent (nous-இன் அடி + -ant): regarder → en regardant, parler → en parlant. முறையைக் காட்டும் (manière).'
      },
      {
        type: 'free', focus: 'connecteur',
        ta: 'சமூக வலைத்தளங்கள் பற்றி உங்கள் கருத்தை ஒரு வாக்கியத்தில், ஒரு காரணத்துடன் சொல்லுங்கள்.',
        task: 'Donnez votre opinion sur les réseaux sociaux en une phrase, avec une justification.',
        answers: ["À mon avis, les réseaux sociaux sont utiles parce qu'ils permettent de garder le contact avec la famille.", 'Selon moi, les réseaux sociaux sont dangereux car on y passe trop de temps.', "Je pense que les réseaux sociaux sont pratiques, mais il ne faut pas en abuser."],
        rule: 'கருத்து: à mon avis, selon moi, je pense que. காரணம் (connecteur de cause): parce que, car, puisque.'
      },
      {
        type: 'fix', focus: 'hypothese',
        task: 'Corrigez la phrase.',
        wrong: 'Si tu viendrais, on serait contents.',
        answers: ['Si tu venais, on serait contents.'],
        rule: 'si-க்குப் பின் conditionnel வராது (hypothèse): si tu venais (imparfait), on serait (conditionnel).'
      },
      {
        type: 'transform', focus: 'subjonctif',
        ta: '« bien que » கொண்டு இரண்டு வாக்கியங்களையும் இணையுங்கள்.',
        task: 'Reliez les deux phrases avec « bien que ».',
        parts: ['Il est fatigué.', 'Il continue à travailler.'],
        answers: ["Bien qu'il soit fatigué, il continue à travailler.", "Il continue à travailler bien qu'il soit fatigué."],
        rule: '« bien que » (…இருந்தாலும்) + subjonctif: bien qu’il soit fatigué (être → soit). que + il → qu’il.'
      },
      {
        type: 'free', focus: 'temps',
        ta: 'நீங்கள் வருந்தும் ஒரு விஷயத்தை எழுதுங்கள் (j’aurais dû அல்லது j’aurais aimé).',
        task: "Exprimez un regret avec « j'aurais dû » ou « j'aurais aimé ».",
        answers: ["J'aurais dû apprendre le français plus tôt.", "J'aurais aimé continuer mes études.", "J'aurais dû écouter les conseils de mes parents."],
        rule: 'வருத்தம் (regret): conditionnel passé — j’aurais dû + infinitif (…செய்திருக்க வேண்டும்), j’aurais aimé + infinitif (…செய்திருக்க விரும்பினேன்).'
      },
      {
        type: 'reformulate', focus: 'pronom',
        ta: '« la clé », « à mon voisin » இரண்டுக்கும் பதிலாகப் பதிலிடுபெயர்கள் பயன்படுத்துங்கள்.',
        task: 'Remplacez « la clé » et « à mon voisin » par des pronoms.',
        base: "J'ai donné la clé à mon voisin.",
        answers: ['Je la lui ai donnée.'],
        rule: 'இரட்டைப் பதிலிடுபெயர் (pronoms): la (COD) + lui (COI) + avoir + participe. la avoir-க்கு முன் → donnée (+e, accord).'
      },
      {
        type: 'develop', focus: 'temps',
        ta: 'விரிவாக்குங்கள்: முன்பே நடந்த ஒரு காரணத்தைச் (plus-que-parfait) சேருங்கள்.',
        task: "Développez la phrase : ajoutez une cause qui s'était passée avant (plus-que-parfait).",
        base: 'Je suis arrivé en retard.',
        answers: ["Je suis arrivé en retard parce que j'avais raté le bus.", "Je suis arrivé en retard car j'avais oublié de mettre mon réveil.", "Je suis arrivé en retard parce que j'étais parti trop tard."],
        rule: 'முன்பே நடந்த காரணம் → plus-que-parfait (temps): j’avais raté, j’étais parti. parce que / car காரணத்தை இணைக்கும்.'
      },
      {
        type: 'fix', focus: 'relatif',
        task: 'Corrigez la phrase.',
        wrong: "C'est la ville que je rêve depuis longtemps.",
        answers: ["C'est la ville dont je rêve depuis longtemps."],
        rule: 'rêver DE quelque chose (ஒன்றைப் பற்றிக் கனவு காணுதல்) → « dont » (pronom relatif): la ville dont je rêve.'
      },
      {
        type: 'transform', focus: 'subjonctif',
        ta: 'நோக்கத்தைக் காட்டும் ஒரே வாக்கியமாக்குங்கள் (pour que அல்லது afin que).',
        task: 'Reliez les deux phrases pour exprimer le but (pour que / afin que).',
        parts: ["J'explique lentement.", 'Les élèves comprennent.'],
        answers: ["J'explique lentement pour que les élèves comprennent.", "J'explique lentement afin que les élèves comprennent."],
        rule: 'நோக்கம் (but), வேறு எழுவாய் → pour que / afin que + subjonctif: que les élèves comprennent.'
      },
      {
        type: 'free', focus: 'question',
        ta: 'உங்கள் வேலை கொடுப்பவரிடம் மரியாதையாக ஒரு நாள் விடுப்பு கேளுங்கள் (conditionnel).',
        task: 'Demandez poliment un jour de congé à votre employeur (conditionnel).',
        answers: ["Pourriez-vous m'accorder un jour de congé vendredi, s'il vous plaît ?", "Je voudrais savoir s'il serait possible de prendre un jour de congé lundi.", 'Serait-il possible d’avoir un jour de congé la semaine prochaine ?'],
        rule: 'மரியாதையான கோரிக்கை (question): conditionnel — Pourriez-vous… ? Serait-il possible de… ? Je voudrais…'
      }
    ]
  }
];
