import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import VocabQuestion from './VocabQuestion';
import { VocabSession } from './VocabParts';
import { expandWord, makeQuestion } from '../../lib/vocab';

vi.mock('../SpeakButton', () => ({ default: () => null }));

const word = expandWord(['école', 'f', '', 'ekɔl', 'பள்ளி', "Mon fils va à l'école.", 'என் மகன் பள்ளிக்குச் செல்கிறான்.', '🏫'], 'A1', 'ecole');
const other = expandWord(['livre', 'm', '', 'livʁ', 'புத்தகம்', 'Je lis un livre.', 'நான் ஒரு புத்தகம் படிக்கிறேன்.', '📕'], 'A1', 'ecole');

describe('VocabQuestion', () => {
  it('article : mauvais choix → bonne réponse, fiche du mot, exemple traduit', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<VocabQuestion question={makeQuestion(word, 'article', [word, other])} onNext={onNext} />);
    expect(screen.getByRole('button', { name: 'சரிபார்' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'un' }));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByText(/சரியான விடை/)).toBeInTheDocument();
    expect(screen.getByText("l'école")).toBeInTheDocument();
    expect(screen.getByText(/என் மகன் பள்ளிக்குச் செல்கிறான்/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(onNext).toHaveBeenCalledWith(false);
  });

  it('construire la phrase avec les mots de l’exemple', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    const question = { ...makeQuestion(other, 'build', [word, other]), words: ['Je', 'lis', 'un', 'livre'] };
    render(<VocabQuestion question={question} onNext={onNext} />);
    for (const name of ['Je', 'lis', 'un', 'livre']) await user.click(screen.getByRole('button', { name }));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByText(/சரி!/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(onNext).toHaveBeenCalledWith(true);
  });
});

describe('VocabSession', () => {
  it('chaque réponse est enregistrée ; à la fin, le score et les mots à revoir', async () => {
    const user = userEvent.setup();
    const record = vi.fn();
    const onFinish = vi.fn();
    const questions = [makeQuestion(word, 'article', [word, other]), makeQuestion(other, 'article', [word, other])];
    render(<VocabSession questions={questions} record={record} onFinish={onFinish} saveState="saved-device" onRestart={() => {}} />);
    await user.click(screen.getByRole('button', { name: 'une' }));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    await user.click(screen.getByRole('button', { name: 'la' }));
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(record).toHaveBeenNthCalledWith(1, 'a1:e1cole', true);
    expect(record).toHaveBeenNthCalledWith(2, 'a1:livre', false);
    expect(onFinish).toHaveBeenCalledWith(1, 2);
    expect(screen.getByText(/மதிப்பெண்: 1 \/ 2/)).toBeInTheDocument();
    expect(screen.getByText('le livre')).toBeInTheDocument();
  });
});
