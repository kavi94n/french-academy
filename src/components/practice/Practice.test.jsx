import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/render';

// Voix simulée : la reconnaissance « entend » ce que le test décide.
const speech = vi.hoisted(() => ({ heard: [], canListen: true, spoken: [], silent: false }));
vi.mock('../../lib/speech', async (importOriginal) => {
  const real = await importOriginal();
  return {
    ...real,
    get canListen() { return speech.canListen; },
    canSpeak: false,
    speakFrench: (text) => speech.spoken.push(text),
    listenFrench: ({ onResult, onEnd }) => {
      queueMicrotask(() => {
        if (!speech.silent) onResult(speech.heard[0], speech.heard);
        onEnd();
      });
      return () => {};
    }
  };
});

const { default: Practice } = await import('./Practice');

const VOCAB = [
  { fr: 'Bonjour', ta: 'வணக்கம்', emoji: '👋' },
  { fr: 'Merci', ta: 'நன்றி' },
  { fr: 'Au revoir', ta: 'போய் வருகிறேன்' },
  { fr: 'Nous sommes amis.', ta: 'நாங்கள் நண்பர்கள்.' }
];

const byTa = Object.fromEntries(VOCAB.map((item) => [item.ta, item]));

beforeEach(() => {
  speech.heard = [];
  speech.canListen = true;
  speech.spoken = [];
  speech.silent = false;
});

function open(tab) {
  renderWithProviders(<Practice vocabulary={VOCAB} />);
  return userEvent.setup().click(screen.getByRole('tab', { name: tab }));
}

describe('exercices variés', () => {
  it('propose les six types d’exercice pour un vocabulaire complet', () => {
    renderWithProviders(<Practice vocabulary={VOCAB} />);
    expect(screen.getAllByRole('tab')).toHaveLength(6);
    expect(screen.getByRole('tab', { name: /அட்டைகள்/ })).toHaveAttribute('aria-selected', 'true');
  });

  it('cartes : retourner, « je savais », « à revoir » (la carte revient), fin du paquet', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Practice vocabulary={VOCAB.slice(0, 2)} />);
    await user.click(screen.getByRole('button', { name: 'பொருளைக் காட்டு' }));
    await user.click(screen.getByRole('button', { name: '↻ மீண்டும் பார்க்க' }));
    expect(screen.getByText(/மீதம்: 2/)).toBeInTheDocument();
    for (let i = 0; i < 2; i += 1) {
      await user.click(screen.getByRole('button', { name: 'பொருளைக் காட்டு' }));
      await user.click(screen.getByRole('button', { name: '✓ தெரியும்' }));
    }
    expect(screen.getByRole('status')).toHaveTextContent('1 / 2'); // une seule connue du premier coup
  });

  it('associer : une mauvaise paire est signalée, les bonnes paires terminent l’exercice', async () => {
    const user = userEvent.setup();
    await open(/பொருத்துக/);
    const french = within(screen.getByRole('group', { name: 'பிரெஞ்சு' }));
    const tamil = within(screen.getByRole('group', { name: 'தமிழ்' }));
    const first = french.getAllByRole('button')[0];
    const correctTa = VOCAB.find((item) => item.fr === first.textContent).ta;
    const wrongTa = VOCAB.find((item) => item.fr !== first.textContent).ta;
    await user.click(first);
    await user.click(tamil.getByRole('button', { name: wrongTa }));
    expect(screen.getByRole('alert')).toHaveTextContent('தவறு');
    for (const button of french.getAllByRole('button')) {
      const ta = VOCAB.find((item) => item.fr === button.textContent).ta;
      await user.click(button);
      await user.click(tamil.getByRole('button', { name: ta }));
    }
    expect(screen.getByRole('status')).toHaveTextContent('தவறுகள்: 1');
    expect(correctTa).toBeTruthy();
  });

  it('écouter sans synthèse vocale : le mot est affiché, la bonne réponse compte', async () => {
    const user = userEvent.setup();
    await open(/கேட்டு அறிக/);
    const word = screen.getByText((_, node) => node?.tagName === 'STRONG' && VOCAB.some((v) => v.fr === node.textContent));
    const ta = VOCAB.find((item) => item.fr === word.textContent).ta;
    await user.click(screen.getByRole('button', { name: ta }));
    expect(screen.getByRole('status')).toHaveTextContent('✓ சரி!');
  });

  it('écrire : accents oubliés -> « presque », clavier d’accents, mauvaise réponse -> corrigé affiché', async () => {
    const user = userEvent.setup();
    await open(/எழுதுக/);
    const answerFor = () => byTa[document.querySelector('.typing-prompt').textContent.replace(/^\S+ /u, '').trim()]
      ?? VOCAB.find((item) => document.querySelector('.typing-prompt').textContent.includes(item.ta));
    const input = screen.getByRole('textbox', { name: 'பிரெஞ்சில் உங்கள் விடை' });

    // 1re question : bonne réponse en minuscules, sans le point final
    await user.type(input, answerFor().fr.toLowerCase().replace(/\.$/, ''));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent('✓ சரி!');
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));

    // 2e question : réponse fausse -> la bonne est affichée
    const expected = answerFor().fr;
    await user.type(input, 'xyz');
    await user.click(screen.getByRole('button', { name: 'é' }));
    expect(input).toHaveValue('xyzé');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent(`✗ சரியான விடை: ${expected}`);
  });

  it('remettre dans l’ordre : la phrase reconstituée est juste', async () => {
    const user = userEvent.setup();
    await open(/வரிசைப்படுத்துக/);
    const bank = within(screen.getByRole('group', { name: 'சொற்கள்' }));
    for (const word of ['Nous', 'sommes', 'amis.']) await user.click(bank.getByRole('button', { name: word }));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent('✓ சரி!');
  });

  it('remettre dans l’ordre : un mot placé peut être retiré', async () => {
    const user = userEvent.setup();
    await open(/வரிசைப்படுத்துக/);
    const bank = within(screen.getByRole('group', { name: 'சொற்கள்' }));
    await user.click(bank.getByRole('button', { name: 'amis.' }));
    await user.click(within(screen.getByLabelText('உங்கள் வாக்கியம்')).getByRole('button', { name: 'amis.' }));
    expect(bank.getAllByRole('button')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'சரிபார்' })).toBeDisabled();
  });

  it('prononcer : score selon ce que la reconnaissance a entendu', async () => {
    const user = userEvent.setup();
    await open(/உச்சரிக்க/);
    const target = document.querySelector('.pronunciation .typing-prompt strong').textContent;
    speech.heard = ['quelque chose', target.toLowerCase()];
    await act(async () => {
      await user.click(screen.getByRole('button', { name: '🎙️ சொல்லுங்கள்' }));
    });
    expect(screen.getByRole('status')).toHaveTextContent('100%');
    expect(screen.getByRole('status')).toHaveTextContent('மிகச் சிறப்பு');
  });

  it('prononcer : fin de la reconnaissance sans résultat ni erreur -> message « rien entendu »', async () => {
    const user = userEvent.setup();
    await open(/உச்சரிக்க/);
    speech.silent = true;
    await act(async () => {
      await user.click(screen.getByRole('button', { name: '🎙️ சொல்லுங்கள்' }));
    });
    expect(screen.getByRole('alert')).toHaveTextContent('எதுவும் கேட்கவில்லை');
  });

  it('prononcer sans reconnaissance vocale : explication, pas de bouton micro', async () => {
    speech.canListen = false;
    await open(/உச்சரிக்க/);
    expect(screen.getByText(/Chrome, Edge அல்லது Safari/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '🎙️ சொல்லுங்கள்' })).not.toBeInTheDocument();
  });

  it('vocabulaire sans phrase : pas d’exercice « remettre dans l’ordre »', () => {
    renderWithProviders(<Practice vocabulary={VOCAB.slice(0, 3)} />);
    expect(screen.queryByRole('tab', { name: /வரிசைப்படுத்துக/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: /கேட்டு அறிக/ })).not.toBeInTheDocument(); // moins de 4 sens
  });
});
