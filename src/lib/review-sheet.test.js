import { afterEach, describe, expect, it } from 'vitest';
import {
  cultureItems, getChecked, glossaryItems, lessonItems, placementItems, realLifeItems, reportExcerpt, saveChecked, storyItems
} from './review-sheet';

afterEach(() => window.localStorage.clear());

describe('feuille de relecture', () => {
  it('chaque partie a des éléments à clés uniques, avec du tamoul', () => {
    const lessons = [{ id: 1, french: 'L’alphabet', title: 'எழுத்துகள்', explanation: ['விளக்கம்'], vocabulary: [{ fr: 'A', ta: 'ஆ' }] }];
    const all = [...placementItems(), ...lessonItems(lessons), ...storyItems(), ...glossaryItems(), ...cultureItems(), ...realLifeItems()];
    expect(placementItems()).toHaveLength(24);
    expect(lessonItems(lessons)).toHaveLength(3);
    expect(new Set(all.map((item) => item.key)).size).toBe(all.length);
    for (const item of all) expect(item.ta.join(' ')).toMatch(/[\u0B80-\u0BFF]/);
  });

  it('coches mémorisées ; extrait de signalement avec l’origine, 300 caractères au plus', () => {
    saveChecked(new Set(['placement:a1-etre']));
    expect(getChecked().has('placement:a1-etre')).toBe(true);
    const item = { where: 'Leçon A1-3', fr: 'x'.repeat(400), ta: [] };
    expect(reportExcerpt(item).startsWith('[Leçon A1-3] ')).toBe(true);
    expect(reportExcerpt(item)).toHaveLength(300);
  });
});
