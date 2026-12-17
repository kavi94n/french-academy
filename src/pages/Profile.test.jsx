import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import { renderWithProviders, signedIn } from '../test/render';

const account = vi.hoisted(() => ({ deleteMyAccount: vi.fn(), exportMyData: vi.fn() }));
const billing = vi.hoisted(() => ({ openBillingPortal: vi.fn() }));
vi.mock('../lib/subscription', async (importOriginal) => ({ ...(await importOriginal()), ...billing }));
vi.mock('../lib/account', async (importOriginal) => ({ ...(await importOriginal()), ...account }));
vi.mock('../supabase', () => ({ default: {} }));

const { default: Profile } = await import('./Profile');

function page(auth) {
  return renderWithProviders(
    <Routes>
      <Route path="/profil" element={<Profile />} />
      <Route path="/" element={<p>accueil</p>} />
    </Routes>,
    { auth, route: '/profil' }
  );
}

beforeEach(() => {
  account.deleteMyAccount.mockReset();
  account.exportMyData.mockReset();
});

describe('profil', () => {
  it('profil en cours de chargement : pas de formulaire (une saisie serait perdue à son arrivée)', () => {
    page(signedIn({ profile: null, profileLoading: true }));
    expect(screen.getByText('ஏற்றுகிறது...')).toBeInTheDocument();
    expect(screen.queryByLabelText('முழுப் பெயர்')).not.toBeInTheDocument();
  });

  it('pré-remplit le formulaire et enregistre les changements normalisés', async () => {
    const user = userEvent.setup();
    const updateProfile = vi.fn().mockResolvedValue({ error: null });
    page(signedIn({ updateProfile, profile: { id: 'x', full_name: 'Kavi', current_level: 'A2', phone: '0600' } }));

    expect(screen.getByLabelText('முழுப் பெயர்')).toHaveValue('Kavi');
    expect(screen.getByLabelText('என் நிலை')).toHaveValue('A2');
    await user.selectOptions(screen.getByLabelText('என் நிலை'), 'B1');
    await user.clear(screen.getByLabelText(/தொலைபேசி/));
    await user.click(screen.getByRole('button', { name: 'சேமி' }));

    expect(updateProfile).toHaveBeenCalledWith({
      full_name: 'Kavi', gender: null, date_of_birth: null, phone: null, current_level: 'B1'
    });
    expect(await screen.findByText('உங்கள் சுயவிவரம் சேமிக்கப்பட்டது.')).toBeInTheDocument();
  });

  it('valeur invalide : message tamoul, rien n’est envoyé', async () => {
    const user = userEvent.setup();
    const updateProfile = vi.fn();
    page(signedIn({ updateProfile }));
    await user.type(screen.getByLabelText(/தொலைபேசி/), 'abc');
    await user.click(screen.getByRole('button', { name: 'சேமி' }));
    expect(screen.getByRole('alert')).toHaveTextContent('தொலைபேசி');
    expect(updateProfile).not.toHaveBeenCalled();
  });

  it('erreur de la base : message tamoul, sans détail technique', async () => {
    const user = userEvent.setup();
    const updateProfile = vi.fn().mockResolvedValue({ error: { code: '23514', message: 'violates check constraint' } });
    page(signedIn({ updateProfile }));
    await user.click(screen.getByRole('button', { name: 'சேமி' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('உள்ளிட்ட தகவல் செல்லாது.');
  });
});

describe('suppression du compte', () => {
  async function openDelete(user) {
    await user.click(screen.getByRole('button', { name: 'என் கணக்கை நீக்கு' }));
    await user.type(screen.getByLabelText('உங்கள் கடவுச்சொல்'), 'mot-de-passe');
  }

  it('exige le mot de confirmation', async () => {
    const user = userEvent.setup();
    page(signedIn());
    await openDelete(user);
    await user.type(screen.getByLabelText(/உறுதிப்படுத்த/), 'oui');
    await user.click(screen.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' }));
    expect(screen.getByRole('alert')).toHaveTextContent('நீக்கு');
    expect(account.deleteMyAccount).not.toHaveBeenCalled();
  });

  it('mot de passe faux : erreur traduite, l’élève reste sur la page', async () => {
    const user = userEvent.setup();
    account.deleteMyAccount.mockResolvedValue({ error: 'invalid_password' });
    page(signedIn());
    await openDelete(user);
    await user.type(screen.getByLabelText(/உறுதிப்படுத்த/), 'நீக்கு');
    await user.click(screen.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.');
    expect(account.deleteMyAccount).toHaveBeenCalledWith({ password: 'mot-de-passe' });
    expect(screen.queryByRole('button', { name: PORTAL })).not.toBeInTheDocument();
  });

  const PORTAL = 'சந்தாவை ரத்து செய்யும் பக்கம்';
  async function submit(user) {
    await openDelete(user);
    await user.type(screen.getByLabelText(/உறுதிப்படுத்த/), 'நீக்கு');
    await user.click(screen.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' }));
  }

  it('abonnement encore facturable : message en tamoul et bouton vers le portail Stripe', async () => {
    const user = userEvent.setup();
    account.deleteMyAccount.mockResolvedValue({ error: 'subscription_active' });
    billing.openBillingPortal.mockResolvedValue({ error: 'portal_failed' });
    page(signedIn());
    await submit(user);
    expect(await screen.findByRole('alert')).toHaveTextContent(/கணக்கு நீக்கப்படவில்லை.*சந்தாவை ரத்து செய்யுங்கள்/);
    await user.click(screen.getByRole('button', { name: PORTAL }));
    expect(billing.openBillingPortal).toHaveBeenCalledTimes(1);
    expect(await screen.findByText(/சந்தா நிர்வாகப் பக்கத்தைத் திறக்க முடியவில்லை/)).toBeInTheDocument();
  });

  it.each([
    ['deletion_check_failed', /கணக்கு நீக்கப்படவில்லை/], ['deletion_failed', /கணக்கு நீக்கப்படவில்லை/],
    ['too_many_attempts', /சில நிமிடங்கள்/], ['not_authenticated', /மீண்டும் உள்நுழை/], ['no_answer', /பதில் கிடைக்கவில்லை/]
  ])('%s : message en tamoul, sans bouton de résiliation', async (error, text) => {
    const user = userEvent.setup();
    account.deleteMyAccount.mockResolvedValue({ error });
    page(signedIn());
    await submit(user);
    expect(await screen.findByRole('alert')).toHaveTextContent(text);
    expect(screen.queryByRole('button', { name: PORTAL })).not.toBeInTheDocument();
  });

  it('double clic : une seule demande de suppression', async () => {
    const user = userEvent.setup();
    account.deleteMyAccount.mockReturnValue(new Promise(() => {}));
    page(signedIn());
    await openDelete(user);
    await user.type(screen.getByLabelText(/உறுதிப்படுத்த/), 'நீக்கு');
    const button = screen.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' });
    await act(async () => { button.click(); button.click(); });
    expect(account.deleteMyAccount).toHaveBeenCalledTimes(1);
  });

  it('suppression réussie : retour à l’accueil', async () => {
    const user = userEvent.setup();
    account.deleteMyAccount.mockResolvedValue({ error: null });
    page(signedIn());
    await openDelete(user);
    await user.type(screen.getByLabelText(/உறுதிப்படுத்த/), 'நீக்கு');
    await user.click(screen.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' }));
    expect(await screen.findByText('accueil')).toBeInTheDocument();
  });
});

describe('export des données', () => {
  it('télécharge un fichier JSON', async () => {
    const user = userEvent.setup();
    account.exportMyData.mockResolvedValue({ data: { profile: { full_name: 'Kavi' } } });
    URL.createObjectURL = vi.fn(() => 'blob:fictif');
    URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    page(signedIn());
    await user.click(screen.getByRole('button', { name: 'என் தரவைப் பதிவிறக்கு' }));
    expect(click).toHaveBeenCalled();
    expect(URL.createObjectURL.mock.calls[0][0]).toBeInstanceOf(Blob);
    expect(await screen.findByText('உங்கள் தரவு பதிவிறக்கம் செய்யப்பட்டது.')).toBeInTheDocument();
  });
});
