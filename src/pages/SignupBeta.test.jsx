import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedOut } from '../test/render';

// Bêta privée activée pour ce fichier seulement.
vi.stubEnv('VITE_BETA_PRIVATE', 'true');
const auth = vi.hoisted(() => ({ signUp: vi.fn() }));
vi.mock('../supabase', () => ({ default: { auth } }));
const { default: Signup } = await import('./Signup');

describe('bêta privée activée', () => {
  it('avis affiché ; adresse non invitée refusée par la base -> message tamoul explicite', async () => {
    const user = userEvent.setup();
    auth.signUp.mockResolvedValue({ data: {}, error: { code: 'unexpected_failure', message: 'Database error saving new user' } });
    renderWithProviders(<Signup />, { auth: signedOut, route: '/inscription' });
    expect(screen.getByRole('note')).toHaveTextContent('அழைப்பு பெற்ற மின்னஞ்சல்');
    await user.type(screen.getByPlaceholderText('உங்கள் முழுப் பெயர்'), 'Kavi');
    await user.type(screen.getByPlaceholderText('உங்கள் மின்னஞ்சல்'), 'intrus@test.invalid');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)'), 'mot-de-passe');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்'), 'mot-de-passe');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }));
    expect(await screen.findByText(/பீட்டாவுக்கு அழைக்கப்படவில்லை/)).toBeInTheDocument();
  });
});
