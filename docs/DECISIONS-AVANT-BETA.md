# Décisions à prendre avant la bêta privée

Chaque ligne demande une décision **personnelle, juridique ou financière** du responsable. Aucune n'a été prise à sa place. Les éléments techniques correspondants sont prêts, sauf mention contraire.

## 1. Juridique

| # | Décision | Pourquoi | Prêt côté technique |
|---|---|---|---|
| J1 | Identité de l'éditeur : particulier ou société, adresse, contact, directeur de la publication, immatriculation | mentions légales et confidentialité (LCEN, RGPD) | champs dans `src/data/legal.js`, affichés « à compléter » |
| J2 | Accord de participation à la bêta (texte à rédiger, à faire valider) | caractère expérimental, confidentialité, données, droit de quitter | plan de bêta, section 3 |
| J3 | Bêta réservée aux adultes, ou décision sur les mineurs | consentement numérique à 15 ans en France ; aucun contrôle de l'âge dans l'application | — |
| J4 | Base légale et information spécifiques à la bêta (retours, entretiens, captures) | finalité nouvelle par rapport à la politique actuelle | politique de confidentialité à compléter |
| J5 | Durée de conservation après la bêta (suppression ou conservation des comptes) | minimisation | suppression de compte et export testés en réel |
| J6 | Accepter les contrats de sous-traitance (DPA) : Supabase, fournisseur SMTP, hébergeur, et Anthropic si le tuteur est utilisé | RGPD, art. 28 | — |
| J7 | Validation par un juriste des pages légales, avec la liste des lacunes de `AUDIT-JURIDIQUE.md` | aucune certification n'a été faite | page `/mentions-legales` ajoutée |

## 2. Commercial et financier

| # | Décision | Options | Prêt côté technique |
|---|---|---|---|
| F1 | Le tuteur pendant la bêta | (a) désactivé ; (b) essai T1 seulement ; (c) T1 puis activation sur TEST | outil de comparaison plafonné, 20 scénarios |
| F2 | Budget de l'essai T1 | plafond conseillé de 3 $ (pire cas calculé : 1,79 $), plus un plafond mensuel dans la console Anthropic | refus automatique au-delà du plafond, testé |
| F3 | Modèle du tuteur | Haiku 5.5 (option A) ou Opus 5.5 (option B), selon la règle de décision de `TESTS-PROFESSEUR-IA.md` | secret `TUTOR_MODEL` |
| F4 | Quotas pendant la bêta | par exemple 10 messages par jour pour tous les invités | table `plans`, modifiable sans migration |
| F5 | Gratuité de la bêta | recommandé : gratuite, Stripe désactivé ; préciser ce qui se passe après (nouvel essai d'un mois au lancement ?) | essai d'un mois automatique |
| F6 | Prix et formules du lancement (plus tard) | `RECOMMANDATION-QUOTAS-TARIFS.md` | `plans` |
| F7 | Rémunération ou contrepartie des relecteurs et des élèves bêta | — | — |

## 3. Technique (décisions d'infrastructure)

| # | Décision | Coût | Prêt côté technique |
|---|---|---|---|
| T1 | Hébergement privé HTTPS du site (non indexé, réservé aux invités) | offres gratuites possibles | build en mode test, `public/_headers` (en-têtes testés en local) |
| T2 | Projet de base : TEST actuel, ou nouveau projet « bêta » | gratuit (offre gratuite, mise en pause si inactif) | garde-fous limités à TEST ; un autre projet demande une modification volontaire |
| T3 | Activer l'interrupteur d'invitation et saisir les adresses invitées | — | migration appliquée sur TEST, désactivée ; procédure dans le plan, section 5 |
| T4 | Offre Supabase (Pro pour la protection contre les mots de passe divulgués, pas de mise en pause) | payant | — |
| T5 | Déploiement de `ai-tutor` sur TEST (si F1 = c) | dépend de l'usage | commandes réservées, à exécuter par vous ou sur ordre explicite |

## 4. E-mails transactionnels : éléments nécessaires

Ces éléments sont **tous requis** pour que les scénarios E-1 (confirmation) et E-2 (récupération) de `SCENARIOS-EMAILS.md` puissent réussir.

| # | Élément | Décision ou action | État |
|---|---|---|---|
| E1 | Fournisseur SMTP (offre gratuite possible) | choisir le fournisseur ; accepter son DPA (J6) | ❌ |
| E2 | Domaine expéditeur (ex. `mail.<domaine>`) | posséder un domaine (achat, décision financière) | ❌ |
| E3 | SPF, DKIM et DMARC sur ce domaine | enregistrements DNS fournis par le fournisseur SMTP | ❌ |
| E4 | Adresse et nom d'expéditeur (ex. « பிரெஞ்சு அகாடமி » `<no-reply@…>`), adresse de réponse (support) | décision | ❌ |
| E5 | Identifiants SMTP saisis dans Supabase (*Authentication → SMTP*), **jamais dans le dépôt** | action du responsable | ❌ |
| E6 | Site URL et Redirect URLs : `https://<site-bêta>/**` (et `http://localhost:5173/**` pour les tests) | action du responsable | ❌ |
| E7 | Modèles en tamoul : confirmation et récupération | coller `supabase/templates/*.html` dans *Email Templates* ; relecture par R1 | ✅ prêts, non relus |
| E8 | Modèles manquants à décider : changement d'adresse e-mail, invitation, lien magique (désactivés aujourd'hui) | décider s'ils sont utiles en bêta | ⚠️ |
| E9 | Durée de validité des liens (1 h aujourd'hui) et limites d'envoi | garder les valeurs par défaut (recommandé) | ✅ |
| E10 | Test de délivrabilité (boîtes Gmail, Outlook et Yahoo ; vérifier les indésirables) | action du testeur | ❌ |
| E11 | Rebonds et plaintes : suivi dans le tableau de bord du fournisseur | action du responsable | ❌ |
| E12 | Mention dans la politique de confidentialité du fournisseur SMTP (sous-traitant) | à ajouter après le choix de E1 | ❌ |

## 5. Ressources humaines

| # | Décision |
|---|---|
| H1 | Recruter le relecteur R1 (enseignant de FLE tamoulophone) et le second avis R2 |
| H2 | Recruter 5 à 10 élèves (profils du plan, section 2) et les appareils associés |
| H3 | Désigner qui tient le canal de retours et le tri hebdomadaire des bugs |
