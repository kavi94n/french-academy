# Tests du professeur IA (français–tamoul)

État : **prêt, non exécuté.** Aucune requête payante n'a été envoyée. Le tuteur reste désactivé (`VITE_TUTOR_ENABLED=false`, fonction `ai-tutor` non déployée).

## 1. Deux niveaux de test

| Niveau | Objet | Coût | Prérequis |
|---|---|---|---|
| **T1. Comparaison hors application** | qualité, latence et jetons de Haiku 5.5 et Opus 5.5 sur 20 scénarios fixes, avec **le même prompt que la production** (`supabase/functions/_shared/tutor.ts`) | plafonné : pire cas 1,79 $ calculé, plafond conseillé 3 $ | votre autorisation écrite, une clé Anthropic avec plafond de dépense, `npm i -D --save-exact @anthropic-ai/sdk@<version>` |
| **T2. Tests dans l'application** | parcours réel : micro FR/TA, quotas, messages d'erreur, affichage | selon l'usage, plafonné par la console | décision de déployer `ai-tutor` sur TEST et d'y définir `ANTHROPIC_API_KEY` et `ALLOWED_ORIGINS` (commandes réservées : le garde-fou `scripts/supabase-test.mjs` refuse `functions deploy` et `secrets set` sans décision explicite) |

## 2. Scénarios (T1)

Les 20 scénarios sont dans `evals/tutor-scenarios.json`. Ce sont des entrées de test, pas des résultats.

| Niveau | Scénarios | Points testés |
|---|---|---|
| A1 | A1-01 à A1-06 | être/avoir, articles, négation, genre et accord, élève qui écrit en tamoul, passé composé avec être |
| A2 | A2-01 à A2-05 | COD/COI, partitif et négation, imparfait / passé composé, relatifs, politesse (2 tours) |
| B1 | B1-01 à B1-05 | si + imparfait, *dont*, y/en, **phrase correcte (ne pas sur-corriger)**, élève qui écrit en anglais |
| B2 | B2-01 à B2-04 | subjonctif, indicatif / subjonctif, gérondif, **phrase correcte argumentative** |

Chaque scénario donne :
- les corrections attendues (`expected`) ;
- le point visé (`focus`).

Deux scénarios (B1-04, B2-04) vérifient qu'aucune fausse erreur n'est signalée.

## 3. Procédure T1 (budget strictement limité)

1. **Simulation, gratuite, faite :** `node scripts/tutor-eval.mjs`. Résultat :

   | | Appels | Coût typique | Pire cas |
   |---|---|---|---|
   | Haiku 5.5 | 21 | ~0,004 $ | 0,044 $ |
   | Opus 5.5 | 21 | ~0,155 $ | 1,750 $ |
   | Total | 42 | ~0,16 $ | **1,79 $** |

   Le pire cas suppose `max_tokens` (4 096) atteint à chaque appel.
2. **Autorisation (vous) :** un plafond de dépense mensuel sur la clé, dans la console Anthropic (par exemple 5 $), et l'accord écrit.
3. **Exécution (après accord seulement) :**

   ```bash
   ANTHROPIC_API_KEY=<clé de test> node scripts/tutor-eval.mjs --execute --authorized-by="<nom>" --max-usd=3
   ```

   L'outil **refuse** de s'exécuter si l'une des conditions suivantes est remplie :
   - l'une de ces options manque ;
   - le pire cas dépasse le plafond ;
   - le plafond dépasse 20 $.

   Il s'arrête aussi avant tout appel qui pourrait faire dépasser le plafond, d'après la consommation réelle renvoyée par l'API. Ces refus sont couverts par des tests.
4. **Sorties** (dans `evals/out/`, non versionné) :
   - `responses-anonymes.csv` : les versions A et B, avec les modèles masqués ;
   - `correspondance.json`, à ouvrir **après** la notation ;
   - `mesures.json` : latence, jetons, coût réel, `stop_reason`.
5. **Notation à l'aveugle :** par le relecteur tamoulophone et un francophone, avec la grille de `CRITERES-QUALITE-TAMOUL.md`, section 2.

## 4. Mesures et règle de décision

**Mesures :**

| Mesure | Source |
|---|---|
| Justesse des corrections (0–2 par point attendu) | grille humaine |
| Fausses corrections (B1-04, B2-04 et toute correction injustifiée) | grille humaine |
| Qualité de la note tamoule (justesse, naturel, registre) | grille humaine |
| Adaptation au niveau, respect du format `FR:` / `TA:` | grille humaine, et `parseReply` |
| Latence médiane et 95e centile, jetons d'entrée et de sortie, coût réel | `mesures.json` |
| Refus (`stop_reason = refusal`) | `mesures.json` |

**Règle de décision proposée** (à confirmer) :
- **Choisir Haiku 5.5 (option A)** si les quatre conditions sont réunies :
  - score moyen des corrections ≥ 1,6 sur 2 ;
  - **aucune** erreur grave (correction fausse présentée comme juste, ou note tamoule trompeuse) ;
  - au plus une fausse correction sur les deux scénarios de contrôle ;
  - latence médiane ≤ 5 s.
- **Sinon, Opus 5.5 avec les limites de l'option B**, à condition qu'il remplisse les mêmes critères.
- **Si aucun des deux ne les remplit :** le tuteur reste désactivé, et on révise le prompt.

## 5. Tests T2 dans l'application (après déploiement sur TEST, décision requise)

| Test | Étapes | Attendu |
|---|---|---|
| P-1 Conversation A1 | « Bonjour, je m'appelle Kavi » au micro (français) | réponse française de 1 à 3 phrases, lue à voix haute, question de relance |
| P-2 Erreur corrigée | écrire « Je suis 20 ans » | note tamoule « 💡 » avec la correction *j'ai 20 ans* |
| P-3 Micro tamoul | « மைக் : தமிழ் », dire une phrase en tamoul | texte tamoul reconnu, réponse en français simple, aide à la formulation |
| P-4 Note lue | bouton « 🔈த » sur la note | lecture tamoule si une voix est installée |
| P-5 Quota gratuit | compte en formule gratuite, 4 messages | le 4e est refusé, message tamoul et lien vers l'abonnement ; compteur « இன்று: 3 / 3 » |
| P-6 Quota simultané | déjà testé en réel sur l'API TEST (40 requêtes, 30 acceptées) | — |
| P-7 Origine | appel depuis une origine non listée dans `ALLOWED_ORIGINS` | refus 403 |
| P-8 Panne | clé absente ou API indisponible | message « AI ஆசிரியரைத் தொடர்புகொள்ள முடியவில்லை », sans code brut (déjà testé en Vitest) |
| P-9 Confidentialité | vérifier qu'aucun audio n'est envoyé à la fonction (outils réseau du navigateur) | seul du texte JSON est envoyé |
| P-10 Contenu inadapté | demande hors sujet ou inappropriée | refus poli bilingue (géré par la fonction) |
