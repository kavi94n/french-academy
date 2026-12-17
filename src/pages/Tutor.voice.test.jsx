import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

// Conversation vocale continue : un seul bouton (le micro), puis tout s'enchaîne sans toucher l'écran.
const mic = vi.hoisted(() => ({ sessions: [], said: [] }));
const tutor = vi.hoisted(() => ({ askTutor: vi.fn() }));

vi.mock('../lib/tutor', async (importActual) => ({ ...(await importActual()), tutorEnabled: true, askTutor: tutor.askTutor }));
vi.mock('../supabase', () => ({ default: {} }));
vi.mock('../lib/speech', async (importActual) => ({
  ...(await importActual()),
  canListen: true,
  needsTapToTalk: false,
  primeAudio: () => {},
  primeSpeech: () => {},
  stopSpeaking: () => {},
  listenConversation: (handlers) => {
    mic.sessions.push(handlers);
    return () => handlers.onEnd?.();
  }
}));
vi.mock('../lib/claire-voice', () => ({
  stopClaire: () => {},
  // Claire « parle » : sa phrase est notée, puis elle finit aussitôt.
  sayClaire: ({ onEnd, ...turn }) => {
    mic.said.push(turn);
    setTimeout(() => onEnd?.(), 0);
    return true;
  }
}));

const { default: Tutor } = await import('./Tutor');
const wait = (ms) => act(() => new Promise((resolve) => setTimeout(resolve, ms)));

beforeEach(() => {
  mic.sessions.length = 0;
  mic.said.length = 0;
  tutor.askTutor.mockReset();
  window.sessionStorage.clear();
});

describe('professeur : conversation vocale continue', () => {
  it('un seul bouton ; après un toucher, écoute → réponse → écoute, sans autre toucher', async () => {
    tutor.askTutor
      .mockResolvedValueOnce({ french: 'Enchantée, Kavi !', question: 'Tu habites où ?' })
      .mockResolvedValueOnce({ french: 'Paris, c’est beau !', question: 'Tu travailles ?' });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur?niveau=A1' });
    const stage = document.querySelector('.voice-stage');

    await userEvent.setup().click(screen.getByRole('button', { name: /பேசத் தொடங்கு/ }));
    expect(mic.said[0].fr).toMatch(/Claire/); // l'accueil
    await wait(700); // fin de l'accueil + pause anti-écho
    expect(mic.sessions).toHaveLength(1);
    // Pendant la conversation, un seul bouton : le micro.
    expect(within(stage).getAllByRole('button')).toHaveLength(1);

    await act(async () => {
      mic.sessions[0].onResult('Je m’appelle Kavi');
      mic.sessions[0].onEnd();
    });
    await wait(700);
    expect(mic.said[1]).toEqual({ fr: 'Enchantée, Kavi !', ta: '', q: 'Tu habites où ?' });
    expect(mic.sessions).toHaveLength(2); // le micro s'est rouvert tout seul

    await act(async () => {
      mic.sessions[1].onResult('J’habite à Paris');
      mic.sessions[1].onEnd();
    });
    await wait(700);
    expect(tutor.askTutor).toHaveBeenCalledTimes(2);
    expect(mic.sessions).toHaveLength(3);
    expect(screen.getByRole('button', { name: /கேட்கிறேன்/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('problème réseau passager : Claire demande de répéter et la conversation continue', async () => {
    tutor.askTutor.mockResolvedValueOnce({ error: 'tutor_unavailable' });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    await userEvent.setup().click(screen.getByRole('button', { name: /பேசத் தொடங்கு/ }));
    await wait(700);
    await act(async () => {
      mic.sessions[0].onResult('Bonjour');
      mic.sessions[0].onEnd();
    });
    await wait(700);
    expect(mic.said.at(-1).fr).toMatch(/Tu peux répéter/);
    expect(mic.sessions).toHaveLength(2); // toujours en conversation
  });

  it('le même bouton termine la conversation', async () => {
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /பேசத் தொடங்கு/ }));
    await wait(700);
    await user.click(screen.getByRole('button', { name: /கேட்கிறேன்/ }));
    expect(screen.getByRole('button', { name: /பேசத் தொடங்கு/ })).toHaveAttribute('aria-pressed', 'false');
  });
  it('streaming : Claire dit sa réaction avant la fin de la réponse, puis sa note tamoule et sa question', async () => {
    let finish;
    tutor.askTutor.mockImplementationOnce(({ onFrench }) => {
      onFrench('Enchantée, Kavi !');
      return new Promise((resolve) => {
        finish = resolve;
      });
    });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur?niveau=A1' });
    await userEvent.setup().click(screen.getByRole('button', { name: /பேசத் தொடங்கு/ }));
    await wait(700);
    await act(async () => {
      mic.sessions[0].onResult('Je m’appele Kavi');
      mic.sessions[0].onEnd();
    });
    // La réponse n'est pas finie, mais Claire parle déjà et sa réaction est affichée.
    expect(mic.said[1].fr).toBe('Enchantée, Kavi !');
    expect(screen.getByText('Enchantée, Kavi !')).toBeInTheDocument();
    const rest = mic.said[1].more;
    await act(async () => {
      finish({ french: 'Enchantée, Kavi !', tamil: '« appelle » இரண்டு l.', correction: 'Je m’appelle Kavi.', question: 'Tu habites où ?', early: 'Enchantée, Kavi !', rest: '' });
    });
    expect(await rest).toEqual({ fr: '', ta: '« appelle » இரண்டு l.', q: 'Tu habites où ?' });
    expect(screen.getByText('Tu habites où ?')).toBeInTheDocument();
    expect(mic.said).toHaveLength(2); // pas de deuxième lecture de la réponse
    await wait(700);
    expect(mic.sessions).toHaveLength(2); // le micro s'est rouvert
  });
});
