import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

const DENISE = { name: 'Microsoft Denise Online (Natural) - French (France)', lang: 'fr-FR', localService: false };
const HORTENSE = { name: 'Microsoft Hortense - French (France)', lang: 'fr-FR', localService: true };
const state = vi.hoisted(() => ({ voices: [] }));

vi.mock('../lib/speech', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    canSpeak: true,
    frenchVoices: () => state.voices,
    bestVoice: () => state.voices[0] ?? null,
    onVoicesChanged: () => () => {},
    getPreferredVoiceName: () => null,
    setPreferredVoiceName: vi.fn(),
    speakFrench: vi.fn(),
    stopSpeaking: vi.fn()
  };
});

const speech = await import('../lib/speech');
const { default: VoiceCheck } = await import('./VoiceCheck');
const { LISTENING_CHECKS, VOICE_SAMPLES } = await import('../data/voice-samples');

beforeEach(() => {
  speech.speakFrench.mockClear();
  speech.setPreferredVoiceName.mockClear();
});

describe('test de la voix française', () => {
  it('voix naturelle : affichée en premier, écoute et choix d’une autre voix', async () => {
    const user = userEvent.setup();
    state.voices = [DENISE, HORTENSE];
    renderWithProviders(<VoiceCheck />, { auth: signedIn() });
    expect(screen.getByRole('heading', { level: 1, name: 'பிரெஞ்சுக் குரல் சோதனை' })).toBeInTheDocument();
    expect(screen.getByText(`${DENISE.name} (fr-FR)`, { selector: 'strong' })).toBeInTheDocument();
    expect(screen.queryByRole('note')).not.toBeInTheDocument(); // pas de conseil : une voix naturelle existe

    await user.click(screen.getByRole('button', { name: `${HORTENSE.name} கேளுங்கள்` }));
    expect(speech.speakFrench).toHaveBeenCalledWith(VOICE_SAMPLES[0].fr, { mode: 'slow', voice: HORTENSE });

    await user.click(screen.getByRole('radio', { name: new RegExp(HORTENSE.name.replace(/[()]/g, '\\$&')) }));
    expect(speech.setPreferredVoiceName).toHaveBeenCalledWith(HORTENSE.name);
    expect(screen.getByText(`${HORTENSE.name} (fr-FR)`, { selector: 'strong' })).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: '🐢 மெதுவாக' })[1]);
    expect(speech.speakFrench).toHaveBeenLastCalledWith(VOICE_SAMPLES[1].fr, { mode: 'slow', voice: HORTENSE });
  });

  it('seulement une voix robotique : avertissement et conseils (Edge, Android, iPhone)', () => {
    state.voices = [HORTENSE];
    renderWithProviders(<VoiceCheck />, { auth: signedIn() });
    expect(screen.getAllByText(/இயந்திரக் குரல் போல ஒலிக்கும்/).length).toBeGreaterThan(0);
    const advice = screen.getByRole('note');
    expect(advice).toHaveTextContent('Microsoft Edge');
    expect(advice).toHaveTextContent('Android');
    expect(advice).toHaveTextContent('iPhone');
  });

  it('grille d’écoute : verdict quand toutes les réponses sont données', async () => {
    const user = userEvent.setup();
    state.voices = [DENISE];
    renderWithProviders(<VoiceCheck />, { auth: signedIn() });
    const groups = screen.getAllByRole('group').filter((el) => el.classList.contains('self-grid-row'));
    expect(groups).toHaveLength(LISTENING_CHECKS.length);
    for (const group of groups) await user.click(group.querySelector('input'));
    expect(screen.getByRole('status')).toHaveTextContent('இந்தக் குரல் கற்றலுக்கு ஏற்றது');
  });
});
