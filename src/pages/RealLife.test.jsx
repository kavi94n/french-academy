import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RealLife from './RealLife';
import CULTURE from '../data/culture';
import { getScenario, nextScenario, rolePlaySteps, SCENARIOS, sceneText } from '../lib/real-life';
import { renderWithProviders } from '../test/render';

const TAMIL = /[\u0B80-\u0BFF]/;

describe('parcours vie réelle : données', () => {
  it('identifiants uniques, niveaux A1/A2, tamoul partout, thème culture existant', () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(SCENARIOS.map((scene) => scene.id)).size).toBe(SCENARIOS.length);
    for (const scene of SCENARIOS) {
      expect(['A1', 'A2']).toContain(scene.level);
      for (const text of [scene.title.ta, scene.goal, scene.tip, scene.learner.ta, scene.partner.ta]) expect(text, scene.id).toMatch(TAMIL);
      expect(CULTURE.some((topic) => topic.id === scene.culture), scene.id).toBe(true);
      expect(scene.phrases).toHaveLength(5);
      for (const phrase of scene.phrases) expect(phrase.ta, phrase.fr).toMatch(TAMIL);
      for (const line of scene.lines) {
        expect(['learner', 'partner']).toContain(line.who);
        expect(line.ta, line.fr).toMatch(TAMIL);
      }
    }
  });

  it('jeu de rôle : au moins 3 étapes, 2 réponses fausses différentes, explication tamoule', () => {
    for (const scene of SCENARIOS) {
      const steps = rolePlaySteps(scene, () => 0);
      expect(steps.length, scene.id).toBeGreaterThanOrEqual(3);
      for (const step of steps) {
        expect(step.options).toHaveLength(3);
        expect(new Set(step.options).size, step.answer).toBe(3);
        expect(step.options).toContain(step.answer);
        expect(step.why, step.answer).toMatch(TAMIL);
        if (step.before) expect(step.before.who).toBe('partner');
      }
    }
  });

  it('recherche, scène suivante et texte complet', () => {
    const first = SCENARIOS[0];
    expect(getScenario(first.id)).toBe(first);
    expect(getScenario('inconnu')).toBeNull();
    expect(nextScenario(first)).toBe(SCENARIOS[1]);
    expect(nextScenario(SCENARIOS.at(-1))).toBeNull();
    expect(sceneText(first)).toContain(first.lines[0].fr);
  });
});

describe('parcours vie réelle : pages', () => {
  it('la liste montre une carte par scène', () => {
    renderWithProviders(<RealLife />, { route: '/vie-reelle', path: '/vie-reelle' });
    expect(screen.getAllByRole('link', { name: /பயிற்சி/ })).toHaveLength(SCENARIOS.length);
    expect(screen.getByRole('link', { name: /À la pharmacie/ })).toHaveAttribute('href', '/vie-reelle/pharmacie');
  });

  it('une scène : objectif, dialogue, jeu de rôle avec explication, lien culture et scène suivante', () => {
    const scene = getScenario('boulangerie');
    renderWithProviders(<RealLife />, { route: '/vie-reelle/boulangerie', path: '/vie-reelle/:scenarioId' });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(scene.title.ta);
    expect(screen.getByText(scene.goal)).toBeInTheDocument();

    const [first] = rolePlaySteps(scene);
    fireEvent.click(screen.getByRole('button', { name: first.answer }));
    expect(screen.getByText('✓ சரி!')).toBeInTheDocument();
    expect(screen.getByText(first.why)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /அடுத்த பதில்/ }));
    expect(screen.getByText(/கேள்வி 2 \//)).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /மேலும் படிக்க/ })).toHaveAttribute('href', '/culture/repas');
    expect(screen.getByRole('link', { name: /அடுத்த சூழல்/ })).toHaveAttribute('href', `/vie-reelle/${nextScenario(scene).id}`);
  });

  it('une mauvaise réponse montre la bonne réponse', () => {
    const scene = getScenario('pharmacie');
    renderWithProviders(<RealLife />, { route: '/vie-reelle/pharmacie', path: '/vie-reelle/:scenarioId' });
    const [first] = rolePlaySteps(scene);
    const wrong = scene.lines.find((line) => line.fr === first.answer).wrong[0];
    fireEvent.click(screen.getByRole('button', { name: wrong }));
    expect(screen.getByText(/சரியான பதில்/)).toHaveTextContent(first.answer);
  });

  it('scène inconnue : 404', () => {
    renderWithProviders(<RealLife />, { route: '/vie-reelle/inconnu', path: '/vie-reelle/:scenarioId' });
    expect(screen.getAllByText('404').length).toBeGreaterThan(0);
  });
});
