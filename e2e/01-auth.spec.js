// RÉEL : Supabase Auth du projet TEST (aucune simulation), sauf mention « SIMULÉ ».
import { expect, test } from '@playwright/test';
import { collectErrors, credentials, login } from './helpers';

const { a } = credentials();

test('connexion réelle, tableau de bord, essai gratuit, déconnexion', async ({ page }) => {
  const errors = collectErrors(page);
  await login(page, a);
  await expect(page.getByRole('heading', { name: /வணக்கம், Élève E2E A/ })).toBeVisible();
  // Bandeau d'accès : offre de lancement (active en TEST tant que launch_free_end est dans le futur)
  // ou, sinon, essai gratuit ouvert par le déclencheur réel.
  const launchOffer = page.getByText(/வெளியீட்டுச் சலுகை/);
  // Essai gratuit : 24 h depuis la migration 20261202000000_formules_lancement.sql (avant : un mois).
  const trial = page.getByText(/இலவசச் சோதனை: இன்னும்|இலவச முதல் மாதம்: இன்னும்/);
  await expect(launchOffer.or(trial).first()).toBeVisible();
  if (await trial.isVisible()) await expect(trial).toContainText(/2[34] மணிநேரம்|3[01] நாட்கள்/);

  // Session conservée après rechargement
  await page.reload();
  await expect(page.getByRole('heading', { name: /வணக்கம்/ })).toBeVisible();

  const menu = page.getByRole('button', { name: 'பட்டியலைத் திற' });
  if (await menu.isVisible()) await menu.click(); // mobile
  await page.getByRole('button', { name: 'வெளியேறு' }).click();
  await expect(page).toHaveURL(/\/$/); // accueil (et non la page de connexion : bug corrigé)
  if (await page.getByRole('button', { name: 'பட்டியலைத் திற' }).isVisible()) {
    await page.getByRole('button', { name: 'பட்டியலைத் திற' }).click();
  }
  await expect(page.getByRole('link', { name: 'உள்நுழைய' })).toBeVisible(); // déconnexion terminée
  await page.goto('/tableau-de-bord');
  await expect(page).toHaveURL(/\/connexion$/); // page protégée après déconnexion
  expect(errors).toEqual([]);
});

test('mot de passe faux : message tamoul (réponse réelle de Supabase)', async ({ page }) => {
  await page.goto('/connexion');
  await page.getByPlaceholder('உங்கள் மின்னஞ்சல்').fill(a.email);
  await page.getByPlaceholder('கடவுச்சொல்').fill('mauvais-mot-de-passe');
  await page.getByRole('button', { name: 'உள்நுழையுங்கள்' }).click();
  await expect(page.getByRole('alert')).toHaveText('மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.');
});

test('page protégée : retour vers la page demandée après connexion', async ({ page }) => {
  await page.goto('/profil');
  await expect(page).toHaveURL(/\/connexion$/);
  await page.getByPlaceholder('உங்கள் மின்னஞ்சல்').fill(a.email);
  await page.getByPlaceholder('கடவுச்சொல்').fill(a.password);
  await page.getByRole('button', { name: 'உள்நுழையுங்கள்' }).click();
  await expect(page).toHaveURL(/\/profil$/);
  await expect(page.getByRole('heading', { name: 'என் சுயவிவரம்' })).toBeVisible();
});

test('SIMULÉ (serveur intercepté) : inscription -> écran « vérifiez votre e-mail »', async ({ page }) => {
  // L'envoi réel d'e-mails est impossible sur TEST (pas de SMTP) : la réponse de Supabase est simulée.
  let body;
  await page.route('**/auth/v1/signup**', async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: 'x', email: body.email, user_metadata: body.data }) });
  });
  await page.goto('/inscription');
  await page.getByPlaceholder('உங்கள் முழுப் பெயர்').fill('Kavi');
  await page.getByPlaceholder('உங்கள் மின்னஞ்சல்').fill('nouvel-eleve@test.invalid');
  await page.getByPlaceholder('கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)').fill('mot-de-passe-long');
  await page.getByPlaceholder('கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்').fill('mot-de-passe-long');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'கணக்கை உருவாக்குங்கள்' }).click();
  await expect(page.getByRole('heading', { name: /மின்னஞ்சலைச் சரிபாருங்கள்/ })).toBeVisible();
  expect(body.data).toMatchObject({ full_name: 'Kavi', date_of_birth: null, phone: null, terms_version: '2026-11-22' });
});

test('SIMULÉ (serveur intercepté) : mot de passe oublié -> message d’envoi', async ({ page }) => {
  let redirect;
  await page.route('**/auth/v1/recover**', async (route) => {
    redirect = new URL(route.request().url()).searchParams.get('redirect_to');
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/mot-de-passe-oublie');
  await page.getByPlaceholder('உங்கள் மின்னஞ்சல்').fill(a.email);
  await page.getByRole('button', { name: 'இணைப்பை அனுப்பு' }).click();
  await expect(page.getByText(/இணைப்பு உங்கள் மின்னஞ்சலுக்கு அனுப்பப்பட்டது/)).toBeVisible();
  expect(redirect).toMatch(/\/nouveau-mot-de-passe$/);
});
