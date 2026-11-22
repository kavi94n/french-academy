import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TamilNotes from './TamilNotes';
import { loadLesson } from '../data/content-loader';
import { renderWithProviders } from '../test/render';

describe('notes pour tamoulophones', () => {
  it('arrivent dans le contenu chargé par niveau (A1-6 être/avoir)', async () => {
    const lesson = await loadLesson('A1', 6);
    expect(lesson.tamilNotes.contrast).toMatch(/être/);
    expect((await loadLesson('A1', 1)).tamilNotes).toBeUndefined();
  });

  it('affichent contraste, erreurs (faux barré -> juste), exemples et astuce', async () => {
    const { tamilNotes } = await loadLesson('A1', 6);
    renderWithProviders(<TamilNotes notes={tamilNotes} />);
    expect(screen.getByRole('heading', { name: /தமிழ் பேசுபவர்களுக்கு/ })).toBeInTheDocument();
    expect(screen.getByText('Je étudiant.').tagName).toBe('S');
    expect(screen.getByText('J’ai vingt ans.')).toBeInTheDocument();
    expect(screen.getByText(/avoir faim, avoir soif/)).toBeInTheDocument();
  });

  it('rien sans notes', () => {
    const { container } = renderWithProviders(<TamilNotes notes={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });
});
