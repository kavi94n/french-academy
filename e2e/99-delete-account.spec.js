// RÉEL : suppression des comptes fictifs par l'interface (RGPD art. 17). Exécuté en DERNIER :
// il nettoie aussi le projet TEST. L'abonnement « payant » de A est simulé en base (identifiants
// Stripe fictifs, aucun appel à Stripe) pour vérifier le blocage de la suppression.
import { expect, test } from '@playwright/test';
import { credentials, login, runTestSql } from './helpers';

const { a, b } = credentials();

test.describe.configure({ mode: 'serial' });

async function deleteThroughUi(page, user) {
  await page.goto('/profil');
  await page.getByRole('button', { name: 'என் கணக்கை நீக்கு' }).click();
  await page.getByLabel('உங்கள் கடவுச்சொல்').fill(user.password);
  await page.getByLabel(/உறுதிப்படுத்த/).fill('நீக்கு');
  await page.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' }).click();
}

async function loginFails(page, user) {
  await page.goto('/connexion');
  await page.getByPlaceholder('உங்கள் மின்னஞ்சல்').fill(user.email);
  await page.getByPlaceholder('கடவுச்சொல்').fill(user.password);
  await page.getByRole('button', { name: 'உள்நுழையுங்கள்' }).click();
  await expect(page.getByRole('alert')).toHaveText('மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.');
}

test('mauvais mot de passe : rien n’est supprimé', async ({ page }) => {
  await login(page, b);
  await page.goto('/profil');
  await page.getByRole('button', { name: 'என் கணக்கை நீக்கு' }).click();
  await page.getByLabel('உங்கள் கடவுச்சொல்').fill('pas-le-bon');
  await page.getByLabel(/உறுதிப்படுத்த/).fill('நீக்கு');
  await page.getByRole('button', { name: 'நிரந்தரமாக நீக்கு' }).click();
  await expect(page.getByRole('alert')).toHaveText('மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'என் சுயவிவரம்' })).toBeVisible();
});

test('abonnement payant actif : suppression refusée avec explication, puis acceptée après résiliation', async ({ page }) => {
  runTestSql(`update public.subscriptions set status = 'active', current_period_end = now() + interval '1 month',
    stripe_customer_id = 'cus_e2e_fictif', stripe_subscription_id = 'sub_e2e_fictif' where user_id = '${a.id}';`);
  await login(page, a);
  await deleteThroughUi(page, a);
  await expect(page.getByRole('alert')).toContainText('சந்தாவை ரத்து செய்யுங்கள்');

  runTestSql(`update public.subscriptions set cancel_at_period_end = true where user_id = '${a.id}';`);
  await deleteThroughUi(page, a);
  await expect(page).toHaveURL(/\/$/);
  await loginFails(page, a);
});

test('élève en essai : suppression directe, connexion ensuite impossible', async ({ page }) => {
  await login(page, b);
  await deleteThroughUi(page, b);
  await expect(page).toHaveURL(/\/$/);
  await loginFails(page, b);
});
