import { describe, expect, it, vi } from 'vitest';
import { createContentLoader, loadLesson, loadLevelLessons } from './content-loader';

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
  it.each(['A1', 'A2', 'B1', 'B2'])('%s : mêmes leçons que l’agrégateur, illustrations résolues', async (level) => {
    const lessons = await loadLevelLessons(level);
    const expected = lessonsByLevel[level].map((lesson) => ({ ...lesson, ...getLessonVisuals(level, lesson) }));
    expect(lessons).toEqual(expected);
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
