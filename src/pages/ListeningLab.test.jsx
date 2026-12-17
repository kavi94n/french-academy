import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ListeningLab from './ListeningLab';
import { STORIES } from '../lib/stories';
import { renderWithProviders } from '../test/render';

// jsdom n'a pas de synthèse vocale : on simule un navigateur qui sait parler, sans rien prononcer.
vi.mock('../lib/speech', async (importOriginal) => ({
  ...(await importOriginal()),
  canSpeak: true,
  speakFrench: vi.fn(() => true),
  speakFrenchWord: vi.fn(),
  stopSpeaking: vi.fn()
}));

describe('atelier d’écoute', () => {
  it('dictée : la phrase reste cachée, puis la correction montre chaque mot', async () => {
    const user = userEvent.setup();
    const sentence = STORIES[0].sentences[0];
    renderWithProviders(<ListeningLab />, { route: '/atelier-ecoute', path: '/atelier-ecoute' });
    expect(screen.queryByText(sentence.fr)).not.toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: /நீங்கள் கேட்ட/ }), 'cest samedi matin');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent('சரியான சொற்கள்: 2 / 3');
    expect(screen.getByText(sentence.ta)).toBeInTheDocument();
  });

  it('shadowing : phrase, traduction et passage à la suivante', async () => {
    const user = userEvent.setup();
    const story = STORIES[1];
    renderWithProviders(<ListeningLab />, { route: `/atelier-ecoute?mode=shadowing&histoire=${story.id}`, path: '/atelier-ecoute' });
    expect(screen.getByText(story.sentences[0].fr)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /அடுத்த வாக்கியம்/ }));
    expect(screen.getByText(story.sentences[1].fr)).toBeInTheDocument();
    expect(screen.getByText(/உச்சரிப்பை மதிப்பிடுவதில்லை/)).toBeInTheDocument();
  });
});
