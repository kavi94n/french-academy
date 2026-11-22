import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../../test/render';
import { lessonsByLevel } from '../../data/lessons';
import { auditLesson } from '../../../scripts/audit-pedagogy.mjs';
import { gradeTyped } from '../../lib/exercises';

vi.mock('../../lib/progress', () => ({ saveLessonResult: vi.fn() }));
const { default: Lesson } = await import('../../pages/Lesson');

async function open(route) {
  await act(async () => {
    renderWithProviders(<Lesson />, { auth: signedIn(), route, path: '/cours/:niveau/:lessonId' });
  });
}

describe('leçons au format complet (brouillons A1-6 et A1-13)', () => {
  it.each([6, 13])('A1-%i : les 18 rubriques sont présentes selon l’audit', (id) => {
    const lesson = lessonsByLevel.A1.find((l) => l.id === id);
    const result = auditLesson(lesson);
    expect(Object.entries(result.present).filter(([, ok]) => !ok).map(([name]) => name)).toEqual([]);
    expect(result.status).toBe('complète');
    expect(lesson.draft).toBe(true); // jamais présenté comme validé
  });

  it('page : avis de brouillon, rubriques dans l’ordre du format', async () => {
    await open('/cours/A1/6');
    expect(await screen.findByRole('note')).toHaveTextContent('சரிபார்ப்புக்குக் காத்திருக்கிறது');
    const headings = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    const order = ['நோக்கங்கள்', 'விளக்கம்', 'விரிவான விளக்கம்', 'விதிகளும்', 'எடுத்துக்காட்டுகள்', 'தமிழ் பேசுபவர்களுக்கு', 'ஒப்பீடு', 'சொற்களும்', 'நிலைவாரிப் பயிற்சிகள்', 'வினாடி வினா', 'சுருக்கம்', 'உண்மையான உரையாடலில்'];
    const positions = order.map((label) => headings.findIndex((h) => h.includes(label)));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it('exercices : QCM corrigé avec explication tamoule ; réponse écrite fausse -> correction affichée', async () => {
    const user = userEvent.setup();
    await open('/cours/A1/6');
    const block = (await screen.findByRole('heading', { name: /நிலைவாரிப் பயிற்சிகள்/ })).closest('section');
    await user.click(within(block).getByRole('button', { name: 'suis' }));
    expect(within(block).getByRole('status')).toHaveTextContent('✓ சரி!');
    expect(within(block).getByRole('status')).toHaveTextContent('je உடன் "suis"');

    await user.click(within(block).getByRole('tab', { name: /கடினம்/ }));
    await user.type(within(block).getByLabelText('விடை 1'), 'Je suis vingt ans.');
    await user.click(within(block).getAllByRole('button', { name: 'சரிபார்' })[0]);
    expect(within(block).getByRole('status')).toHaveTextContent('✗ தவறு.');
    expect(within(block).getByRole('status')).toHaveTextContent('J’ai vingt ans.');
  });

  it('réponses écrites : variantes acceptées, accents signalés', () => {
    const exercise = { answer: 'ne … pas', accept: ['ne pas'] };
    expect(gradeTyped('ne pas', exercise)).toBe('correct');
    expect(gradeTyped("j'ai vingt ans", { answer: 'J’ai vingt ans.' })).toBe('correct');
    expect(gradeTyped('nous etes', { answer: 'nous êtes' })).toBe('accents');
    expect(gradeTyped('nous sommes', { answer: 'nous êtes' })).toBe('wrong');
  });

  it('une leçon non enrichie s’affiche comme avant (aucune rubrique vide)', async () => {
    await open('/cours/A1/1');
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByRole('heading', { name: /நிலைவாரிப் பயிற்சிகள்/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('note')).not.toBeInTheDocument();
  });
});
