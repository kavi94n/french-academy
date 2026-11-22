# Recommandation : quotas du tuteur et tarifs

**Proposition à décider par le responsable. Rien n'est activé :** Stripe reste sans compte ni clé (`VITE_PAYMENTS_ENABLED=false`), le tuteur reste désactivé (`VITE_TUTOR_ENABLED=false`), et la table `plans` garde ses valeurs actuelles.

Les chiffres viennent de [COUTS-TUTEUR.md](COUTS-TUTEUR.md). Ce sont des estimations théoriques, sans mesure. La TVA et les frais Stripe sont à confirmer avec un comptable et sur la grille Stripe.

## Situation actuelle (valeurs par défaut)

| Formule | Niveaux | Tuteur | Prix |
|---|---|---|---|
| Essai (1er mois) | A1–B2 | 30 messages/jour (limite premium) | gratuit |
| `free` | A1 | 3/jour | gratuit |
| `premium` | A1–B2 | 30/jour | 4,99 €/mois |

**Risque :** avec Opus 5.5, un élève au maximum coûte environ 10,8 $ par mois. Cela vaut pour les élèves premium **et pour ceux en essai gratuit**, sans aucune recette pendant l'essai.

## Option A : tuteur sur Haiku 5.5 (recommandée, sous réserve de l'essai de qualité)

| Formule | Tuteur | Prix | Coût IA maximal estimé par élève |
|---|---|---|---|
| Essai | 20/jour | gratuit | ~0,18 $/mois |
| `free` | 3/jour | gratuit | ~0,03 $/mois |
| `premium` | 30/jour | 4,99 €/mois (option annuelle : 39,99 €/an) | ~0,27 $/mois |

- **Mise en œuvre :** `supabase secrets set TUTOR_MODEL=claude-haiku-5-5`, plus une ligne `trial` dans `plans` (voir plus bas).
- **Condition :** un essai budgété (environ 20 conversations A1–B2, plafond de dépense dans la console Anthropic) doit montrer que les corrections et les notes tamoules sont justes, avec un relecteur tamoulophone.

## Option B : tuteur sur Opus 5.5

| Formule | Tuteur | Prix | Coût IA maximal estimé par élève |
|---|---|---|---|
| Essai | 5/jour | gratuit | ~1,8 $/mois |
| `free` | 0 (tuteur réservé au premium) | gratuit | 0 |
| `premium` | 10/jour | 6,99 €/mois | ~3,6 $/mois |

- **Pourquoi ces limites :** à 4,99 €, le seuil de rentabilité du coût IA seul est d'environ 15 messages/jour. Après la TVA (20 % en France, si elle s'applique) et les frais de paiement, la marge disparaît bien avant.
- **Marge :** même à 10/jour et 6,99 €, elle reste faible pour un élève très actif.

## Mesures communes recommandées

1. **Une formule `trial` distincte**, pour que l'essai n'hérite pas de la limite premium. Il faut une migration :
   - ajouter une ligne `plans` (`id = 'trial'`, niveaux A1–B2, limite choisie) ;
   - faire ouvrir l'essai sur `trial` par `start_trial` au lieu de `premium`.

   Cette migration n'est **pas** écrite : elle dépend de votre choix de limite.
2. **Plafond de dépense mensuel dans la console Anthropic**, fixé au budget décidé. En cas de dépassement, le tuteur répond « indisponible », ce qui est déjà géré par l'interface.
3. **Limiter la gratuité multiple :**
   - garder la confirmation d'e-mail (déjà active) ;
   - ajouter un CAPTCHA à l'inscription (service gratuit) ;
   - surveiller les inscriptions par domaine d'e-mail.
4. **Mesurer avant d'ajuster :** relever `usage.input_tokens` et `usage.output_tokens` des réponses pendant le premier mois, puis recalculer avec `node scripts/cost-scenarios.mjs`, après y avoir remplacé les volumes.
5. **Afficher les prix TTC** (obligation d'information du consommateur) et le mode de renouvellement sur `/abonnement`. La page indique déjà l'absence de facturation automatique après l'essai.
6. **Stripe, plus tard :**
   - d'abord en mode test (`sk_test_…`, carte 4242 4242 4242 4242) ;
   - puis activation réelle seulement après validation des pages légales et de la fiscalité (TVA, régime OSS pour les clients européens hors de France : à vérifier par un comptable).

## Décision attendue

| Choix | A (Haiku) | B (Opus) |
|---|---|---|
| Modèle | `claude-haiku-5-5` | `claude-opus-5-5` |
| Limites essai / free / premium (par jour) | 20 / 3 / 30 | 5 / 0 / 10 |
| Prix premium | 4,99 €/mois (et 39,99 €/an) | 6,99 €/mois |
| Prérequis | essai de qualité concluant | aucun (qualité supposée supérieure, non mesurée) |
