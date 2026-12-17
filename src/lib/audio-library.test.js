// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { audioFilesFor, audioKey, audioUrl, collectFrenchStrings, packBucket, packUrl, parseManifest } from './audio-library';

describe('audio français pré-enregistré', () => {
  it('même phrase → même clé ; phrases différentes → clés différentes', () => {
    expect(audioKey('Bonjour !')).toBe(audioKey(' Bonjour ! '));
    expect(audioKey('Bonjour !')).not.toBe(audioKey('Bonjour.'));
    expect(audioKey('Les enfants ont un jardin.')).toMatch(/^[0-9a-z]+$/);
    expect(audioUrl('slow', 'abc')).toBe('/audio/fr/slow/abc.mp3');
  });

  it('un texte n’est lu en fichiers que si toutes ses phrases existent', () => {
    const library = parseManifest({ modes: { normal: [audioKey('Bonjour.'), audioKey('Ça va ?')], slow: [audioKey('Bonjour.')] } });
    expect(audioFilesFor(['Bonjour.', 'Ça va ?'], 'normal', library)).toEqual([
      audioUrl('normal', audioKey('Bonjour.')),
      audioUrl('normal', audioKey('Ça va ?'))
    ]);
    expect(audioFilesFor(['Bonjour.', 'Ça va ?'], 'slow', library)).toBeNull();
    expect(audioFilesFor([], 'normal', library)).toBeNull();
    expect(audioFilesFor(['Bonjour.'], 'repeat', library)).toBeNull();
    expect(parseManifest(null)).toEqual({ normal: new Set(), slow: new Set() });
  });

  it('site publié : manifeste version 2 en paquets (limite de 20 000 fichiers de Cloudflare)', () => {
    const a = audioKey('Bonjour.');
    const b = audioKey('Ça va ?');
    const packs = {};
    for (const [key, length] of [[a, 1200], [b, 800]]) (packs[packBucket(key)] ??= []).push([key, length]);
    const library = parseManifest({ version: 2, packs: { normal: packs, slow: { [packBucket(a)]: [[a, 0], [b, 500]] } } });
    expect(library.normal).toEqual(new Set([a, b]));
    const clips = audioFilesFor(['Bonjour.', 'Ça va ?'], 'normal', library);
    expect(clips[0]).toEqual({ pack: packUrl('normal', packBucket(a)), offset: 0, length: 1200 });
    expect(clips[1].length).toBe(800);
    expect(clips[1].offset).toBe(packBucket(a) === packBucket(b) ? 1200 : 0);
    // Fichier vide : ignoré, la phrase suivante garde le bon décalage.
    expect(library.slow.has(a)).toBe(false);
    expect(library.locations.slow.get(b)).toEqual({ pack: packUrl('slow', packBucket(a)), offset: 0, length: 500 });
    expect(audioFilesFor(['Bonjour.'], 'slow', library)).toBeNull();
    expect(packBucket(a)).toMatch(/^[0-9a-z]{1,3}$/);
  });

  it('collecte le français, jamais le tamoul, les explications ni les identifiants', () => {
    const found = collectFrenchStrings({
      id: 'co-a1-1',
      title: { fr: 'Au marché', ta: 'சந்தையில்' },
      lines: [{ who: 'Le vendeur', fr: 'Bonjour madame !', ta: 'வணக்கம்!' }],
      questions: [{ fr: 'Que veut-elle ?', options: ['Des pommes', 'Du pain'], answer: 0, explanation: '"pommes" = ஆப்பிள்' }],
      document: { url: 'https://exemple.fr', paragraphs: ['Mélange தமிழ் et français.'] }
    });
    expect([...found].sort()).toEqual(['Au marché', 'Bonjour madame !', 'Des pommes', 'Du pain', 'Le vendeur', 'Que veut-elle ?']);
  });
});
