import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/render';
import { SAMPLE } from '../../test/lesson-extras-sample';
import { Checkpoint, Guided, SentenceBuilding, Situation } from './LessonExtras';
import { DraftNotice } from './LessonParts';

describe('rubriques facultatives : affichage', () => {
  it('une leçon sans ces rubriques n’affiche rien de plus', () => {
    const { container } = renderWithProviders(
      <><Guided lesson={{ id: 1 }} /><SentenceBuilding lesson={{ id: 1 }} level="A1" /><Situation lesson={{ id: 1 }} /><Checkpoint lesson={{ id: 1 }} /></>
    );
    expect(container.querySelectorAll('section')).toHaveLength(0);
  });

  it('exercice guidé : indices un par un, puis la réponse', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Guided lesson={SAMPLE} />);
    expect(screen.queryByText(/எழுவாய் je/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /குறிப்பு 1 \/ 2/ }));
    expect(screen.getByText(/எழுவாய் je/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /விடையைக் காட்டு/ }));
    expect(screen.getByRole('status')).toHaveTextContent('Je parle français.');
  });

  it('construction de phrases : lien vers la série du niveau', () => {
    renderWithProviders(<SentenceBuilding lesson={SAMPLE} level="A1" />);
    expect(screen.getByRole('link', { name: /série 1/ })).toHaveAttribute('href', '/cours/A1/phrases/1');
  });

  it('mise en situation : traduction à la demande', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Situation lesson={SAMPLE} />);
    expect(screen.queryByText('வணக்கம், என் பெயர் போல்.')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /மொழிபெயர்ப்பைக் காட்டு/ }));
    expect(screen.getByText('வணக்கம், என் பெயர் போல்.')).toBeInTheDocument();
    expect(screen.getByText('Présentez-vous à Paul.')).toBeInTheDocument();
  });

  it('évaluation des acquis : 5 questions', () => {
    renderWithProviders(<Checkpoint lesson={SAMPLE} />);
    expect(screen.getByRole('heading', { name: /5 கேள்விகள்/ })).toBeInTheDocument();
  });

  it('mention de relecture : brouillon affiché, leçon publiée sans mention', () => {
    const { rerender } = renderWithProviders(<DraftNotice lesson={{ id: 1, draft: true }} level="A1" />);
    expect(screen.getByRole('note')).toHaveTextContent('வரைவுப் பாடம்');
    rerender(<DraftNotice lesson={{ id: 1 }} level="A1" />);
    expect(screen.queryByRole('note')).not.toBeInTheDocument();
  });
});
