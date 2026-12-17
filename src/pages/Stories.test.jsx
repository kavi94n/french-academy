import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Stories from './Stories';
import { STORIES } from '../lib/stories';
import { renderWithProviders } from '../test/render';

describe('histoires graduées', () => {
  it('la liste montre les histoires A1 et A2', () => {
    renderWithProviders(<Stories />, { route: '/histoires', path: '/histoires' });
    expect(screen.getByRole('link', { name: /Le marché du samedi/ })).toHaveAttribute('href', '/histoires/marche-du-samedi');
    expect(screen.getByRole('link', { name: /Un voyage en train/ })).toBeInTheDocument();
  });

  it('lecture : traduction masquée puis montrée, questions corrigées, histoire suivante', async () => {
    const user = userEvent.setup();
    const story = STORIES[0];
    renderWithProviders(<Stories />, { route: `/histoires/${story.id}`, path: '/histoires/:storyId' });
    expect(screen.queryByText(story.sentences[0].ta)).not.toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: 'தமிழ்' })[0]);
    expect(screen.getByText(story.sentences[0].ta)).toBeInTheDocument();

    const first = screen.getByRole('group', { name: new RegExp(story.questions[0].prompt) });
    await user.click(within(first).getByRole('button', { name: story.questions[0].options[1] }));
    expect(within(first).getByRole('status')).toHaveTextContent(`சரியான விடை: ${story.questions[0].options[0]}`);
    expect(screen.getByRole('link', { name: /அடுத்த கதை/ })).toHaveAttribute('href', `/histoires/${STORIES[1].id}`);
  });

  it('histoire inconnue : page 404', () => {
    renderWithProviders(<Stories />, { route: '/histoires/inconnue', path: '/histoires/:storyId' });
    expect(screen.getAllByText('404').length).toBeGreaterThan(0);
  });

  it('données : tamoul partout, 3 questions à 4 choix distincts, identifiants uniques', () => {
    expect(new Set(STORIES.map((story) => story.id)).size).toBe(STORIES.length);
    for (const story of STORIES) {
      expect(story.title.ta).toMatch(/[\u0B80-\u0BFF]/);
      expect(story.note).toMatch(/[\u0B80-\u0BFF]/);
      for (const sentence of story.sentences) expect(sentence.ta, sentence.fr).toMatch(/[\u0B80-\u0BFF]/);
      expect(story.questions).toHaveLength(3);
      for (const question of story.questions) {
        expect(question.fr, question.prompt).toMatch(/^[^஀-௿]+$/); // question en français d’abord
        expect(question.prompt).toMatch(/[\u0B80-\u0BFF]/);
        expect(new Set(question.options).size).toBe(4);
      }
    }
  });
});
