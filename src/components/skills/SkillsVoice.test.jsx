import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/render';

// Voix simulée : la synthèse « dit » dans une liste, la reconnaissance « entend » ce que le test décide.
const speech = vi.hoisted(() => ({ heard: [], spoken: [] }));
vi.mock('../../lib/speech', async (importOriginal) => {
  const real = await importOriginal();
  return {
    ...real,
    canListen: true,
    canSpeak: true,
    speakFrench: (text) => speech.spoken.push(text),
    speakFrenchWord: (text) => speech.spoken.push(text),
    stopSpeaking: () => {},
    listenFrench: ({ onResult, onEnd }) => {
      queueMicrotask(() => {
        onResult(speech.heard[0], speech.heard);
        onEnd();
      });
      return () => {};
    }
  };
});

const { default: Discrimination } = await import('./Discrimination');
const { default: RepeatWords } = await import('./RepeatWords');
const { default: ListeningUnit } = await import('./ListeningUnit');
const { default: coA1 } = await import('../../data/skills/a1/co');

const PAIRS = [
  { a: 'tu', b: 'tout', ta: 'நீ / எல்லாம்' },
  { a: 'rue', b: 'roue', ta: 'தெரு / சக்கரம்' },
  { a: 'vu', b: 'vous', ta: 'பார்த்த / நீங்கள்' }
];

beforeEach(() => {
  speech.heard = [];
  speech.spoken = [];
});

describe('compétences avec voix et micro disponibles', () => {
  it('discrimination : on choisit le mot entendu, le score final est transmis', async () => {
    const user = userEvent.setup();
    const onFinish = vi.fn();
    renderWithProviders(<Discrimination pairs={PAIRS} onFinish={onFinish} />);
    for (let i = 0; i < PAIRS.length; i += 1) {
      await user.click(screen.getByRole('button', { name: '🔊 கேளுங்கள்' }));
      const heard = speech.spoken.at(-1);
      await user.click(screen.getByRole('button', { name: heard }));
      expect(screen.getByRole('status')).toHaveTextContent('✓ சரி!');
      await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    }
    expect(onFinish).toHaveBeenCalledWith(PAIRS.length, PAIRS.length);
    expect(screen.getByRole('status')).toHaveTextContent(`${PAIRS.length} / ${PAIRS.length}`);
  });

  it('discrimination : une erreur montre le mot réellement prononcé', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Discrimination pairs={PAIRS.slice(0, 1)} />);
    await user.click(screen.getByRole('button', { name: '🔊 கேளுங்கள்' }));
    const heard = speech.spoken.at(-1);
    const other = heard === 'tu' ? 'tout' : 'tu';
    await user.click(screen.getByRole('button', { name: other }));
    expect(screen.getByRole('status')).toHaveTextContent(`✗ கேட்டது: ${heard}`);
  });

  it('répéter : affiche ce que le navigateur a compris, sans note', async () => {
    const user = userEvent.setup();
    speech.heard = ['tout'];
    renderWithProviders(<RepeatWords items={[{ fr: 'tout', ta: 'எல்லாம்' }]} level="A1" />);
    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'சொல்லுங்கள்: tout' }));
    });
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('உலாவி புரிந்துகொண்டது');
    expect(status).toHaveTextContent('✓');
    expect(status).not.toHaveTextContent('%');
  });

  it('compréhension de l’oral : écoute du document, transcription cachée puis affichée', async () => {
    const user = userEvent.setup();
    const unit = coA1[0];
    renderWithProviders(<ListeningUnit unit={unit} level="A1" />);
    expect(screen.queryByText(unit.lines[1].fr)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '🔊 கேளுங்கள்' }));
    expect(speech.spoken.at(-1)).toBe(unit.lines.map((line) => line.fr).join(' '));
    await user.click(screen.getByRole('button', { name: 'எழுத்து வடிவைக் காட்டு' }));
    expect(screen.getByText(unit.lines[1].fr)).toBeInTheDocument();
  });
});
