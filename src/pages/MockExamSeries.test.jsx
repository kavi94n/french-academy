import { act, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';
import examsA1 from '../data/exams/a1';

vi.mock('../supabase', () => ({ default: {} }));
vi.mock('../lib/assessments', () => ({ saveAssessmentResult: vi.fn() }));
const { default: MockExam } = await import('./MockExam');

async function open(route) {
  await act(async () => {
    renderWithProviders(<MockExam />, { auth: signedIn(), route, path: '/cours/:niveau/examen-blanc/:examId' });
  });
}

describe('examens blancs : série de 5 par niveau', () => {
  it('A1 : cinq examens, identifiants 1 à 5, titres différents', () => {
    expect(examsA1.map((exam) => exam.id)).toEqual([1, 2, 3, 4, 5]);
    expect(new Set(examsA1.map((exam) => exam.title.fr)).size).toBe(5);
  });

  it('la présentation propose les 5 examens et marque l’examen ouvert', async () => {
    await open('/cours/A1/examen-blanc/3');
    expect(await screen.findByRole('heading', { level: 1, name: 'A1 மாதிரித் தேர்வு 3 (DELF வகை)' })).toBeInTheDocument();
    const links = within(screen.getByRole('navigation', { name: 'மாதிரித் தேர்வுத் தொடர்' })).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([1, 2, 3, 4, 5].map((id) => `/cours/A1/examen-blanc/${id}`));
    expect(links[2]).toHaveAttribute('aria-current', 'page');
  });

  it('chaque document audio a une ambiance connue (scripts/exam-audio.mjs) et des voix valides', () => {
    const SOUNDS_FOR_TEST = ['gare', 'magasin', 'radio', 'telephone', 'rue', 'salle'];
    for (const exam of examsA1) {
      for (const exercise of exam.co.exercises) {
        expect(SOUNDS_FOR_TEST, `${exam.id} ${exercise.title.fr}`).toContain(exercise.sound);
        for (const line of exercise.lines) {
          if (exercise.voices) expect(['f', 'm', 'f2', 'm2'], `${exam.id} ${line.who}`).toContain(exercise.voices[line.who] ?? 'f');
        }
      }
    }
  });
});
