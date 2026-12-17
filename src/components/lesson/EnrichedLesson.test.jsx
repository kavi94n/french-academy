import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../../test/render';
import { lessonsByLevel } from '../../data/lessons';
import { auditLesson } from '../../../scripts/audit-pedagogy.mjs';
import { gradeTyped } from '../../lib/exercises';

vi.mock('../../lib/progress', () => ({ saveLessonResult: vi.fn() }));
// Toutes les leçons A1–B2 sont au format complet depuis l'étape B2.5 : pour vérifier qu'une leçon sans
// enrichissement s'affiche toujours correctement, le chargement de l'enrichissement de B2-2 est masqué ici
// (promesse unique, comme l'exige use()). Les autres leçons se chargent normalement.
const PLAIN_B2_ID = 2;
vi.mock('../../data/content-loader', async (importOriginal) => {
  const actual = await importOriginal();
  const none = Promise.resolve(null);
  return {
    ...actual,
    loadEnrichment: (level, lessonId) =>
      String(level) === 'B2' && Number(lessonId) === 2 ? none : actual.loadEnrichment(level, lessonId)
  };
});
const { default: Lesson } = await import('../../pages/Lesson');

async function open(route) {
  await act(async () => {
    renderWithProviders(<Lesson />, { auth: signedIn(), route, path: '/cours/:niveau/:lessonId' });
  });
}

// Toutes les leçons A1 au format complet (les 56 depuis l'étape A1.5).
const ENRICHED_A1 = lessonsByLevel.A1.filter((lesson) => lesson.objectives).map((lesson) => lesson.id);
// Leçons A2 déjà au format complet (les 53 depuis l’étape A2.5).
const ENRICHED_A2 = lessonsByLevel.A2.filter((lesson) => lesson.objectives).map((lesson) => lesson.id);
// Leçons B1 au format complet (les 54 depuis l'étape B1.5).
const ENRICHED_B1 = lessonsByLevel.B1.filter((lesson) => lesson.objectives).map((lesson) => lesson.id);
// Leçons B2 au format complet (les 46 depuis l'étape B2.5).
const ENRICHED_B2 = lessonsByLevel.B2.filter((lesson) => lesson.objectives).map((lesson) => lesson.id);

describe('leçons au format complet (brouillons)', () => {
  it('les 56 leçons A1 sont au format complet (étapes A1.1 à A1.5)', () => {
    expect(ENRICHED_A1).toEqual(lessonsByLevel.A1.map((lesson) => lesson.id));
    expect(ENRICHED_A1).toHaveLength(56);
  });

  it.each(ENRICHED_A1)('A1-%i : les 18 rubriques sont présentes selon l’audit', (id) => {
    const lesson = lessonsByLevel.A1.find((l) => l.id === id);
    const result = auditLesson(lesson);
    expect(Object.entries(result.present).filter(([, ok]) => !ok).map(([name]) => name)).toEqual([]);
    expect(result.status).toBe('complète');
    expect(lesson.draft).toBe(true); // jamais présenté comme validé
  });

  it('les 53 leçons A2 sont au format complet (étapes A2.1 à A2.5)', () => {
    expect(ENRICHED_A2).toEqual(lessonsByLevel.A2.map((lesson) => lesson.id));
    expect(ENRICHED_A2).toHaveLength(53);
  });

  it.each(ENRICHED_A2)('A2-%i : les 18 rubriques sont présentes selon l’audit', (id) => {
    const lesson = lessonsByLevel.A2.find((l) => l.id === id);
    const result = auditLesson(lesson);
    expect(Object.entries(result.present).filter(([, ok]) => !ok).map(([name]) => name)).toEqual([]);
    expect(result.status).toBe('complète');
    expect(lesson.draft).toBe(true); // jamais présenté comme validé
  });

  it('les 54 leçons B1 sont au format complet (étapes B1.1 à B1.5)', () => {
    expect(ENRICHED_B1).toEqual(lessonsByLevel.B1.map((lesson) => lesson.id));
    expect(ENRICHED_B1).toHaveLength(54);
  });

  it.each(ENRICHED_B1)('B1-%i : les 18 rubriques sont présentes selon l’audit', (id) => {
    const lesson = lessonsByLevel.B1.find((l) => l.id === id);
    const result = auditLesson(lesson);
    expect(Object.entries(result.present).filter(([, ok]) => !ok).map(([name]) => name)).toEqual([]);
    expect(result.status).toBe('complète');
    expect(lesson.draft).toBe(true); // jamais présenté comme validé
  });

  it('les 46 leçons B2 sont au format complet (étapes B2.1 à B2.5)', () => {
    expect(ENRICHED_B2).toEqual(lessonsByLevel.B2.map((lesson) => lesson.id));
    expect(ENRICHED_B2).toHaveLength(46);
  });

  it.each(ENRICHED_B2)('B2-%i : les 18 rubriques sont présentes selon l’audit', (id) => {
    const lesson = lessonsByLevel.B2.find((l) => l.id === id);
    const result = auditLesson(lesson);
    expect(Object.entries(result.present).filter(([, ok]) => !ok).map(([name]) => name)).toEqual([]);
    expect(result.status).toBe('complète');
    expect(lesson.draft).toBe(true); // jamais présenté comme validé
  });

  it('page : avis de brouillon, rubriques dans l’ordre du format', async () => {
    await open('/cours/A1/6');
    // Le fichier de la leçon est chargé à part (import dynamique) : premier chargement plus lent en test.
    expect(await screen.findByRole('note', {}, { timeout: 5000 })).toHaveTextContent('சரிபார்ப்புக்குக் காத்திருக்கிறது');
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
    // B2-2 sans son enrichissement (voir le mock de loadEnrichment en tête de fichier) ; ses notes
    // tamoules viennent de l'enrichissement, elles sont donc absentes elles aussi.
    expect(lessonsByLevel.B2.some((lesson) => lesson.id === PLAIN_B2_ID)).toBe(true);
    await open(`/cours/B2/${PLAIN_B2_ID}`);
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByRole('heading', { name: /நிலைவாரிப் பயிற்சிகள்/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('note')).not.toBeInTheDocument();
  });
});
