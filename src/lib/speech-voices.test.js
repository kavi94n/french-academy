// @vitest-environment node
// Choix de la voix française : les voix neuronales passent avant les voix locales robotiques.
import { describe, expect, it } from 'vitest';
import { frenchVoiceScore, voiceQuality } from './speech';

const voice = (name, lang = 'fr-FR', localService = true) => ({ name, lang, localService });

describe('voix française', () => {
  it('classe les voix : naturelle et premium > Google > locale ; l’accent de France passe avant le Canada', () => {
    const voices = [
      voice('Microsoft Hortense - French (France)'),
      voice('Google français', 'fr-FR', false),
      voice('Amélie (Enhanced)'),
      voice('Microsoft Denise Online (Natural) - French (France)', 'fr-FR', false),
      voice('Microsoft Sylvie Online (Natural) - French (Canada)', 'fr-CA', false)
    ];
    const sorted = [...voices].sort((a, b) => frenchVoiceScore(b) - frenchVoiceScore(a)).map((v) => v.name);
    expect(sorted).toEqual([
      'Microsoft Denise Online (Natural) - French (France)',
      'Amélie (Enhanced)',
      'Google français',
      'Microsoft Sylvie Online (Natural) - French (Canada)',
      'Microsoft Hortense - French (France)'
    ]);
  });

  it('voix de femme partout : une voix d’homme ne passe qu’en dernier recours', () => {
    const voices = [voice('Thomas'), voice('Amélie', 'fr-CA'), voice('Thomas (Enhanced)'), voice('Audrey')];
    const sorted = [...voices].sort((a, b) => frenchVoiceScore(b) - frenchVoiceScore(a)).map((v) => v.name);
    expect(sorted).toEqual(['Audrey', 'Amélie', 'Thomas (Enhanced)', 'Thomas']);
    expect(frenchVoiceScore(voice('Microsoft Paul - French (France)'))).toBeLessThan(frenchVoiceScore(voice('Microsoft Hortense - French (France)')));
  });

  it('catégorie de qualité affichée à l’élève', () => {
    expect(voiceQuality(voice('Microsoft Denise Online (Natural) - French (France)'))).toBe('natural');
    expect(voiceQuality(voice('Thomas (Premium)'))).toBe('natural');
    expect(voiceQuality(voice('Google français'))).toBe('standard');
    expect(voiceQuality(voice('Microsoft Paul - French (France)'))).toBe('basic');
    expect(voiceQuality(voice('eSpeak French'))).toBe('basic');
    expect(voiceQuality(null)).toBe('none');
  });
});
