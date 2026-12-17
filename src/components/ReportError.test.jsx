import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

const submit = vi.hoisted(() => vi.fn());
vi.mock('../lib/error-report', async (importOriginal) => ({ ...(await importOriginal()), submitErrorReport: submit }));
const { default: ReportError } = await import('./ReportError');

describe('bouton « பிழையைத் தெரிவி »', () => {
  it('visiteur : invité à se connecter, rien n’est envoyé', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ReportError excerpt="Je parle." />);
    await user.click(screen.getByRole('button', { name: /பிழையைத் தெரிவி/ }));
    expect(screen.getByRole('link', { name: /உள்நுழை/ })).toHaveAttribute('href', '/connexion');
    expect(submit).not.toHaveBeenCalled();
  });

  it('élève connecté : catégorie, texte proposé, commentaire, envoi confirmé', async () => {
    const user = userEvent.setup();
    submit.mockResolvedValueOnce({ id: 7 });
    renderWithProviders(<ReportError excerpt="Je parle tamoul." />, { auth: signedIn(), route: '/cours/A1/8', path: '/cours/:niveau/:lessonId' });
    await user.click(screen.getByRole('button', { name: /பிழையைத் தெரிவி/ }));
    expect(screen.getByRole('textbox', { name: /எந்த வாக்கியம்/ })).toHaveValue('Je parle tamoul.');
    await user.click(screen.getByRole('radio', { name: /பிரெஞ்சு வாக்கியம் தவறு/ }));
    await user.type(screen.getByRole('textbox', { name: /என்ன பிரச்சினை/ }), 'Il manque un mot.');
    await user.click(screen.getByRole('button', { name: 'அனுப்பு' }));
    expect(submit).toHaveBeenCalledWith({ pathname: '/cours/A1/8', category: 'french', comment: 'Il manque un mot.', excerpt: 'Je parle tamoul.' });
    expect(await screen.findByRole('status')).toHaveTextContent('எண் 7');
  });

  it('erreur du serveur : message tamoul, le formulaire reste ouvert', async () => {
    const user = userEvent.setup();
    submit.mockResolvedValueOnce({ error: { message: 'error_report_limit' } });
    renderWithProviders(<ReportError />, { auth: signedIn() });
    await user.click(screen.getByRole('button', { name: /பிழையைத் தெரிவி/ }));
    await user.type(screen.getByRole('textbox', { name: /என்ன பிரச்சினை/ }), 'x');
    await user.click(screen.getByRole('button', { name: 'அனுப்பு' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('20');
    expect(screen.getByRole('button', { name: 'அனுப்பு' })).toBeInTheDocument();
  });
});
