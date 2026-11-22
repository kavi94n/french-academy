# Coûts théoriques du tuteur IA : Haiku 5.5 et Opus 5.5

Généré par `node scripts/cost-scenarios.mjs`. **Calcul théorique, aucun appel à l'API, aucune mesure** : la qualité et la latence ne sont pas comparées ici (essai budgété nécessaire, voir la recommandation). Prix par million de jetons (référence Claude API) : Opus 5.5 = 4 $ entrée, 20 $ sortie, 0,20 $ lecture du cache ; Haiku 5.5 = 0,10 $ entrée, 0,50 $ sortie (prompts ≤ 100 000 jetons). Hors TVA, hors frais Stripe.

Hypothèses : taux 1 $ = 0.92 € ; prix premium 4.99 € ; 30 jours par mois ; volumes de jetons estimés (le tamoul consomme plus de jetons que le français). Formule : (entrée × prix entrée + sortie × prix sortie) / 1 000 000.

## 1. Coût par message
| Volume | Jetons entrée | Jetons sortie | Opus 5.5 | Haiku 5.5 | Opus 5.5 avec 60 % de l'entrée lue en cache |
|---|---|---|---|---|---|
| court (début de conversation) | 800 | 150 | 0.00620 $ | 0.00015 $ | 0.00438 $ |
| moyen (estimation de référence) | 1500 | 300 | 0.012 $ | 0.00030 $ | 0.00858 $ |
| long (20 messages d’historique) | 3600 | 600 | 0.026 $ | 0.00066 $ | 0.018 $ |
| très long (réflexion abondante) | 6000 | 1200 | 0.048 $ | 0.00120 $ | 0.034 $ |

## 2. Coût mensuel par élève (volume « moyen »)
| Usage | Messages/mois | Opus 5.5 | Haiku 5.5 |
|---|---|---|---|
| gratuit, maximum (3/jour) | 90 | 1.08 $ | 0.027 $ |
| premium, usage léger (5/jour) | 150 | 1.80 $ | 0.045 $ |
| premium, usage soutenu (15/jour) | 450 | 5.40 $ | 0.135 $ |
| premium, maximum (30/jour) | 900 | 10.80 $ | 0.270 $ |

## 3. Messages couverts par un abonnement premium (4.99 €, volume « moyen », coût IA seul)
| Modèle | Messages par mois avant de perdre de l'argent | Soit par jour |
|---|---|---|
| Opus 5.5 | 451 | 15 |
| Haiku 5.5 | 18079 | 602 |

## 4. Coût mensuel total selon le nombre d'élèves actifs
Hypothèse de répartition (à mesurer) : 60 % d'élèves gratuits (1 message/jour en moyenne), 40 % premium (5 messages/jour en moyenne).

| Élèves actifs | Messages/mois | Opus 5.5 | Haiku 5.5 | Recettes premium (40 %) |
|---|---|---|---|---|
| 100 | 7 800 | 93.60 $ | 2.34 $ | 200 € |
| 1000 | 78 000 | 936.00 $ | 23.40 $ | 1996 € |
| 10000 | 780 000 | 9360.00 $ | 234.00 $ | 19960 € |

## Lecture
- Avec Opus 5.5, la limite premium actuelle (30/jour) dépasse le seuil de rentabilité : un élève au maximum coûte plus que son abonnement.
- Avec Haiku 5.5, le coût IA reste marginal à toutes les échelles de ce tableau.
- Ces chiffres doivent être remplacés par des mesures réelles (`usage.input_tokens`, `usage.output_tokens` des réponses) lors d'un essai limité et budgété.
