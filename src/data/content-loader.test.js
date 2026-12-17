import { describe, expect, it, vi } from 'vitest';
import { createContentLoader, loadEnrichment, loadLesson, loadLevelLessons } from './content-loader';

describe('échec de téléchargement (hors connexion)', () => {
  function offlineThenOnline() {
    const load = vi.fn()
      .mockRejectedValueOnce(new Error('réseau coupé (simulé)'))
      .mockResolvedValue({ default: [{ id: 1, title: 'Leçon' }] });
    return { load, loader: createContentLoader({ A1: load }) };
  }

  it('garde l’échec en cache : pas de nouveau téléchargement en boucle', async () => {
    const { load, loader } = offlineThenOnline();
    const first = loader.loadLevelLessons('A1');
    await expect(first).rejects.toThrow('réseau coupé');
    expect(loader.loadLevelLessons('A1')).toBe(first); // même promesse rejetée -> le composant d'erreur s'affiche
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('après « réessayer » (forgetFailedLevel), télécharge à nouveau et réussit', async () => {
    const { load, loader } = offlineThenOnline();
    await expect(loader.loadLevelLessons('A1')).rejects.toThrow();
    loader.forgetFailedLevel('A1');
    await expect(loader.loadLevelLessons('A1')).resolves.toEqual([{ id: 1, title: 'Leçon' }]);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('forgetFailedLevel n’efface pas un niveau chargé avec succès', async () => {
    const load = vi.fn().mockResolvedValue({ default: [] });
    const loader = createContentLoader({ A1: load });
    const promise = loader.loadLevelLessons('A1');
    await promise;
    loader.forgetFailedLevel('A1');
    expect(loader.loadLevelLessons('A1')).toBe(promise);
    expect(load).toHaveBeenCalledTimes(1);
  });
});
import { getLessonSummaries, totalLessonCount } from './lesson-catalog';
import { lessonsByLevel } from './lessons';
import { getLessonVisuals } from './visuals';

describe('chargement du contenu par niveau', () => {
  it.each(['A1', 'A2', 'B1', 'B2'])('%s : mêmes leçons que l’agrégateur (rubriques complètes chargées à part), illustrations résolues', async (level) => {
    const lessons = await loadLevelLessons(level);
    const expected = lessonsByLevel[level].map((lesson) => ({ ...lesson, ...getLessonVisuals(level, lesson) }));
    const full = await Promise.all(lessons.map((lesson) => loadLesson(level, lesson.id)));
    expect(full).toEqual(expected);
    // Le fichier du niveau ne contient pas les rubriques du format complet (téléchargées leçon par leçon).
    expect(lessons.filter((lesson) => 'objectives' in lesson || 'exercises' in lesson)).toEqual([]);
  });

  it('renvoie la même promesse pour un même niveau (exigé par use())', () => {
    expect(loadLevelLessons('A2')).toBe(loadLevelLessons('A2'));
  });

  it('niveau inconnu : liste vide ; leçon inconnue : null', async () => {
    expect(await loadLevelLessons('C1')).toEqual([]);
    expect(await loadLesson('A1', 9999)).toBeNull();
    expect((await loadLesson('A1', '1')).id).toBe(1);
  });
});

describe('index léger', () => {
  it('correspond exactement au contenu (id, titre, sujet, description, couverture)', () => {
    for (const [level, lessons] of Object.entries(lessonsByLevel)) {
      expect(getLessonSummaries(level)).toEqual(lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        french: lesson.french,
        description: lesson.description,
        cover: getLessonVisuals(level, lesson).cover
      })));
    }
    expect(totalLessonCount).toBe(209);
  });

  it('ne contient pas le contenu lourd des leçons', () => {
    for (const summary of getLessonSummaries('A1')) {
      expect(summary).not.toHaveProperty('explanation');
      expect(summary).not.toHaveProperty('quiz');
      expect(summary).not.toHaveProperty('vocabulary');
    }
  });
});

describe('rubriques du format complet : un fichier par leçon', () => {
  it('leçon enrichie : chargée à part, fusionnée par loadLesson ; même promesse à chaque appel', async () => {
    expect(loadEnrichment('A1', 6)).toBe(loadEnrichment('A1', '6'));
    const enrichment = await loadEnrichment('A1', 6);
    expect(enrichment.draft).toBe(true);
    expect(enrichment.exercises.easy.length).toBeGreaterThan(0);
    expect((await loadLesson('A1', 6)).objectives).toEqual(enrichment.objectives);
  });

  it('leçon sans enrichissement : null, sans téléchargement', async () => {
    const enrichments = { './enrichments/a1/6.js': vi.fn().mockResolvedValue({ default: { draft: true } }) };
    const loader = createContentLoader({ A1: vi.fn().mockResolvedValue({ default: [{ id: 5 }, { id: 6 }] }) }, enrichments);
    expect(await loader.loadEnrichment('A1', 5)).toBeNull();
    expect(loader.loadEnrichment('A1', 5)).toBe(loader.loadEnrichment('A1', 5));
    expect(enrichments['./enrichments/a1/6.js']).not.toHaveBeenCalled();
    expect(await loader.loadLesson('A1', 5)).toEqual({ id: 5 });
    expect(await loader.loadLesson('A1', 6)).toEqual({ id: 6, draft: true });
  });

  it('échec du téléchargement d’un enrichissement : gardé en cache, puis « réessayer » le relance', async () => {
    const load = vi.fn()
      .mockRejectedValueOnce(new Error('réseau coupé (simulé)'))
      .mockResolvedValue({ default: { draft: true } });
    const loader = createContentLoader({}, { './enrichments/a1/6.js': load });
    const first = loader.loadEnrichment('A1', 6);
    await expect(first).rejects.toThrow('réseau coupé');
    expect(loader.loadEnrichment('A1', 6)).toBe(first);
    loader.forgetFailedLevel('A1');
    await expect(loader.loadEnrichment('A1', 6)).resolves.toEqual({ draft: true });
    expect(load).toHaveBeenCalledTimes(2);
  });
});
