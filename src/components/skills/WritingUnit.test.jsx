import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/render';
import eeA1 from '../../data/skills/a1/ee';

vi.mock('../SpeakButton', () => ({ default: () => null }));
const mocks = vi.hoisted(() => ({ correctText: vi.fn(), saveWriting: vi.fn(), fetchWritings: vi.fn() }));
vi.mock('../../lib/ai-check', async (importOriginal) => ({ ...(await importOriginal()), correctText: mocks.correctText }));
vi.mock('../../lib/writing', async (importOriginal) => ({ ...(await importOriginal()), saveWriting: mocks.saveWriting, fetchWritings: mocks.fetchWritings }));

const { default: WritingUnit } = await import('./WritingUnit');

describe('atelier d’expression écrite', () => {
  it('l’élève écrit, le professeur corrige : erreurs marquées, correction, explications, note indicative, enregistrement', async () => {
    const user = userEvent.setup();
    mocks.fetchWritings.mockResolvedValue({ rows: [], where: 'device' });
    mocks.saveWriting.mockResolvedValue({ where: 'device', error: null });
    mocks.correctText.mockResolvedValue({
      corrected: 'Je m’appelle Nithya. J’ai vingt ans. J’habite à Paris.',
      errors: [{ type: 'conjugaison', original: 'Je suis vingt ans', correction: 'J’ai vingt ans', ta: 'வயதுக்கு avoir.' }],
      improvements: [{ fr: 'J’habite à Paris depuis deux ans.', ta: 'காலத்தைச் சேர்க்கலாம்.' }],
      criteria: ['consigne', 'coherence', 'lexique', 'grammaire', 'orthographe'].map((id) => ({ id, score: 3, ta: '' })),
      score: 15,
      summary_ta: 'நல்ல தொடக்கம்.'
    });
    const unit = eeA1.find((u) => u.id === 6);
    renderWithProviders(<WritingUnit unit={unit} level="A1" />);
    const box = screen.getByLabelText('உங்கள் உரை (பிரெஞ்சில்)');
    expect(box).toHaveValue('');
    await user.type(box, 'Je m’appelle Nithya. Je suis vingt ans. J’habite à Paris.');
    await user.click(screen.getByRole('button', { name: '🤖 AI ஆசிரியரிடம் திருத்தம் கேள்' }));
    expect(await screen.findByText('Je suis vingt ans', { selector: 'mark' })).toBeInTheDocument();
    expect(screen.getByText('Je m’appelle Nithya. J’ai vingt ans. J’habite à Paris.')).toBeInTheDocument();
    expect(screen.getByText(/வயதுக்கு avoir/)).toBeInTheDocument();
    expect(screen.getByText(/15 \/ 25/)).toBeInTheDocument();
    expect(mocks.correctText).toHaveBeenCalledWith(expect.objectContaining({ level: 'A1', task: unit.task.fr, minWords: unit.minWords }));
    expect(mocks.saveWriting).toHaveBeenCalledWith(expect.objectContaining({ unitRef: 'ee-a1-6', score: 15 }), expect.anything());
  });

  it('sans IA : message clair, le texte reste là', async () => {
    const user = userEvent.setup();
    mocks.fetchWritings.mockResolvedValue({ rows: [], where: 'device' });
    mocks.correctText.mockResolvedValue({ error: 'not_signed_in' });
    renderWithProviders(<WritingUnit unit={eeA1[0]} level="A1" />);
    const box = screen.getByLabelText('உங்கள் உரை (பிரெஞ்சில்)');
    await user.type(box, 'Salut Paul, je fais une fête samedi.');
    await user.click(screen.getByRole('button', { name: '🤖 AI ஆசிரியரிடம் திருத்தம் கேள்' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('உள்நுழைய வேண்டும்');
    expect(box).toHaveValue('Salut Paul, je fais une fête samedi.');
  });
});
