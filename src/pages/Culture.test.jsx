import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Culture from './Culture';
import TOPICS from '../data/culture';
import { renderWithProviders } from '../test/render';

describe('culture française', () => {
  it('la liste montre les 6 thèmes', () => {
    renderWithProviders(<Culture />, { route: '/culture', path: '/culture' });
    expect(screen.getAllByRole('link', { name: /வாக்கியங்கள்/ })).toHaveLength(TOPICS.length);
    expect(screen.getByRole('link', { name: /Santé et urgences/ })).toHaveAttribute('href', '/culture/sante');
  });

  it('un thème : explications, comparaison, phrases traduites, lien officiel et thème suivant', () => {
    renderWithProviders(<Culture />, { route: '/culture/demarches', path: '/culture/:topicId' });
    const topic = TOPICS.find((item) => item.id === 'demarches');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(topic.title.ta);
    expect(screen.getByText(topic.phrases[0].ta)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /service-public\.fr/ })).toHaveAttribute('href', 'https://www.service-public.fr');
    expect(screen.getByRole('link', { name: /அடுத்த தலைப்பு/ })).toHaveAttribute('href', '/culture/sante');
  });

  it('thème inconnu : 404', () => {
    renderWithProviders(<Culture />, { route: '/culture/inconnu', path: '/culture/:topicId' });
    expect(screen.getAllByText('404').length).toBeGreaterThan(0);
  });

  it('données : tamoul partout, 5 phrases traduites, identifiants uniques', () => {
    expect(new Set(TOPICS.map((topic) => topic.id)).size).toBe(TOPICS.length);
    for (const topic of TOPICS) {
      for (const text of [topic.title.ta, topic.compare, topic.fact, ...topic.text]) expect(text).toMatch(/[\u0B80-\u0BFF]/);
      expect(topic.phrases).toHaveLength(5);
      for (const phrase of topic.phrases) expect(phrase.ta, phrase.fr).toMatch(/[\u0B80-\u0BFF]/);
    }
  });
});
