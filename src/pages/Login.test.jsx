import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import { renderWithProviders, signedOut } from '../test/render';

const auth = vi.hoisted(() => ({ signInWithPassword: vi.fn(), signUp: vi.fn() }));
vi.mock('../supabase', () => ({ default: { auth } }));

const { default: Login } = await import('./Login');
const { default: Signup } = await import('./Signup');

function loginPage(state) {
  return renderWithProviders(
    <Routes>
      <Route path="/connexion" element={<Login />} />
      <Route path="/tableau-de-bord" element={<p>tableau de bord</p>} />
      <Route path="/tuteur" element={<p>tuteur</p>} />
    </Routes>,
    { auth: signedOut, route: { pathname: '/connexion', state } }
  );
}

async function fillLogin(user) {
  await user.type(screen.getByPlaceholderText(/மின்னஞ்சல்/), 'eleve@test.invalid');
  await user.type(screen.getByPlaceholderText(/கடவுச்சொல்/), 'mot-de-passe');
  await user.click(screen.getByRole('button', { name: /உள்நுழை/ }));
}

beforeEach(() => {
  auth.signInWithPassword.mockReset();
  auth.signUp.mockReset();
});

describe('connexion', () => {
  it('traduit en tamoul l’erreur « identifiants invalides »', async () => {
    const user = userEvent.setup();
    auth.signInWithPassword.mockResolvedValue({ error: { message: 'Invalid login credentials' } });
    loginPage();
    await fillLogin(user);
    expect(auth.signInWithPassword).toHaveBeenCalledWith({ email: 'eleve@test.invalid', password: 'mot-de-passe' });
    expect(await screen.findByText('மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.')).toBeInTheDocument();
  });

  it('après connexion, renvoie vers la page demandée avant la redirection', async () => {
    const user = userEvent.setup();
    auth.signInWithPassword.mockResolvedValue({ error: null });
    loginPage({ from: '/tuteur' });
    await fillLogin(user);
    expect(await screen.findByText('tuteur')).toBeInTheDocument();
  });
});

describe('inscription', () => {
  it('refuse deux mots de passe différents sans contacter Supabase', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<Signup />, { auth: signedOut, route: '/inscription' });
    await user.type(screen.getByPlaceholderText('உங்கள் முழுப் பெயர்'), 'Kavi');
    await user.selectOptions(container.querySelector('select'), 'female');
    await user.type(container.querySelector('input[type="date"]'), '2001-04-12');
    await user.type(screen.getByPlaceholderText(/தொலைபேசி எண்/), '0612345678');
    await user.type(screen.getByPlaceholderText('உங்கள் மின்னஞ்சல்'), 'eleve@test.invalid');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)'), 'premier-mot');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்'), 'second-mot');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }));
    expect(await screen.findByText('இரண்டு கடவுச்சொற்களும் ஒன்றாக இல்லை!')).toBeInTheDocument();
    expect(auth.signUp).not.toHaveBeenCalled();
  });
});

describe('inscription minimale (RGPD : minimisation des données)', () => {
  it('nom, e-mail et mot de passe suffisent ; les champs facultatifs partent à null', async () => {
    const user = userEvent.setup();
    auth.signUp.mockResolvedValue({ data: { session: null }, error: null });
    renderWithProviders(<Signup />, { auth: signedOut, route: '/inscription' });
    await user.type(screen.getByPlaceholderText('உங்கள் முழுப் பெயர்'), 'Kavi');
    await user.type(screen.getByPlaceholderText('உங்கள் மின்னஞ்சல்'), 'eleve@test.invalid');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)'), 'mot-de-passe');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்'), 'mot-de-passe');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }));
    expect(auth.signUp).toHaveBeenCalledTimes(1);
    expect(auth.signUp.mock.calls[0][0].options.data).toEqual({
      full_name: 'Kavi', gender: '', date_of_birth: null, phone: null, terms_version: '2026-11-22'
    });
    expect(await screen.findByText(/மின்னஞ்சலைச் சரிபாருங்கள்/)).toBeInTheDocument();
  });

  it('compte existant : erreur traduite en tamoul', async () => {
    const user = userEvent.setup();
    auth.signUp.mockResolvedValue({ data: {}, error: { code: 'user_already_exists', message: 'User already registered' } });
    renderWithProviders(<Signup />, { auth: signedOut, route: '/inscription' });
    await user.type(screen.getByPlaceholderText('உங்கள் முழுப் பெயர்'), 'Kavi');
    await user.type(screen.getByPlaceholderText('உங்கள் மின்னஞ்சல்'), 'eleve@test.invalid');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)'), 'mot-de-passe');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்'), 'mot-de-passe');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }));
    expect(await screen.findByText(/ஏற்கனவே ஒரு கணக்கு உள்ளது/)).toBeInTheDocument();
    expect(screen.queryByText(/User already registered/)).not.toBeInTheDocument();
  });
});

describe('acceptation des conditions', () => {
  it('sans case cochée : aucun compte créé', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Signup />, { auth: signedOut, route: '/inscription' });
    expect(screen.getByRole('link', { name: /விதிமுறைகளையும்/ })).toHaveAttribute('href', '/conditions');
    expect(screen.getByRole('link', { name: /தனியுரிமைக் கொள்கையையும்/ })).toHaveAttribute('href', '/confidentialite');
    await user.type(screen.getByPlaceholderText('உங்கள் முழுப் பெயர்'), 'Kavi');
    await user.type(screen.getByPlaceholderText('உங்கள் மின்னஞ்சல்'), 'eleve@test.invalid');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)'), 'mot-de-passe');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்'), 'mot-de-passe');
    await user.click(screen.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }));
    expect(auth.signUp).not.toHaveBeenCalled();
  });
});

describe('bêta privée (VITE_BETA_PRIVATE)', () => {
  it('désactivée par défaut : pas d’avis, erreur de base traduite de façon générique', async () => {
    const user = userEvent.setup();
    auth.signUp.mockResolvedValue({ data: {}, error: { code: 'unexpected_failure', message: 'Database error saving new user' } });
    renderWithProviders(<Signup />, { auth: signedOut, route: '/inscription' });
    expect(screen.queryByText(/தனிப்பட்ட பீட்டா/)).not.toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('உங்கள் முழுப் பெயர்'), 'Kavi');
    await user.type(screen.getByPlaceholderText('உங்கள் மின்னஞ்சல்'), 'intrus@test.invalid');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)'), 'mot-de-passe');
    await user.type(screen.getByPlaceholderText('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்'), 'mot-de-passe');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }));
    expect(await screen.findByText(/ஏதோ தவறு நடந்துவிட்டது/)).toBeInTheDocument();
  });
});
