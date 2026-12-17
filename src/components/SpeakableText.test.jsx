import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import SpeakableText from './SpeakableText';

describe('dictionnaire au toucher (mots touchables)', () => {
  it('toucher un mot ouvre sa fiche tamoule ; le retoucher la ferme', async () => {
    const user = userEvent.setup();
    render(<SpeakableText text="Nous parlons avec Priya." />);
    await user.click(screen.getByRole('button', { name: /«parlons»/ }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('parlons → parler = பேசு'));
    await user.click(screen.getByRole('button', { name: /«Priya»/ }));
    expect(await screen.findByText(/ஒரு நபர் அல்லது இடத்தின் பெயர்/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /«Priya»/ }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('la ponctuation et le tamoul ne sont pas des boutons', () => {
    render(<SpeakableText text="Bonjour ! — வணக்கம்" />);
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });
});
