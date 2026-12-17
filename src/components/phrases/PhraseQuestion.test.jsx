import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import PhraseQuestion from './PhraseQuestion';

vi.mock('../SpeakButton', () => ({ default: () => null }));
const ai = vi.hoisted(() => ({ checkSentence: vi.fn() }));
vi.mock('../../lib/ai-check', async (importOriginal) => ({ ...(await importOriginal()), checkSentence: ai.checkSentence }));

const keepOrder = () => 0.999; // shuffle() garde l'ordre d'origine

describe('PhraseQuestion', () => {
  it('compléter : mauvais choix → correction complète, pourquoi c’est faux, règle en tamoul', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    const question = {
      type: 'choice', focus: 'preposition', text: 'Je vais ___ cinéma.', options: ['au', 'à la', 'à le'], answer: 'au', full: 'Je vais au cinéma.',
      why: { 'à le': 'à + le → au.' }, rule: 'à + le = au (contraction).'
    };
    render(<PhraseQuestion question={question} onNext={onNext} random={keepOrder} />);
    const check = screen.getByRole('button', { name: 'சரிபார்' });
    expect(check).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'à le' }));
    await user.click(check);
    expect(screen.getByText('Je vais au cinéma.')).toBeInTheDocument();
    expect(screen.getByText('à + le → au.')).toBeInTheDocument();
    expect(screen.getByText(/contraction/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(onNext).toHaveBeenCalledWith('wrong');
  });

  it('remettre dans l’ordre : tous les mots obligatoires, puis correct', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    const question = { type: 'order', focus: 'ordre', ta: 'நான் நாளை சினிமாவுக்குப் போகிறேன்.', words: ['je', 'vais', 'au cinéma', 'demain'], answers: ['Je vais au cinéma demain.', 'Demain, je vais au cinéma.'], rule: 'வரிசை (ordre).' };
    render(<PhraseQuestion question={question} onNext={onNext} random={keepOrder} />);
    await user.click(screen.getByRole('button', { name: 'demain' }));
    await user.click(screen.getByRole('button', { name: 'je' }));
    expect(screen.getByRole('button', { name: 'சரிபார்' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'vais' }));
    await user.click(screen.getByRole('button', { name: 'au cinéma' }));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByText(/சரி!/)).toBeInTheDocument();
    expect(screen.getByText('Demain, je vais au cinéma.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(onNext).toHaveBeenCalledWith('correct');
  });

  it('corriger : la phrase doit être changée ; l’IA nomme l’erreur, la règle en tamoul et un autre exemple', async () => {
    const user = userEvent.setup();
    ai.checkSentence.mockResolvedValue({
      correct: false, corrected: 'Ils mangent à midi.', example: 'Elles parlent tamoul.', example_ta: 'அவர்கள் தமிழ் பேசுகிறார்கள்.',
      errors: [{ type: 'conjugaison', wrong: 'manges', right: 'mangent', ta: 'ils உடன் -ent.' }]
    });
    const question = { type: 'fix', focus: 'conjugaison', task: 'Corrigez.', wrong: 'Ils mange à midi.', answers: ['Ils mangent à midi.'], rule: 'ils → -ent (conjugaison).' };
    render(<PhraseQuestion question={question} onNext={() => {}} />);
    const box = screen.getByRole('textbox');
    expect(screen.getByRole('button', { name: 'சரிபார்' })).toBeDisabled();
    await user.clear(box);
    await user.type(box, 'ils manges a midi');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(await screen.findByText('வினை வடிவம் (conjugaison)')).toBeInTheDocument();
    expect(screen.getByText('ils manges a midi', { selector: 'span' })).toBeInTheDocument();
    expect(screen.getByText('Ils mangent à midi.')).toBeInTheDocument();
    expect(screen.getByText('Elles parlent tamoul.')).toBeInTheDocument();
    expect(ai.checkSentence).toHaveBeenCalledWith(expect.objectContaining({ answer: 'ils manges a midi', models: ['Ils mangent à midi.'] }));
  });

  it('phrase libre : une autre formulation correcte est acceptée par l’IA', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    ai.checkSentence.mockResolvedValue({ correct: true, corrected: 'Le samedi, je vais au marché et j’achète des fruits.', errors: [], example: '' });
    const question = { type: 'free', focus: 'preposition', ta: 'வாக்கியம் எழுதுங்கள்.', task: 'Écrivez une phrase.', given: ['samedi', 'marché'], answers: ['Samedi, je vais au marché.'], rule: 'au marché.' };
    render(<PhraseQuestion question={question} onNext={onNext} />);
    expect(screen.getByRole('textbox')).toHaveValue('');
    await user.type(screen.getByRole('textbox'), 'Le samedi, je vais au marché et j’achète des fruits.');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(await screen.findByText(/உங்கள் வாக்கியம் சரியானது/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(onNext).toHaveBeenCalledWith('correct');
  });

  it('sans IA (pas connecté, quota…) : l’élève compare avec les modèles et décide', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    ai.checkSentence.mockResolvedValue({ error: 'daily_limit' });
    const question = { type: 'free', focus: 'article', ta: 'வாக்கியம்.', task: 'Écrivez.', answers: ['Je voudrais deux baguettes.'], rule: 'deux baguettes.' };
    render(<PhraseQuestion question={question} onNext={onNext} />);
    await user.type(screen.getByRole('textbox'), 'Deux baguettes svp');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(await screen.findByText(/இன்றைய AI பயிற்சி வரம்பை/)).toBeInTheDocument();
    expect(screen.getByText('Je voudrais deux baguettes.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '✗ இல்லை' }));
    expect(onNext).toHaveBeenCalledWith('wrong');
  });
});
