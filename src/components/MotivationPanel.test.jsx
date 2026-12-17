import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import MotivationPanel from './MotivationPanel';

const NOW = new Date(2026, 10, 28, 15, 0);
const at = (day) => new Date(2026, 10, day, 10).toISOString();

beforeEach(() => window.localStorage.clear());

describe('motivation (tableau de bord)', () => {
  it('sans activité : série à 0, objectif 0 / 1, aucun badge', () => {
    render(<MotivationPanel progress={{}} results={[]} now={NOW} />);
    expect(screen.getByText(/இன்று ஒரு பாடத்துடன் தொடங்குங்கள்/)).toBeInTheDocument();
    expect(screen.getByText('0 / 1')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /என் பதக்கங்கள் \(0 \/ 8\)/ })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem', { name: /பயிற்சி இல்லை/ })).toHaveLength(7);
  });

  it('activité aujourd’hui et hier : série de 2, objectif atteint, badge « première leçon »', () => {
    const progress = { 'A1-1': { level: 'A1', lesson_id: 1, score: 3, total: 4, completed_at: at(28) } };
    const results = [{ kind: 'skill_unit', passed: true, created_at: at(27) }];
    render(<MotivationPanel progress={progress} results={results} now={NOW} />);
    expect(screen.getByText(/🎉 இன்றைய இலக்கு முடிந்தது/)).toBeInTheDocument();
    const streak = document.querySelector('.streak-number');
    expect(streak).toHaveTextContent('2');
    const badge = screen.getByText('முதல் பாடம்').closest('li');
    expect(within(badge).getByText('✓ பெற்றுவிட்டீர்கள்')).toBeInTheDocument();
  });

  it('l’objectif du jour se choisit d’un toucher et est retenu', async () => {
    const user = userEvent.setup();
    const first = render(<MotivationPanel progress={{}} results={[]} now={NOW} />);
    await user.click(screen.getByRole('radio', { name: '3 / நாள்' }));
    expect(screen.getByRole('radio', { name: '3 / நாள்' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('0 / 3')).toBeInTheDocument();
    first.unmount();
    render(<MotivationPanel progress={{}} results={[]} now={NOW} />);
    expect(screen.getByRole('radio', { name: '3 / நாள்' })).toHaveAttribute('aria-checked', 'true');
  });

  it('le journal local compte les quiz refaits sans meilleur score', () => {
    window.localStorage.setItem('fa-activity', JSON.stringify({ '2026-11-28': 2 }));
    render(<MotivationPanel progress={{}} results={[]} now={NOW} />);
    expect(screen.getByText(/இன்றைய இலக்கு முடிந்தது/)).toBeInTheDocument();
  });
});
