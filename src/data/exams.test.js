// @vitest-environment node
// Contrôle des examens blancs (data/exams/<niveau>.js) : format du niveau, langues, cohérence des
// grilles d'auto-évaluation, et calcul des notes selon la règle du DELF.
import { describe, expect, it } from 'vitest';
import { englishIn, tamilShare } from '../../scripts/content-rules.mjs';
import { EXAM_FORMAT, EXAM_LEVELS, EXAM_MODES, EXAM_SECTIONS, LISTENING_TIMING, examRef, listeningPlays } from './exam-catalog';
import { answerKey, countCorrect, examOutcome, examSkillScores, formatClock, gridPoints, toSectionPoints } from '../lib/exams';
import { countWords } from '../lib/skills';

const files = import.meta.glob('./exams/*.js', { eager: true });
const entries = Object.entries(files).map(([path, module]) => ({
  path,
  level: path.match(/^\.\/exams\/([a-z0-9]+)\.js$/)?.[1]?.toUpperCase(),
  exams: module.default
}));
const TAMIL = /[஀-௿]/;
const READY = ['A1', 'A2', 'B1', 'B2']; // niveaux dont l'examen blanc n° 1 est rédigé (étape 5)

function expectTamil(text, label) {
  expect(TAMIL.test(text), `${label} : tamoul attendu`).toBe(true);
}

function checkComprehension(section, label, isListening) {
  expect(section.exercises.length, `${label} : au moins 3 exercices`).toBeGreaterThanOrEqual(3);
  const questions = section.exercises.flatMap((exercise) => exercise.questions);
  expect(questions.length, `${label} : au moins 10 questions`).toBeGreaterThanOrEqual(10);
  for (const exercise of section.exercises) {
    expect(exercise.title.fr).toBeTruthy();
    expectTamil(exercise.title.ta, `${label} titre`);
    expect(tamilShare(exercise.situation), `${label} « ${exercise.title.fr} » situation`).toBeGreaterThanOrEqual(0.7);
    if (isListening) {
      expect(exercise.lines.length).toBeGreaterThanOrEqual(2);
      for (const line of exercise.lines) expectTamil(line.ta, `${label} transcription « ${line.fr} »`);
    } else {
      expect(exercise.document.paragraphs.length).toBeGreaterThanOrEqual(1);
    }
    for (const q of exercise.questions) {
      expectTamil(q.ta, `${label} « ${q.fr} »`);
      expectTamil(q.explanation, `${label} explication « ${q.fr} »`);
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length).toBe(true);
    }
  }
}

function checkGrid(grid, label) {
  expect(grid.reduce((sum, criterion) => sum + criterion.points, 0), `${label} : grille sur 25`).toBe(25);
  for (const criterion of grid) {
    expect(tamilShare(criterion.ta), `${label} critère « ${criterion.ta} »`).toBeGreaterThanOrEqual(0.7);
    expect(Number.isInteger(criterion.points) && criterion.points > 0).toBe(true);
  }
}

describe('examens blancs (étape 5)', () => {
  it('format des quatre niveaux et quatre épreuves', () => {
    expect(EXAM_LEVELS).toEqual(['A1', 'A2', 'B1', 'B2']);
    expect(EXAM_SECTIONS.map((section) => section.key)).toEqual(['co', 'ce', 'pe', 'po']);
    for (const level of EXAM_LEVELS) {
      const format = EXAM_FORMAT[level];
      for (const key of ['co', 'ce', 'pe']) expect(format[key]).toBeGreaterThan(0);
      expect(format.po.prep).toBeGreaterThan(0);
    }
  });

  it.each(READY)('%s : un examen blanc rédigé', (level) => {
    const entry = entries.find((item) => item.level === level);
    expect(entry?.exams.length).toBeGreaterThanOrEqual(1);
  });

  it.each(entries.map((e) => [e.path, e]))('%s : forme, tamoul, aucun mot anglais', (path, entry) => {
    expect(entry.exams.map((exam) => exam.id)).toEqual(entry.exams.map((_, index) => index + 1));
    for (const exam of entry.exams) {
      const label = `${entry.level} examen ${exam.id}`;
      expectTamil(exam.title.ta, `${label} titre`);
      expect(tamilShare(exam.intro), `${label} présentation`).toBeGreaterThanOrEqual(0.7);
      expect(englishIn(exam)).toEqual([]);
      checkComprehension(exam.co, `${label} CO`, true);
      checkComprehension(exam.ce, `${label} CE`, false);
      expect(exam.pe.tasks.length).toBeGreaterThanOrEqual(1);
      for (const task of exam.pe.tasks) {
        expect(tamilShare(task.task.ta), `${label} PE consigne`).toBeGreaterThanOrEqual(0.7);
        expectTamil(task.model.ta, `${label} PE modèle`);
        if (task.fields) for (const field of task.fields) expectTamil(field.ta, `${label} champ ${field.fr}`);
        else {
          const words = countWords(task.model.paragraphs.join(' '));
          expect(words, `${label} PE modèle : longueur`).toBeGreaterThanOrEqual(task.minWords);
          if (task.maxWords) expect(words).toBeLessThanOrEqual(task.maxWords);
        }
      }
      checkGrid(exam.pe.grid, `${label} PE`);
      expect(exam.po.parts.length).toBeGreaterThanOrEqual(2);
      for (const part of exam.po.parts) {
        expect(tamilShare(part.task.ta), `${label} PO consigne`).toBeGreaterThanOrEqual(0.6);
        for (const line of part.model) expectTamil(line.ta, `${label} PO modèle « ${line.fr} »`);
      }
      checkGrid(exam.po.grid, `${label} PO`);
      expect(examRef(entry.level, exam.id)).toMatch(/^[A-Za-z0-9._-]{1,40}$/);
    }
  });

  it('écoutes : deux par document, une seule pour les interviews et bulletins du B2 ; modes et déroulé', () => {
    expect(EXAM_MODES.map((mode) => mode.key)).toEqual(['exam', 'training']);
    for (const level of EXAM_LEVELS) {
      const timing = LISTENING_TIMING[level];
      expect(timing.read > 0 && timing.pause > 0 && timing.answer > 0).toBe(true);
    }
    for (const entry of entries) {
      for (const exam of entry.exams) {
        for (const exercise of exam.co.exercises) {
          const expected = entry.level === 'B2' && /^(Interview|Flash info)/.test(exercise.title.fr) ? 1 : 2;
          expect(listeningPlays(exercise), `${entry.level} ${exam.id} ${exercise.title.fr}`).toBe(expected);
        }
      }
    }
  });

  it('notes : conversion sur 25, grilles, règle du DELF (50/100 et 5/25 par épreuve)', () => {
    expect(toSectionPoints(14, 14)).toBe(25);
    expect(toSectionPoints(7, 14)).toBe(13);
    expect(toSectionPoints(0, 14)).toBe(0);
    const grid = [{ points: 5 }, { points: 6 }, { points: 3 }, { points: 4 }, { points: 4 }, { points: 3 }];
    expect(gridPoints(grid, { 0: 2, 1: 2 })).toBeNull();
    expect(gridPoints(grid, { 0: 2, 1: 2, 2: 2, 3: 2, 4: 2, 5: 2 })).toBe(25);
    expect(gridPoints(grid, { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 })).toBe(13);
    expect(gridPoints(grid, { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 })).toBe(0);
    expect(examOutcome({ co: 15, ce: 15, pe: 10, po: 10 })).toEqual({ total: 50, passed: true, eliminated: 0 });
    expect(examOutcome({ co: 25, ce: 4, pe: 20, po: 20 })).toEqual({ total: 69, passed: false, eliminated: 1 });
    expect(examOutcome({ co: 12, ce: 12, pe: 12, po: 12 }).passed).toBe(false);
    expect(examSkillScores({ co: 20, ce: 18 })).toEqual({ co: { score: 20, total: 25 }, ce: { score: 18, total: 25 } });
    const exercises = [{ questions: [{ answer: 0 }, { answer: 1 }] }, { questions: [{ answer: 2 }] }];
    expect(countCorrect(exercises, { [answerKey(0, 0)]: 0, [answerKey(1, 0)]: 1 })).toEqual({ score: 1, total: 3 });
    expect(formatClock(125)).toBe('02:05');
    expect(formatClock(-3)).toBe('00:00');
    expect(examRef('A1', 1)).toBe('A1-blanc-1');
  });
});
