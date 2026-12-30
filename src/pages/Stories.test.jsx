import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Stories from './Stories';
import { isNextInOrder, isScene, playSentences, STORIES } from '../lib/stories';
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

describe('scènes en images', () => {
  const scenes = STORIES.filter(isScene);

  it('données : au moins 5 scènes A1, 10 phrases avec image, identifiants « scene- »', () => {
    expect(scenes.filter((story) => story.level === 'A1').length).toBeGreaterThanOrEqual(5);
    for (const story of scenes) {
      expect(story.id).toMatch(/^scene-/);
      expect(story.sentences).toHaveLength(10);
      expect(new Set(story.sentences.map((sentence) => sentence.fr)).size).toBe(10);
      for (const sentence of story.sentences) {
        expect(sentence.img, sentence.fr).toBeTruthy();
        expect(sentence.fr).toMatch(/^[^஀-௿]+[.!?]$/);
      }
    }
  });

  it('la liste signale les scènes', () => {
    renderWithProviders(<Stories />, { route: '/histoires', path: '/histoires' });
    expect(screen.getAllByText('🖼️ படக் காட்சி')).toHaveLength(scenes.length);
  });

  it('trois modes : Lire par défaut, Écouter et Répéter', async () => {
    const user = userEvent.setup();
    const story = scenes[0];
    renderWithProviders(<Stories />, { route: `/histoires/${story.id}`, path: '/histoires/:storyId' });
    expect(screen.getByRole('tab', { name: /படியுங்கள்/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('region', { name: 'கதை' })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /கேளுங்கள்/ }));
    expect(screen.queryByRole('region', { name: 'கதை' })).not.toBeInTheDocument();
    const listen = screen.getByRole('region', { name: 'கேளுங்கள்' });
    expect(within(listen).getAllByRole('button', { name: /./ }).length).toBeGreaterThan(10);
    expect(within(listen).getByText(story.sentences[0].img, { selector: '.story-stage-img' })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /திரும்பச் சொல்லுங்கள்/ }));
    expect(screen.getByRole('region', { name: 'திரும்பச் சொல்லுங்கள்' })).toHaveTextContent(story.sentences[9].fr);
  });

  it('jeu d’ordre : une mauvaise étape est signalée, le bon ordre est validé', async () => {
    const user = userEvent.setup();
    const story = scenes[0];
    renderWithProviders(<Stories />, { route: `/histoires/${story.id}`, path: '/histoires/:storyId' });
    const game = screen.getByRole('region', { name: 'வரிசைப்படுத்துங்கள்' });
    await user.click(within(game).getByRole('button', { name: new RegExp(escapeRe(story.sentences[3].fr)) }));
    expect(within(game).getByRole('status')).toHaveTextContent('இது அடுத்த படி அல்ல');
    for (const sentence of story.sentences) {
      await user.click(within(game).getByRole('button', { name: new RegExp(escapeRe(sentence.fr)) }));
    }
    expect(within(game).getByRole('status')).toHaveTextContent('சரியான வரிசை');
    expect(within(game).getByRole('status')).toHaveTextContent('1 தவறு');
  });

  it('playSentences : phrase par phrase, arrêt propre, sans voix on s’arrête', () => {
    vi.useFakeTimers();
    const sentences = [{ fr: 'Un.' }, { fr: 'Deux.' }];
    const lines = [];
    const onEnd = vi.fn();
    const speak = vi.fn((text, { onEnd: done }) => { done(); return true; });
    playSentences(sentences, { speak, pauseMs: 10, onLine: (i) => lines.push(i), onEnd });
    vi.runAllTimers();
    expect(lines).toEqual([0, 1]);
    expect(onEnd).toHaveBeenCalledTimes(1);

    const silent = vi.fn();
    playSentences(sentences, { speak: () => false, onEnd: silent });
    expect(silent).toHaveBeenCalledWith({ noVoice: true });

    const stopEnd = vi.fn();
    const stop = playSentences(sentences, { speak: (text, { onEnd: done }) => { setTimeout(done, 5); return true; }, onEnd: stopEnd });
    stop();
    vi.runAllTimers();
    expect(stopEnd).not.toHaveBeenCalled();
    vi.useRealTimers();
    expect(isNextInOrder([0, 1], 2)).toBe(true);
    expect(isNextInOrder([0, 1], 3)).toBe(false);
  });
});

function escapeRe(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
