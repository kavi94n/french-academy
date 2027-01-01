// Tests des modules purs des fonctions Edge (supabase/functions/_shared/*.ts), exécutés par Node
// (suppression native des types TypeScript), plus des vérifications statiques des fonctions.
// Les fonctions elles-mêmes ne sont PAS exécutées ici ; stripe-checkout, stripe-webhook et
// delete-account le sont dans scripts/test-stripe.mjs et test-delete-account.mjs, avec un faux Stripe. Run: npm run test:functions
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { corsHeaders, isAllowedOrigin, parseAllowedOrigins } from '../supabase/functions/_shared/cors.ts';
import {
  checkoutParams, isOngoing, mapStripeStatus, parseSignatureHeader, subscriptionOwner, subscriptionRow, verifyStripeSignature
} from '../supabase/functions/_shared/stripe.ts';
import { buildClaireSsml, MAX_FR_CHARS, validateVoiceRequest } from '../supabase/functions/_shared/claire-voice.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const USER = '11111111-1111-4111-8111-111111111111';

describe('CORS limité', () => {
  const allowed = parseAllowedOrigins(' https://french-academy.example/ , http://localhost:5173,*, javascript:alert(1),');

  test('liste nettoyée : « * » et valeurs invalides ignorées', () => {
    assert.deepEqual(allowed, ['https://french-academy.example', 'http://localhost:5173']);
    assert.deepEqual(parseAllowedOrigins(undefined), []);
  });

  test('origine autorisée renvoyée telle quelle, jamais « * »', () => {
    assert.equal(corsHeaders('http://localhost:5173', allowed)['Access-Control-Allow-Origin'], 'http://localhost:5173');
    assert.equal(corsHeaders('https://evil.example', allowed)['Access-Control-Allow-Origin'], undefined);
    assert.equal(corsHeaders(null, allowed)['Access-Control-Allow-Origin'], undefined);
    assert.equal(corsHeaders('http://localhost:5173', allowed).Vary, 'Origin');
    assert.equal(corsHeaders('http://localhost:5173', allowed)['Access-Control-Max-Age'], '7200', 'vérification préalable mise en cache');
    assert.equal(isAllowedOrigin('https://evil.example', allowed), false);
    assert.equal(isAllowedOrigin('https://french-academy.example', allowed), true);
  });
});

describe('CORS : adresses de prévisualisation Cloudflare Pages du projet autorisé', () => {
  const allowed = parseAllowedOrigins('https://french-academy-test.pages.dev,http://localhost:5173');
  test('prévisualisation du même projet acceptée', () => {
    assert.equal(isAllowedOrigin('https://9cd72cce.french-academy-test.pages.dev', allowed), true);
    assert.equal(corsHeaders('https://ebb22533.french-academy-test.pages.dev', allowed)['Access-Control-Allow-Origin'], 'https://ebb22533.french-academy-test.pages.dev');
  });
  test('tout le reste refusé', () => {
    for (const origin of [
      'https://9cd72cce.autre-projet.pages.dev',
      'http://9cd72cce.french-academy-test.pages.dev',
      'https://a.b.french-academy-test.pages.dev',
      'https://9cd72cce.french-academy-test.pages.dev.evil.example',
      'https://evilfrench-academy-test.pages.dev',
      'https://x.localhost:5173',
    ]) {
      assert.equal(isAllowedOrigin(origin, allowed), false, origin);
      assert.equal(corsHeaders(origin, allowed)['Access-Control-Allow-Origin'], undefined, origin);
    }
  });
});

describe('signature des webhooks Stripe', () => {
  const secret = 'whsec_test_fictif_0123456789';
  const body = JSON.stringify({ id: 'evt_1', type: 'customer.subscription.updated' });
  const now = 1_790_000_000;
  // Référence indépendante : implémentation de Node (et non celle du module testé).
  const sign = (t, payload = body, key = secret) => createHmac('sha256', key).update(`${t}.${payload}`).digest('hex');

  test('signature valide acceptée', async () => {
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${sign(now)}`, secret, now), true);
  });

  test('plusieurs v1 (rotation du secret) : une seule valide suffit', async () => {
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${'0'.repeat(64)},v1=${sign(now)}`, secret, now), true);
  });

  test('refus : corps modifié, mauvais secret, rejeu trop ancien, en-tête absent ou malformé', async () => {
    assert.equal(await verifyStripeSignature(body.replace('evt_1', 'evt_2'), `t=${now},v1=${sign(now)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${sign(now, body, 'whsec_autre')}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now - 301},v1=${sign(now - 301)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now + 301},v1=${sign(now + 301)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, null, secret, now), false);
    assert.equal(await verifyStripeSignature(body, 'v1=abc', secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now},v0=${sign(now)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${sign(now)}`, '', now), false, 'secret vide');
    const good = sign(now);
    const lastChar = good.at(-1) === '0' ? '1' : '0';
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${good.slice(0, -1)}${lastChar}`, secret, now), false, 'dernier caractère faux');
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${good.slice(0, 32)}`, secret, now), false, 'signature tronquée');
  });

  test('analyse de l’en-tête', () => {
    assert.deepEqual(parseSignatureHeader('t=12, v1=aa ,v1=bb'), { timestamp: 12, signatures: ['aa', 'bb'] });
    assert.equal(parseSignatureHeader('t=x,v1=aa'), null);
  });
});

describe('événements Stripe -> abonnements', () => {
  const prices = { price_premium: 'premium' };
  const event = (type, object) => ({ type, data: { object } });
  const sub = (overrides = {}) => ({
    id: 'sub_1', customer: 'cus_1', status: 'active', cancel_at_period_end: false,
    metadata: { user_id: USER },
    items: { data: [{ price: { id: 'price_premium' }, current_period_end: 1_790_000_000 }] },
    ...overrides
  });

  test('abonnement actif : ligne complète (fin de période lue sur l’élément, API récente)', () => {
    assert.deepEqual(subscriptionRow(sub(), prices), {
      user_id: USER, plan_id: 'premium', status: 'active',
      current_period_end: new Date(1_790_000_000 * 1000).toISOString(),
      cancel_at_period_end: false, stripe_customer_id: 'cus_1', stripe_subscription_id: 'sub_1'
    });
  });

  test('ancienne API : current_period_end sur l’abonnement', () => {
    const row = subscriptionRow(sub({ current_period_end: 1_700_000_000 }), prices);
    assert.equal(row.current_period_end, new Date(1_700_000_000 * 1000).toISOString());
  });

  test('abonnement terminé -> canceled ; statuts Stripe sans accès -> expired', () => {
    assert.equal(subscriptionRow(sub({ status: 'canceled' }), prices).status, 'canceled');
    for (const status of ['unpaid', 'incomplete', 'incomplete_expired', 'paused', 'inconnu']) {
      assert.equal(mapStripeStatus(status), 'expired', status);
    }
    assert.equal(mapStripeStatus('past_due'), 'past_due');
    assert.equal(mapStripeStatus('trialing'), 'active');
    assert.deepEqual(['canceled', 'incomplete_expired'].map(isOngoing), [false, false]);
    assert.equal(isOngoing('inconnu'), true, 'dans le doute : pas de nouvel achat');
  });

  test('ignorés : autre type, élève absent ou invalide, prix inconnu', () => {
    assert.equal(subscriptionOwner(event('customer.subscription.updated', sub())), USER);
    assert.equal(subscriptionOwner(event('invoice.paid', sub())), null);
    assert.equal(subscriptionOwner({}), null);
    for (const metadata of [{}, { user_id: "x' or 1=1" }]) {
      assert.equal(subscriptionOwner(event('customer.subscription.updated', sub({ metadata }))), null);
      assert.equal(subscriptionRow(sub({ metadata }), prices), null);
    }
    assert.equal(subscriptionRow(sub(), {}), null);
  });
});

describe('paramètres de Stripe Checkout', () => {
  test('abonnement lié à l’élève (metadata.user_id), retours vers /abonnement', () => {
    const params = checkoutParams({ priceId: 'price_premium', userId: USER, email: 'e@test.invalid', siteUrl: 'https://fa.example', customerId: null });
    assert.equal(params.get('payment_method_types[0]'), 'card', 'carte (et Apple Pay / Google Pay) seulement');
    assert.equal(params.get('payment_method_types[1]'), null);
    assert.equal(params.get('mode'), 'subscription');
    assert.equal(params.get('line_items[0][price]'), 'price_premium');
    assert.equal(params.get('subscription_data[metadata][user_id]'), USER);
    assert.equal(params.get('client_reference_id'), USER);
    assert.equal(params.get('success_url'), 'https://fa.example/abonnement?paiement=ok');
    assert.equal(params.get('cancel_url'), 'https://fa.example/abonnement?paiement=annule');
    assert.equal(params.get('customer_email'), 'e@test.invalid');
    assert.equal(params.get('customer'), null);
  });

  test('client Stripe existant réutilisé', () => {
    const params = checkoutParams({ priceId: 'p', userId: USER, email: 'e@test.invalid', siteUrl: 'https://fa.example', customerId: 'cus_9' });
    assert.equal(params.get('customer'), 'cus_9');
    assert.equal(params.get('customer_email'), null);
  });
});

describe('tuteur : module partagé et outil de comparaison (aucun appel)', () => {
  test('ai-tutor utilise le module partagé (mêmes instructions que l’évaluation)', async () => {
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /from "\.\.\/_shared\/tutor\.ts"/);
    assert.doesNotMatch(source, /function systemPrompt|function parseReply|function sanitizeHistory/);
    const { cleanReply, openingOf, parseReply, sanitizeHistory, systemPrompt } = await import('../supabase/functions/_shared/tutor.ts');
    const reply = { french: 'Ah !', tamil: '', correction: 'Je travaillais en France.', question: 'Où ?' };
    assert.equal(cleanReply(reply, 'je travaillais en france').correction, '', 'correction identique (sans accents ni ponctuation) supprimée');
    assert.equal(cleanReply({ ...reply, correction: 'J’ai acheté du pain.' }, "j'ai acheté le pain").correction, 'J’ai acheté du pain.', 'vraie correction gardée');
    assert.match(systemPrompt('A1', null), /no question in it/);
    assert.deepEqual(cleanReply({ french: 'Enchantée, Kumar ! Tu as bien dit ton prénom. Tu habites où ?', tamil: '', correction: '', question: 'Tu habites où, Kumar ? Dis : « J’habite à … »' }, 'Je m’appelle Kumar.').french,
      'Enchantée, Kumar ! Tu as bien dit ton prénom.', 'question jamais posée deux fois');
    assert.equal(cleanReply({ french: 'Paris, c’est beau ! Moi, j’habite à Lyon.', tamil: '', correction: '', question: 'Tu es étudiante ?' }, 'x').french,
      'Paris, c’est beau ! Moi, j’habite à Lyon.', 'phrase sans question gardée');
    assert.equal(cleanReply({ french: 'Lyon est belle, n’est-ce pas ?', tamil: '', correction: '', question: 'Tu es médecin ?' }, 'x').french,
      'Lyon est belle, n’est-ce pas ?', 'autre question gardée (pas un doublon)');
    assert.match(systemPrompt('A1', null), /never French, never English/);
    assert.match(systemPrompt('A2', 'Les pronoms'), /CEFR level is A2\. The lesson topic is: "Les pronoms"\. Stay on this topic\./);
    const prompt = systemPrompt('A1', null);
    assert.match(prompt, /written in Tamil, in Tamil script/);
    assert.match(prompt, /ASK: <your one question, French only>$/, 'la question en français vient en dernier');
    assert.match(prompt, /never a translation of your question/);
    for (const situation of ['cannot build a sentence', 'One-word or very short answer', 'Long answer', 'in Tamil or English', 'does not understand', 'asks you to repeat', 'something harder', 'Several mistakes']) {
      assert.ok(prompt.includes(situation), `situation prévue : ${situation}`);
    }
    assert.match(systemPrompt('A1', null, 'Comment tu t’appelles ?'), /You opened the conversation by saying: «Comment tu t’appelles \?»/);
    assert.doesNotMatch(prompt, /You opened the conversation/);
    assert.equal(openingOf([{ role: 'assistant', content: 'Bonjour ! Et toi, comment tu t’appelles ?' }, { role: 'user', content: 'Priya' }]), 'Bonjour ! Et toi, comment tu t’appelles ?');
    assert.equal(openingOf([{ role: 'user', content: 'Salut' }]), null, 'pas d’accueil');
    assert.equal(openingOf([{ role: 'assistant', content: 'x'.repeat(301) }, { role: 'user', content: 'y' }]), null, 'accueil trop long refusé');
    assert.equal(openingOf([{ role: 'assistant', content: 'a «b» <c>' }]), 'a b c', 'guillemets et balises retirés');
    assert.deepEqual(parseReply('FR: Bonjour !\nTA: வணக்கம்'), { french: 'Bonjour !', tamil: 'வணக்கம்', correction: '', question: '' });
    assert.deepEqual(parseReply('FR: Tu as bien commencé. On dit : « Je suis allé au marché. »\nFIX: Je suis allé au marché.\nTA: «être» உடன் வரும்.\nASK: Qu’est-ce que tu as acheté ?'),
      { french: 'Tu as bien commencé. On dit : « Je suis allé au marché. »', tamil: '«être» உடன் வரும்.', correction: 'Je suis allé au marché.', question: 'Qu’est-ce que tu as acheté ?' });
    assert.deepEqual(parseReply('FR: Presque !\nTA: « du » வேண்டும்.\nSAY: « து » வேண்டும்.\nASK: Et toi ?'),
      { french: 'Presque !', tamil: '« du » வேண்டும்.', correction: '', question: 'Et toi ?', tamilSpoken: '« து » வேண்டும்.' }, 'SAY : explication à lire, mots français en écriture tamoule');
    assert.equal(parseReply('FR: A.\nTA: « du » வேண்டும்.\nSAY: « du » வேண்டும்.\nASK: B ?').tamilSpoken, undefined, 'SAY avec des lettres latines : ignoré (la voix lit TA)');
    assert.match(systemPrompt('A1', null), /SAY:/);
    assert.deepEqual(parseReply('ASK: Et toi ?'), { french: '', tamil: '', correction: '', question: 'Et toi ?' });
    assert.deepEqual(parseReply('Bonjour'), { french: 'Bonjour', tamil: '', correction: '', question: '' });
    const source2 = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source2, /timeout: 15_000/, 'délai serveur plus court que celui de la page (20 s)');
    assert.match(source2, /systemPrompt\(level, topic, opening, scenario\)/);
    assert.match(source2, /!reply\.french && !reply\.question/, 'jamais de réponse vide');
    assert.match(source2, /cleanReply\(parseReply\(text\), messages\[messages\.length - 1\]\.content\)/);
    assert.equal(sanitizeHistory([{ role: 'assistant', content: 'x' }]), null);
    assert.deepEqual(sanitizeHistory([{ role: 'assistant', content: 'x' }, { role: 'user', content: 'y' }]), [{ role: 'user', content: 'y' }]);
  });

  test('streaming : réaction française envoyée dès que sa ligne est écrite, sans question', async () => {
    const { earlyFrench, frenchAfter } = await import('../supabase/functions/_shared/tutor.ts');
    assert.equal(earlyFrench('FR: Super, Kavi'), null, 'ligne FR pas finie');
    assert.equal(earlyFrench('FR: Super, Kavi ! Tu as bien'), 'Super, Kavi !', 'première phrase finie : Claire commence sans attendre la ligne entière');
    assert.equal(earlyFrench('FR: Super, Kavi !'), null, 'phrase peut-être pas finie (pas encore d’espace après)');
    assert.equal(earlyFrench('FR: A. Tu viens ? B.\nASK: x'), 'A.', 'jamais de phrase après la question');
    assert.equal(earlyFrench('FR: Super, Kavi ! Tu as bien parlé.\nASK:'), 'Super, Kavi ! Tu as bien parlé.');
    assert.equal(earlyFrench('FR: Lyon est belle. Tu connais ?\nTA: x'), 'Lyon est belle.', 'question gardée pour la fin');
    assert.equal(earlyFrench('FR: Tu connais Lyon ?\nASK: x'), null, 'rien à dire avant la question');
    assert.equal(frenchAfter('Lyon est belle.', 'Lyon est belle. Tu connais ?'), 'Tu connais ?');
    assert.equal(frenchAfter('Lyon est belle.', 'Lyon est belle.'), '');
    assert.equal(frenchAfter('', 'Bonjour !'), 'Bonjour !');
    assert.equal(frenchAfter('A.', 'B. A.'), '', 'jamais répété');
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /body\.stream === true/);
    assert.match(source, /text\/event-stream/);
    assert.match(source, /rpc\("consume_tutor_message"\)[\s\S]*if \(body\.stream === true\)/, 'quota vérifié avant le streaming');
    assert.match(source, /frenchAfter\(early, reply\.french\)/);
  });

  test('analyse d’une phrase libre et correction d’un texte : demandes bornées, réponses nettoyées', async () => {
    const c = await import('../supabase/functions/_shared/checker.ts');
    assert.deepEqual(c.validateCheck({ level: 'A1', task: 'Présentez-vous.', answer: ' Je  suis Kavi. ', models: ['Je m’appelle Kavi.'] }),
      { level: 'A1', task: 'Présentez-vous.', given: [], models: ['Je m’appelle Kavi.'], answer: 'Je suis Kavi.' });
    assert.equal(c.validateCheck({ task: 'x', answer: 'a'.repeat(c.MAX_ANSWER_CHARS + 1) }), null, 'réponse trop longue');
    assert.equal(c.validateCheck({ answer: 'Bonjour' }), null, 'consigne obligatoire');
    assert.equal(c.validateCheck({ task: 'x', answer: 'y', level: 'C2' }).level, 'A1');
    assert.equal(c.validateWrite({ task: 'x', text: 'a'.repeat(c.MAX_TEXT_CHARS + 1) }), null, 'texte trop long');
    assert.equal(c.validateWrite({ task: 'Décrivez votre famille.', text: 'Ma famille est grande.\nJ’ai deux frères.', minWords: 30 }).minWords, 30);
    assert.deepEqual(c.extractJson('```json\n{"correct": true}\n```'), { correct: true });
    assert.equal(c.extractJson('pas de json'), null);
    const ok = c.cleanCheck({ correct: true, corrected: 'Je suis Kavi.', errors: [], example: 'Je suis Léa.' }, 'Je suis Kavi.');
    assert.equal(ok.correct, true);
    const accent = c.cleanCheck({ correct: true, errors: [{ type: 'orthographe', wrong: 'ecole', right: 'école', ta: 'அக்சென்ட் (accent) தேவை.' }] }, 'Je vais a l ecole');
    assert.equal(accent.correct, true, 'un accent oublié ne rend pas la phrase fausse');
    const wrong = c.cleanCheck({ correct: true, errors: [{ type: 'bizarre', wrong: 'à le', right: 'au', ta: 'à + le = au (contraction).' }] }, 'Je vais à le marché.');
    assert.equal(wrong.correct, false, 'une erreur de grammaire signalée l’emporte');
    assert.equal(wrong.errors[0].type, 'autre', 'type inconnu remplacé');
    assert.equal(wrong.corrected, 'Je vais à le marché.', 'sans correction proposée : la phrase de l’élève');
    assert.equal(c.cleanCheck({ errors: [] }, 'x'), null, 'réponse du modèle invalide');
    const w = c.cleanWrite({ corrected: 'Bonjour.', errors: [{ type: 'accord', original: 'grand', correction: 'grande', ta: 'பெண்பால் (féminin).' }, { type: 'x', ta: 'sans original' }],
      criteria: [{ id: 'grammaire', score: 9 }, { id: 'lexique', score: 3, ta: 'நன்று' }], improvements: [{ fr: 'Cordialement', ta: 'முறையான முடிவு' }] });
    assert.equal(w.errors.length, 1, 'erreur sans citation du texte : ignorée');
    assert.deepEqual(w.criteria.map((x) => x.id), ['consigne', 'coherence', 'lexique', 'grammaire', 'orthographe']);
    assert.equal(w.criteria.find((x) => x.id === 'grammaire').score, 5, 'note bornée à 5');
    assert.equal(w.score, 8, 'note indicative sur 25 = somme des critères');
    assert.match(c.checkSystemPrompt('A2'), /Tamil script/);
    assert.match(c.writeSystemPrompt('B1'), /exactly 5 criteria/);
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /body\.mode === "check" \|\| body\.mode === "write"/);
    assert.ok(source.indexOf('consume_tutor_message', source.indexOf('body.mode === "check"')) < source.indexOf('anthropic.beta.messages.create', source.indexOf('body.mode === "check"')), 'quota vérifié avant l’appel au modèle');
  });

  test('correction d’une phrase : JSON validé, pas d’erreur inventée, message de secours', async () => {
    const c = await import('../supabase/functions/_shared/correction.ts');
    assert.deepEqual(c.validateCorrection({ level: 'A2', sentence: ' Je  suis allé au travail avec le voiture ' }),
      { level: 'A2', sentence: 'Je suis allé au travail avec le voiture' });
    assert.equal(c.validateCorrection({ level: 'A1' }), null, 'phrase obligatoire');
    assert.equal(c.validateCorrection({ sentence: 'x'.repeat(1001) }), null, 'phrase trop longue');
    assert.equal(c.validateCorrection({ sentence: 'Bonjour', level: 'C2' }).level, 'A1', 'niveau inconnu remplacé par A1');
    const wrong = c.cleanCorrection({ has_error: true, original: 'x', corrected: 'Je suis allé au travail avec la voiture',
      explanation_ta: '« voiture » est féminin (la).', example_fr: 'La voiture est rouge.',
      reply_fr: 'On dit « la voiture ». Et toi, comment tu vas au travail ?' }, 'Je suis allé au travail avec le voiture');
    assert.equal(wrong.has_error, true);
    assert.equal(wrong.corrected, 'Je suis allé au travail avec la voiture');
    assert.equal(wrong.explanation_ta, '« voiture » est féminin (la).');
    assert.deepEqual(c.cleanCorrection({ has_error: false, corrected: 'importe quoi', explanation_ta: 'x', example_fr: 'y', reply_fr: 'Bien ! Et toi ?' }, 'Je suis content.'),
      { has_error: false, original: 'Je suis content.', corrected: 'Je suis content.', explanation_ta: '', example_fr: '', reply_fr: 'Bien ! Et toi ?' },
      'phrase correcte : aucune erreur inventée');
    assert.equal(c.cleanCorrection({ has_error: true, corrected: 'Je suis content.', explanation_ta: 'x', example_fr: 'y', reply_fr: 'z' }, 'Je suis content.'), null, 'correction identique : invalide');
    assert.equal(c.cleanCorrection({ has_error: true, corrected: 'Je suis allé au marché.', explanation_ta: 'x', example_fr: 'y', reply_fr: 'z' }, 'je suis alle au marche'), null, 'identique sans accents ni ponctuation');
    assert.equal(c.cleanCorrection({ has_error: true, corrected: 'La voiture est rouge.', explanation_ta: '', example_fr: 'x', reply_fr: 'y' }, 'Le voiture'), null, 'explication tamoule obligatoire');
    assert.equal(c.cleanCorrection({ has_error: true, corrected: 'La voiture est rouge.', explanation_ta: 'x', example_fr: '', reply_fr: 'y' }, 'Le voiture'), null, 'exemple français obligatoire');
    assert.equal(c.cleanCorrection({ has_error: true, corrected: 'La voiture est rouge.', explanation_ta: 'x', example_fr: 'y' }, 'Le voiture'), null, 'réponse sans question : invalide');
    assert.equal(c.cleanCorrection(null, 'x'), null, 'JSON absent : invalide');
    assert.equal(c.fallbackCorrection('Bonjour').has_error, false, 'secours : pas d’erreur inventée');
    assert.match(c.fallbackCorrection('Bonjour').reply_fr, /répéter/);
    assert.match(c.correctionSystemPrompt('A1'), /ONE JSON object only/);
    assert.match(c.correctionSystemPrompt('A1'), /Never invent an error/);
    assert.match(c.correctionSystemPrompt('A1'), /Tamil script/);
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /body\.mode === "correct"/);
    assert.match(source, /attempt < 2/, 'un seul nouvel essai');
    assert.match(source, /fallbackCorrection\(payload\.sentence\)/, 'message de secours après le second échec');
    assert.ok(source.indexOf('consume_tutor_message', source.indexOf('body.mode === "correct"')) < source.indexOf('correctionRequest'), 'quota vérifié avant l’appel au modèle');
  });

  test('explications tamoules pré-écrites : règles relisibles et correspondance avec la phrase', async () => {
    const c = await import('../supabase/functions/_shared/correction.ts');
    const data = JSON.parse(read('supabase/functions/_shared/tamil-explanations.json'));
    assert.ok(data.rules.length >= 10, 'jeu de règles de départ');
    for (const rule of data.rules) {
      assert.ok(rule.wrong && rule.right && rule.explanation_ta && rule.example_fr, JSON.stringify(rule));
      assert.match(rule.explanation_ta, /[\u0B80-\u0BFF]/, `explication en écriture tamoule : ${rule.wrong}`);
    }
    const hit = c.matchExplanation(data.rules, 'Je suis allé au travail hier avec le voiture', 'Je suis allé au travail hier avec la voiture');
    assert.equal(hit.example_fr, 'La voiture est rouge.');
    assert.match(hit.explanation_ta, /voiture/);
    assert.match(c.matchExplanation(data.rules, 'Je ai faim.', 'J’ai faim.').explanation_ta, /[\u0B80-\u0BFF]/);
    assert.match(c.matchExplanation(data.rules, 'elle est content', 'elle est contente').explanation_ta, /[\u0B80-\u0BFF]/, 'sans accents ni casse');
    assert.equal(c.matchExplanation(data.rules, 'Je suis content.', 'Je suis content.'), null, 'aucune règle : on garde le modèle');
    assert.equal(c.matchExplanation(data.rules, 'Je suis allé au marché.', 'Je suis allé au marché.'), null, 'pas de mot faux : pas de règle');
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /tamil-explanations\.json/);
    assert.match(source, /matchExplanation\(tamilExplanations\.rules/);
  });

  test('simulations orales : rôle choisi dans une liste fermée', async () => {
    const { SCENARIOS, systemPrompt } = await import('../supabase/functions/_shared/tutor.ts');
    assert.deepEqual(Object.keys(SCENARIOS).sort(), ['administration', 'aeroport', 'entretien', 'gare', 'medecin', 'prefecture', 'quotidien', 'restaurant', 'travail']);
    assert.match(systemPrompt('A2', null, null, 'gare'), /ROLE PLAY: you play a ticket agent/);
    assert.doesNotMatch(systemPrompt('A2', null, null, 'inconnu'), /ROLE PLAY/);
    assert.doesNotMatch(systemPrompt('A2', null), /ROLE PLAY/);
    assert.match(read('supabase/functions/ai-tutor/index.ts'), /Object\.hasOwn\(SCENARIOS, body\.scenario\)/);
    const { SITUATIONS } = await import('../src/data/situations.js');
    assert.deepEqual(SITUATIONS.map((x) => x.id).sort(), Object.keys(SCENARIOS).sort(), 'mêmes situations côté site et côté serveur');
    for (const x of SITUATIONS) {
      assert.match(x.ta, /[\u0B80-\u0BFF]/);
      assert.match(x.opening, /[.?!]$/);
    }
  });

  test('le site peut jouer la voix de Claire (MP3 en blob:) et le son de réveil (data:)', () => {
    const csp = read('public/_headers').match(/Content-Security-Policy: (.*)/)[1];
    const media = csp.split(';').map((d) => d.trim()).find((d) => d.startsWith('media-src'));
    assert.deepEqual(media.split(/\s+/).slice(1).sort(), ["'self'", 'blob:', 'data:']);
    assert.match(csp, /connect-src 'self' https:\/\/\*\.supabase\.co;/, 'rien d’autre n’est ouvert');
  });

  test('budget : pire cas = max_tokens atteint à chaque appel ; exécution refusée sans toutes les conditions', async () => {
    const { estimateTokens, executionRefusals, planBudget, worstCaseUsd } = await import('./tutor-eval.mjs');
    assert.ok(estimateTokens('வணக்கம்') > estimateTokens('bonjour'), 'le tamoul compte plus de jetons');
    assert.equal(worstCaseUsd('claude-opus-5-5', 1000), (1000 * 4 + 4096 * 20) / 1e6);
    const scenarios = JSON.parse(read('evals/tutor-scenarios.json')).scenarios;
    assert.equal(scenarios.length, 30);
    const { selection } = await import('./tutor-eval.mjs');
    const chosen = selection(['--models=haiku', '--only=P-'], scenarios);
    assert.deepEqual(chosen.models, ['claude-haiku-5-5']);
    assert.equal(chosen.scenarios.length, 10, 'les 10 situations de la mission');
    assert.ok(chosen.scenarios.every((s) => s.opening && s.situation));
    assert.ok(planBudget(chosen.scenarios, chosen.models).worstTotalUsd < 0.2, 'Haiku seul : quelques centimes au pire');
    assert.deepEqual([...new Set(scenarios.map((s) => s.level))], ['A1', 'A2', 'B1', 'B2']);
    const plan = planBudget(scenarios);
    assert.ok(plan.worstTotalUsd < 5, `pire cas ${plan.worstTotalUsd}`);
    const env = { ANTHROPIC_API_KEY: 'sk-ant-cle-fictive' };
    assert.equal(executionRefusals({ args: [], env, plan }).length > 0, true, 'simulation par défaut');
    assert.equal(executionRefusals({ args: ['--execute', '--max-usd=5'], env, plan }).some((r) => r.includes('authorized-by')), true);
    assert.equal(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=0.5'], env, plan }).some((r) => r.includes('pire cas')), true);
    assert.equal(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=50'], env, plan }).some((r) => r.includes('20 $')), true);
    assert.equal(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=5'], env: {}, plan }).some((r) => r.includes('ANTHROPIC_API_KEY')), true);
    assert.deepEqual(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=5'], env, plan }), []);
  });
});

describe('scénarios de coût du tuteur (scripts/cost-scenarios.mjs, théoriques)', () => {
  test('formule : entrée × prix + sortie × prix, cache seulement pour Opus', async () => {
    const { messageCost } = await import('./cost-scenarios.mjs');
    assert.equal(messageCost('claude-opus-5-5', { input: 1500, output: 300 }), 0.012);
    assert.equal(messageCost('claude-haiku-5-5', { input: 1500, output: 300 }), 0.0003);
    assert.equal(messageCost('claude-opus-5-5', { input: 1000, output: 0, cachedShare: 0.5 }), (500 * 4 + 500 * 0.2) / 1e6);
    assert.equal(messageCost('claude-haiku-5-5', { input: 1000, output: 0, cachedShare: 0.5 }), 1000 * 0.1 / 1e6);
  });
});

describe('voix de Claire (Azure) : demande et SSML', () => {
  test('demande validée : français obligatoire et court, balises et emojis retirés', () => {
    assert.deepEqual(validateVoiceRequest({ fr: '  Bonjour <b>Arun</b> ! 👋 ', ta: 'வணக்கம்' }), { fr: 'Bonjour Arun !', ta: 'வணக்கம்' });
    assert.deepEqual(validateVoiceRequest({ fr: 'Salut' }), { fr: 'Salut', ta: '' });
    assert.equal(validateVoiceRequest({ fr: '' }), null);
    assert.deepEqual(validateVoiceRequest({ ta: 'வணக்கம்' }), { fr: '', ta: 'வணக்கம்' }, 'note tamoule seule (préparée en parallèle)');
    assert.equal(validateVoiceRequest({ fr: '', ta: '  ' }), null, 'aucun texte refusé');
    assert.equal(validateVoiceRequest({ fr: 'a'.repeat(MAX_FR_CHARS + 1) }), null, 'texte trop long refusé');
    assert.equal(validateVoiceRequest(null), null);
  });

  test('SSML : français (voix française, un peu ralenti) puis tamoul (voix tamoule), caractères échappés', () => {
    const ssml = buildClaireSsml({ fr: 'Tom & Léa : « ok » <3', ta: 'நன்று' });
    assert.match(ssml, /<voice name="fr-FR-DeniseNeural"><prosody rate="-8%">Tom &amp; Léa : « ok » &lt;3<\/prosody><\/voice>/);
    assert.match(ssml, /<voice name="ta-IN-PallaviNeural"><break time="400ms"\/>நன்று<\/voice>/);
    assert.ok(ssml.indexOf('fr-FR') < ssml.indexOf('ta-IN'), 'le français d’abord');
    assert.doesNotMatch(buildClaireSsml({ fr: 'Bonjour', ta: '' }), /ta-IN/, 'sans note tamoule, pas de voix tamoule');
    const mixed = buildClaireSsml({ fr: '', ta: 'நேற்று நடந்ததற்கு « j’ai acheté » என்று சொல்ல வேண்டும்.' });
    assert.match(mixed, /<voice name="ta-IN-PallaviNeural">நேற்று நடந்ததற்கு « j’ai acheté » என்று சொல்ல வேண்டும்.<\/voice><\/speak>$/, 'explication tamoule : une seule voix, même pour les mots français cités');
    assert.doesNotMatch(mixed, /Denise/, 'pas de changement de voix au milieu de l’explication');
    assert.doesNotMatch(buildClaireSsml({ fr: '', ta: 'Pour une action passée, on utilise le passé composé.' }), /ta-IN/, 'explication écrite en français : jamais lue par la voix tamoule');
    const one = buildClaireSsml({ fr: 'Super !', ta: '« j’ai acheté » என்று சொல்லுங்கள்.' }, { frVoice: 'fr-FR-VivienneMultilingualNeural', taVoice: 'fr-FR-VivienneMultilingualNeural' });
    assert.equal((one.match(/<voice /g) ?? []).length, 1, 'une seule voix pour le français et le tamoul');
    assert.match(one, /<lang xml:lang="fr-FR"><prosody rate="-8%">Super !<\/prosody><\/lang><break time="400ms"\/><lang xml:lang="fr-FR"><prosody rate="-8%">« j’ai acheté »<\/prosody><\/lang><lang xml:lang="ta-IN">என்று சொல்லுங்கள்.<\/lang>/);
    assert.match(read('supabase/functions/claire-voice/index.ts'), /ONE_VOICE \|\| Deno\.env\.get\("CLAIRE_FR_VOICE"\)/, 'CLAIRE_VOICE prime sur les deux voix');
    const tamilOnly = buildClaireSsml({ fr: '', ta: 'நன்று' });
    assert.doesNotMatch(tamilOnly, /fr-FR-Denise/, 'note tamoule seule : pas de voix française');
    assert.doesNotMatch(tamilOnly, /break/, 'note tamoule seule : pas de pause au début');
  });

  test('fonction claire-voice : élève connecté, formule avec professeur, clé Azure côté serveur seulement', () => {
    const source = read('supabase/functions/claire-voice/index.ts');
    assert.ok(source.includes('supabase.auth.getUser()'));
    assert.ok(source.includes('rpc("my_entitlements")') && source.includes('tutor_daily_limit > 0'));
    assert.ok(source.includes('Deno.env.get("AZURE_SPEECH_KEY")'));
    assert.ok(source.includes('return json({ error: "voice_disabled" }, 503)'), 'sans clé : désactivée');
    assert.ok(source.includes('validateVoiceRequest(body)'));
    assert.doesNotMatch(source, /console\.log\([^)]*request\.(fr|ta)\b(?!\.length)/, 'aucun texte d’élève dans les journaux');
  });
});

describe('vérifications statiques des fonctions Edge', () => {
  const functions = ['ai-tutor', 'delete-account', 'stripe-checkout', 'stripe-portal', 'stripe-webhook'];

  test('aucune fonction n’autorise toutes les origines (CORS « * »)', () => {
    for (const name of functions) assert.doesNotMatch(read(`supabase/functions/${name}/index.ts`), /Allow-Origin["']?\s*:\s*["']\*/, name);
  });

  test('webhook : corps brut lu avant JSON.parse, signature vérifiée avant toute écriture, état relu chez Stripe', () => {
    const source = read('supabase/functions/stripe-webhook/index.ts');
    const order = ['req.text()', 'verifyStripeSignature(', 'JSON.parse(rawBody)', 'currentSubscriptions(stripe', '.insert(row)', '.update(row)'];
    const positions = order.map((needle) => source.indexOf(needle));
    assert.ok(positions.every((p) => p >= 0), `éléments manquants : ${order.filter((_, i) => positions[i] < 0)}`);
    assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'ordre incorrect');
    assert.doesNotMatch(source, /req\.json\(\)/);
  });

  test('sans clés : les fonctions de paiement répondent « désactivé » (503)', () => {
    for (const name of ['stripe-checkout', 'stripe-portal', 'stripe-webhook']) {
      assert.match(read(`supabase/functions/${name}/index.ts`), /payments[ _]disabled["'][^\n]*503/, name);
    }
  });

  test('webhook sans vérification JWT déclarée dans config.toml (authentifié par signature)', () => {
    assert.match(read('supabase/config.toml'), /\[functions\.stripe-webhook\]\s*\nverify_jwt = false/);
  });

  test('tuteur : limite par formule côté serveur (consume_tutor_message), plus de TUTOR_DAILY_LIMIT', () => {
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /rpc\("consume_tutor_message"\)/);
    assert.doesNotMatch(source, /TUTOR_DAILY_LIMIT|increment_tutor_usage/);
  });

  test('tuteur : Haiku 5.5 par défaut (décision du 1er décembre), Opus 5.5 en option, repli serveur seulement pour Opus', () => {
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.ok(source.includes('const ALLOWED_MODELS = ["claude-opus-5-5", "claude-haiku-5-5"];'));
    assert.ok(source.includes(': "claude-haiku-5-5";'), 'Haiku 5.5 par défaut');
    assert.match(source, /MODEL === "claude-opus-5-5"\s+\? \{ betas: \["server-side-fallback-2026-07-01"\], fallbacks: "default"/);
    assert.ok(source.includes('model: MODEL,'));
    assert.doesNotMatch(source, /model: "claude-/, 'aucun modèle codé en dur dans la requête');
  });

  test('le site ne contient aucune clé secrète ni la clé service_role', () => {
    const files = [];
    const walk = (dir) => {
      for (const entry of readdirSync(dir)) {
        const path = join(dir, entry);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(jsx?|json|css|html)$/.test(entry)) files.push(path);
      }
    };
    walk(fileURLToPath(new URL('../src', import.meta.url)));
    assert.ok(files.length > 50, 'fichiers du site trouvés');
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      assert.doesNotMatch(source, /sk_(live|test)_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|sb_secret_|SERVICE_ROLE_KEY|sk-ant-/, file);
    }
  });
});
