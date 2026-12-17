import { describe, expect, it } from 'vitest';

const TAMIL = /[஀-௿]/;
const modules = {
  ...import.meta.glob('./content/*.js', { eager: true }),
  ...import.meta.glob('./original/*.js', { eager: true }),
};

describe('Questions de quiz : français d’abord, puis (tamoul)', () => {
  const questions = Object.entries(modules).flatMap(([file, mod]) =>
    (mod.default ?? []).flatMap((lesson) => (lesson.quiz ?? []).map((q) => ({ file, id: lesson.id, q }))));

  it('trouve des questions', () => {
    expect(questions.length).toBeGreaterThan(100);
  });

  it('chaque question en tamoul seul a une version française sans tamoul', () => {
    for (const { file, id, q } of questions) {
      const label = `${file} #${id} — ${q.question}`;
      if (q.fr !== undefined) expect(q.fr, label).not.toMatch(TAMIL);
      const latin = q.question.replace(/«[^»]*»|"[^"]*"/g, '');
      const tamilOnly = TAMIL.test(q.question) && !/[a-zàéèçêâ]{4,}/i.test(latin);
      if (tamilOnly) expect(q.fr, label).toBeTruthy();
    }
  });
});
