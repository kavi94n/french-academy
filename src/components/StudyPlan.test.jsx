import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

vi.mock('../hooks/useReviewItems', () => ({
  useReviewItems: () => ({ items: [{ due_at: '2000-01-01T00:00:00Z', box: 0 }], loading: false, error: '', reload: () => {} })
}));
const { default: StudyPlan } = await import('./StudyPlan');
const { getStudyPlan } = await import('../lib/study-plan');

afterEach(() => window.localStorage.clear());

function Harness() {
  const [plan, setPlan] = useState(null);
  return <StudyPlan plan={plan} onChange={setPlan} nextLesson={{ level: 'A1', lesson: { id: 8, title: 'Verbes en -ER' } }} />;
}

describe('plan d’étude (tableau de bord)', () => {
  it('choisir jours et minutes, puis voir les tâches du jour avec leurs liens', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Harness />, { auth: signedIn() });
    await user.click(screen.getByRole('radio', { name: '3 நாட்கள்' }));
    await user.click(screen.getByRole('radio', { name: '10 நிமிடம்' }));
    await user.click(screen.getByRole('button', { name: 'திட்டத்தைச் சேமி' }));
    expect(getStudyPlan()).toEqual({ days: 3, minutes: 10 });
    expect(screen.getByRole('heading', { name: /இன்றைய திட்டம் · 10 நிமிடம்/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /மீள்பார்வை \(1\)/ })).toHaveAttribute('href', '/revision');
    expect(screen.getByRole('link', { name: /Verbes en -ER/ })).toHaveAttribute('href', '/cours/A1/8');
  });
});
