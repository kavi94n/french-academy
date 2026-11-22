# Scénarios : e-mail de confirmation et récupération du mot de passe

**État :**
- **BLOCKED sur TEST.** Le projet TEST n'a pas de SMTP, et les adresses de redirection Auth ne sont pas configurées.
- **Testé en réel :** les écrans de l'application, avec la réponse de Supabase simulée (`e2e/01-auth.spec.js`).
- **Testé en PGlite :** la création du profil et de l'essai à l'inscription.
- **Jamais vérifié :** l'envoi et la réception réels d'un e-mail.

**Modèles d'e-mails en tamoul, prêts (à relire par un tamoulophone) :**
- `supabase/templates/confirmation.html` ;
- `supabase/templates/recovery.html`.

## 1. Prérequis (décisions et réglages du responsable)

1. **SMTP :** choisir un fournisseur. Des offres gratuites existent ; c'est une décision, car l'adresse expéditrice et le domaine en dépendent. Puis, dans le tableau de bord du projet visé :
   - aller dans *Authentication → SMTP Settings* ;
   - renseigner l'hôte, le port, l'utilisateur, le mot de passe et l'expéditeur. **Ne jamais mettre ces secrets dans le dépôt.**
2. **URL de redirection**, dans *Authentication → URL Configuration* :
   - **TEST :** Site URL `http://localhost:5173` ; Redirect URLs `http://localhost:5173/**` et `http://localhost:5174/**` (tests automatisés) ;
   - **production :** `https://<domaine>` et `https://<domaine>/**`.
3. **Modèles :** dans *Authentication → Email Templates* :
   - coller `confirmation.html` (Confirm signup) et `recovery.html` (Reset password) ;
   - sujets : voir `supabase/config.toml`, sections `[auth.email.template.*]`.
4. **Confirmation d'e-mail :** la garder **activée** (c'est l'état de TEST : `mailer_autoconfirm = false`).
5. **Fréquence d'envoi :** garder la limite par défaut de Supabase. L'interface traduit l'erreur `over_email_send_rate_limit` en tamoul.

## 2. Scénario E-1 : inscription et confirmation

| Étape | Action | Attendu | Vérification |
|---|---|---|---|
| 1 | `/inscription` : nom, adresse **réelle de test** (boîte contrôlée par le testeur), mot de passe ×2, case des conditions | écran « 📧 மின்னஞ்சலைச் சரிபாருங்கள் » | capture |
| 2 | Ouvrir la boîte de réception (et le dossier indésirables) | e-mail « பிரெஞ்சு அகாடமி: உங்கள் கணக்கை உறுதிப்படுத்துங்கள் » reçu en moins de 2 minutes, en tamoul lisible | capture, heure de réception |
| 3 | Cliquer « என் கணக்கை உறுதிப்படுத்து » | retour sur `/tableau-de-bord`, connecté, bandeau « இலவச முதல் மாதம் … 30–31 நாட்கள் » | capture |
| 4 | SQL (lecture seule, TEST) : `select status, trial_ends_at from public.subscriptions s join auth.users u on u.id = s.user_id where u.email = '<adresse>'` | `trialing`, fin dans 1 mois | résultat de la requête |
| 5 | Recliquer le même lien | lien refusé ou expiré, sans connexion d'un tiers | capture |
| 6 | Se connecter **avant** de confirmer (autre adresse) | « உங்கள் மின்னஞ்சலை முதலில் உறுதிப்படுத்துங்கள். » | capture |
| 7 | S'inscrire deux fois avec la même adresse | aucun second compte. Supabase peut ne rien révéler (protection contre l'énumération des comptes) : noter le comportement observé. | capture |
| 8 | Lien utilisé après plus d'une heure | lien expiré ; message clair, et possibilité de recommencer | capture |

## 3. Scénario E-2 : mot de passe oublié

| Étape | Action | Attendu | Vérification |
|---|---|---|---|
| 1 | `/mot-de-passe-oublie` avec l'adresse du compte | message « …இணைப்பு உங்கள் மின்னஞ்சலுக்கு அனுப்பப்பட்டது. » | capture |
| 2 | Boîte de réception | e-mail « கடவுச்சொல்லை மாற்றுதல் » reçu, en tamoul lisible | capture, heure |
| 3 | Cliquer « புதிய கடவுச்சொல்லை அமை » | page `/nouveau-mot-de-passe` connectée | capture |
| 4 | Saisir deux mots de passe différents | « இரண்டு கடவுச்சொற்களும் ஒன்றாக இல்லை! » | capture |
| 5 | Saisir le même mot de passe que l'ancien | message tamoul `same_password` (« …பழையதிலிருந்து வேறுபட வேண்டும் ») | capture |
| 6 | Saisir un nouveau mot de passe valide | redirection vers le tableau de bord | capture |
| 7 | Se déconnecter ; se connecter avec l'**ancien** mot de passe, puis le **nouveau** | ancien refusé, nouveau accepté | captures |
| 8 | Réutiliser le lien de l'étape 3 | refusé (« இணைப்பு காலாவதியானது ») | capture |
| 9 | Demander la récupération pour une adresse **inconnue** | même message qu'à l'étape 1 (rien ne révèle si le compte existe) | capture |
| 10 | Demander 5 récupérations de suite | après la limite, message tamoul « பல மின்னஞ்சல்கள்… » | capture |

## 4. Après les scénarios

- Supprimer les comptes de test par l'interface (profil → suppression), puis vérifier `select count(*) from auth.users`.
- Reporter les résultats (PASS / FAIL / BLOCKED) dans `docs/RAPPORT-FINAL-VALIDATION.md`, section e-mails, avec les captures.
