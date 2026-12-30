import { describe, expect, it } from 'vitest';
import registry from '../data/review-status';
import { lessonsByLevel } from '../data/lessons';
import { isPublished, lessonKey, lessonStatus, registryProblems, statusCounts, STATUSES } from './content-status';

const known = new Set(Object.entries(lessonsByLevel).flatMap(([level, lessons]) => lessons.map((lesson) => lessonKey(level, lesson.id))));

describe('circuit de validation des contenus', () => {
  it('le registre réel est valide : statuts connus, leçons existantes, relecteur et date', () => {
    expect(registryProblems(registry, known)).toEqual([]);
  });

  it('les 4 statuts dans l’ordre du circuit', () => {
    expect(STATUSES).toEqual(['brouillon', 'relu', 'valide', 'publie']);
  });

  it('sans entrée : une leçon draft reste brouillon ; le registre l’emporte', () => {
    const lesson = { id: 3, draft: true };
    expect(lessonStatus('A1', lesson, { lessons: {} })).toBe('brouillon');
    expect(lessonStatus('a1', lesson, { lessons: { 'A1-3': { status: 'relu', by: 'X', date: '2027-01-05' } } })).toBe('relu');
    expect(lessonStatus('A1', { id: 3 }, { lessons: {} })).toBe('publie');
    expect(isPublished('valide')).toBe(false);
    expect(isPublished('publie')).toBe(true);
  });

  it('repère les entrées fausses', () => {
    const problems = registryProblems({
      lessons: {
        'A1-9999': { status: 'relu', by: 'X', date: '2027-01-05' },
        'A1-1': { status: 'fini', by: 'X', date: '2027-01-05' },
        'A1-2': { status: 'valide', by: '', date: '05/01/2027' },
        'C1-1': { status: 'relu', by: 'X', date: '2027-01-05' }
      }
    }, known);
    expect(problems.join('\n')).toMatch(/A1-9999 : aucune leçon/);
    expect(problems.join('\n')).toMatch(/A1-1 : statut inconnu/);
    expect(problems.join('\n')).toMatch(/A1-2 : nom du relecteur manquant/);
    expect(problems.join('\n')).toMatch(/A1-2 : date manquante/);
    expect(problems.join('\n')).toMatch(/C1-1 : clé invalide/);
  });

  it('compte les leçons par statut (209 aujourd’hui, toutes en brouillon tant que rien n’est relu)', () => {
    const counts = statusCounts(lessonsByLevel, { lessons: {} });
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(known.size);
    expect(counts.brouillon).toBe(known.size);
  });
});
