import { describe, expect, it } from 'vitest';
import { ALL_TENSES, conjugate, getVerb, searchVerbs, TENSES, VERB_LIST, verbBadges } from './conjugate';
import { IRREGULAR } from '../data/conjugation/irregular';

const forms = (id, tense, options) => conjugate(getVerb(id), tense, options).map((row) => row.text);

describe('conjugueur : présent', () => {
  it.each([
    ['parler', ['je parle', 'tu parles', 'il / elle parle', 'nous parlons', 'vous parlez', 'ils / elles parlent']],
    ['aimer', ["j'aime", 'tu aimes', 'il / elle aime', 'nous aimons', 'vous aimez', 'ils / elles aiment']],
    ['manger', ['je mange', 'tu manges', 'il / elle mange', 'nous mangeons', 'vous mangez', 'ils / elles mangent']],
    ['commencer', ['je commence', 'tu commences', 'il / elle commence', 'nous commençons', 'vous commencez', 'ils / elles commencent']],
    ['acheter', ["j'achète", 'tu achètes', 'il / elle achète', 'nous achetons', 'vous achetez', 'ils / elles achètent']],
    ['préférer', ['je préfère', 'tu préfères', 'il / elle préfère', 'nous préférons', 'vous préférez', 'ils / elles préfèrent']],
    ['payer', ['je paie', 'tu paies', 'il / elle paie', 'nous payons', 'vous payez', 'ils / elles paient']],
    ['appeler', ["j'appelle", 'tu appelles', 'il / elle appelle', 'nous appelons', 'vous appelez', 'ils / elles appellent']],
    ['finir', ['je finis', 'tu finis', 'il / elle finit', 'nous finissons', 'vous finissez', 'ils / elles finissent']],
    ['attendre', ["j'attends", 'tu attends', 'il / elle attend', 'nous attendons', 'vous attendez', 'ils / elles attendent']],
    ['être', ['je suis', 'tu es', 'il / elle est', 'nous sommes', 'vous êtes', 'ils / elles sont']],
    ['avoir', ["j'ai", 'tu as', 'il / elle a', 'nous avons', 'vous avez', 'ils / elles ont']],
    ['aller', ['je vais', 'tu vas', 'il / elle va', 'nous allons', 'vous allez', 'ils / elles vont']],
    ['faire', ['je fais', 'tu fais', 'il / elle fait', 'nous faisons', 'vous faites', 'ils / elles font']],
    ['se lever', ['je me lève', 'tu te lèves', 'il / elle se lève', 'nous nous levons', 'vous vous levez', 'ils / elles se lèvent']],
    ["s'appeler", ["je m'appelle", "tu t'appelles", "il / elle s'appelle", 'nous nous appelons', 'vous vous appelez', "ils / elles s'appellent"]]
  ])('%s', (id, expected) => {
    expect(forms(id, 'present')).toEqual(expected);
  });
});

describe('conjugueur : autres temps A1', () => {
  it('impératif : -er sans s, irréguliers, pronominaux, absent pour pouvoir', () => {
    expect(forms('parler', 'imperative')).toEqual(['parle', 'parlons', 'parlez']);
    expect(forms('finir', 'imperative')).toEqual(['finis', 'finissons', 'finissez']);
    expect(forms('être', 'imperative')).toEqual(['sois', 'soyons', 'soyez']);
    expect(forms('avoir', 'imperative')).toEqual(['aie', 'ayons', 'ayez']);
    expect(forms('aller', 'imperative')).toEqual(['va', 'allons', 'allez']);
    expect(forms('se lever', 'imperative')).toEqual(['lève-toi', 'levons-nous', 'levez-vous']);
    expect(conjugate(getVerb('pouvoir'), 'imperative')).toBeNull();
  });

  it('futur proche, y compris pronominal', () => {
    expect(forms('parler', 'futurProche')[0]).toBe('je vais parler');
    expect(forms("s'appeler", 'futurProche')[0]).toBe("je vais m'appeler");
    expect(forms('se lever', 'futurProche')[3]).toBe('nous allons nous lever');
  });

  it('passé composé : avoir, être avec accord, pronominal', () => {
    expect(forms('parler', 'passeCompose')[0]).toBe("j'ai parlé");
    expect(forms('prendre', 'passeCompose')[2]).toBe('il / elle a pris');
    expect(forms('aller', 'passeCompose')).toEqual([
      'je suis allé(e)', 'tu es allé(e)', 'il / elle est allé(e)', 'nous sommes allé(e)s', 'vous êtes allé(e)(s)', 'ils / elles sont allé(e)s'
    ]);
    expect(forms('se lever', 'passeCompose')[1]).toBe("tu t'es levé(e)");
    expect(conjugate(getVerb('aller'), 'passeCompose')[4].accept).toEqual([
      'vous êtes allé', 'vous êtes allée', 'vous êtes allés', 'vous êtes allées'
    ]);
  });

  it('forme négative, avec élision de ne', () => {
    expect(forms('aimer', 'present', { negative: true })[0]).toBe("je n'aime pas");
    expect(forms('parler', 'present', { negative: true })[3]).toBe('nous ne parlons pas');
    expect(forms('se lever', 'present', { negative: true })[0]).toBe('je ne me lève pas');
    expect(forms("s'habiller", 'present', { negative: true })[1]).toBe("tu ne t'habilles pas");
    expect(forms('parler', 'passeCompose', { negative: true })[0]).toBe("je n'ai pas parlé");
    expect(forms('aller', 'passeCompose', { negative: true })[0]).toBe('je ne suis pas allé(e)');
    expect(forms('parler', 'futurProche', { negative: true })[3]).toBe("nous n'allons pas parler");
    expect(forms('se lever', 'imperative', { negative: true })[0]).toBe('ne te lève pas');
    expect(forms('aimer', 'imperative', { negative: true })[0]).toBe("n'aime pas");
  });
});

describe('liste et recherche', () => {
  it('plus de 100 verbes, identifiants uniques, sens tamoul partout, tous les irréguliers renseignés', () => {
    expect(VERB_LIST.length).toBeGreaterThanOrEqual(100);
    expect(new Set(VERB_LIST.map((verb) => verb.id)).size).toBe(VERB_LIST.length);
    for (const verb of VERB_LIST) {
      expect(verb.ta).toMatch(/[\u0B80-\u0BFF]/);
      if (verb.type === 'irr') {
        expect(IRREGULAR[verb.inf]?.present).toHaveLength(6);
        expect(IRREGULAR[verb.inf].pp).toBeTruthy();
      }
      for (const tense of TENSES) {
        const rows = conjugate(verb, tense);
        if (rows) rows.forEach((row) => expect(row.text).not.toMatch(/undefined|\s{2}/));
      }
    }
  });

  it('retrouve un verbe par sa forme conjuguée, son début ou son sens tamoul', () => {
    expect(searchVerbs('suis').map((verb) => verb.id)).toEqual(['être', 'suivre']);
    expect(searchVerbs('mang').map((verb) => verb.id)).toEqual(['manger']);
    expect(searchVerbs('பேசு').map((verb) => verb.id)).toContain('parler');
    expect(searchVerbs('xyz')).toEqual([]);
  });

  it('badges : groupe, irrégularité, auxiliaire', () => {
    expect(verbBadges(getVerb('finir'))).toMatchObject({ group: 2, irregular: false, etre: false });
    expect(verbBadges(getVerb('aller'))).toMatchObject({ group: 3, irregular: true, etre: true });
    expect(verbBadges(getVerb('manger')).irregular).toBe(true); // nous mangeons
  });
});

describe('conjugueur : temps A2 et B1', () => {
  it('imparfait : radical de nous, ge / ç devant i', () => {
    expect(forms('parler', 'imparfait')).toEqual(['je parlais', 'tu parlais', 'il / elle parlait', 'nous parlions', 'vous parliez', 'ils / elles parlaient']);
    expect(forms('manger', 'imparfait')[0]).toBe('je mangeais');
    expect(forms('manger', 'imparfait')[3]).toBe('nous mangions');
    expect(forms('commencer', 'imparfait')[3]).toBe('nous commencions');
    expect(forms('être', 'imparfait')[0]).toBe("j'étais");
    expect(forms('étudier', 'imparfait')[3]).toBe('nous étudiions');
  });

  it('futur simple et conditionnel : radicaux réguliers et irréguliers', () => {
    expect(forms('parler', 'futurSimple')[0]).toBe('je parlerai');
    expect(forms('attendre', 'futurSimple')[0]).toBe("j'attendrai");
    expect(forms('acheter', 'futurSimple')[0]).toBe("j'achèterai");
    expect(forms('appeler', 'futurSimple')[3]).toBe('nous appellerons');
    expect(forms('payer', 'futurSimple')[0]).toBe('je paierai');
    expect(conjugate(getVerb('payer'), 'futurSimple')[0].accept).toContain('je payerai');
    expect(forms('envoyer', 'futurSimple')[0]).toBe("j'enverrai");
    expect(forms('aller', 'futurSimple')[0]).toBe("j'irai");
    expect(forms('être', 'futurSimple')[5]).toBe('ils / elles seront');
    expect(forms('se lever', 'futurSimple')[0]).toBe('je me lèverai');
    expect(forms('vouloir', 'conditionnel')[0]).toBe('je voudrais');
    expect(forms('avoir', 'conditionnel')[3]).toBe('nous aurions');
  });

  it('subjonctif : deux radicaux, irréguliers, « que » facultatif dans l’exercice', () => {
    expect(forms('parler', 'subjonctif')).toEqual(['que je parle', 'que tu parles', "qu'il / elle parle", 'que nous parlions', 'que vous parliez', "qu'ils / elles parlent"]);
    expect(forms('finir', 'subjonctif')[0]).toBe('que je finisse');
    expect(forms('venir', 'subjonctif')).toEqual(['que je vienne', 'que tu viennes', "qu'il / elle vienne", 'que nous venions', 'que vous veniez', "qu'ils / elles viennent"]);
    expect(forms('boire', 'subjonctif')[3]).toBe('que nous buvions');
    expect(forms('être', 'subjonctif')[0]).toBe('que je sois');
    expect(forms('aller', 'subjonctif')[0]).toBe("que j'aille");
    expect(forms('faire', 'subjonctif')[3]).toBe('que nous fassions');
    expect(forms('se lever', 'subjonctif', { negative: true })[0]).toBe('que je ne me lève pas');
    expect(conjugate(getVerb('aimer'), 'subjonctif')[2].accept).toEqual(["qu'il aime", 'il aime']);
  });

  it('plus-que-parfait avec avoir et être', () => {
    expect(forms('parler', 'plusQueParfait')[0]).toBe("j'avais parlé");
    expect(forms('aller', 'plusQueParfait')[3]).toBe('nous étions allé(e)s');
  });

  it('aucune forme vide ou cassée, dans tous les temps', () => {
    for (const verb of VERB_LIST) {
      for (const tense of ALL_TENSES) {
        for (const negative of [false, true]) {
          (conjugate(verb, tense, { negative }) ?? []).forEach((row) => expect(row.text, `${verb.id} ${tense}`).not.toMatch(/undefined|NaN|\s{2}/));
        }
      }
    }
  });
});
