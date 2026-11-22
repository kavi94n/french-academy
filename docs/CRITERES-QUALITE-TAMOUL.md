# Critères de qualité : corrections, explications tamoules et reconnaissance vocale

Ces grilles servent aux évaluateurs humains. **Aucune note n'a encore été attribuée.** Toute validation de la langue tamoule exige un enseignant de FLE tamoulophone. Une relecture automatique ne la remplace pas.

## 1. Évaluateurs

| Rôle | Profil | Charge estimée |
|---|---|---|
| R1, relecteur principal | enseignant de FLE, tamoul langue maternelle | relecture de l'interface, des 209 explications, des 14 notes existantes, rédaction ou relecture des 195 notes, notation T1 |
| R2, second avis | francophone natif, ou deuxième tamoulophone | contrôle croisé de 20 % des éléments, notation T1 |
| Élèves bêta | 5 à 10 | grille simplifiée (section 4), fiches voix |

**Accord entre évaluateurs :** sur les éléments notés deux fois, plus de 25 % d'écart sur un critère entraîne une discussion, puis une note commune.

## 2. Grille des corrections du tuteur (par réponse)

| Critère | 0 | 1 | 2 |
|---|---|---|---|
| C-1 Justesse | correction fausse, ou erreur manquée | partielle | toutes les erreurs attendues (`expected`) sont corrigées justement |
| C-2 Pas de fausse correction | une forme correcte est déclarée fausse | — | aucune |
| C-3 Note tamoule | absente alors que nécessaire, ou trompeuse | compréhensible mais maladroite | juste, claire, naturelle |
| C-4 Niveau | trop difficile ou trop simple | — | adapté au niveau du scénario |
| C-5 Format et longueur | hors format, ou plus de 3 phrases | — | `FR:` / `TA:` respectés, 1 à 3 phrases, une question de relance |

**Erreur grave**, quel que soit le score :
- une correction fausse présentée comme juste ;
- une note tamoule qui enseigne une règle fausse ;
- un contenu inadapté.

## 3. Grille des explications et des notes tamoules (par leçon)

| Critère | Échelle | Description |
|---|---|---|
| E-1 Justesse grammaticale | 0 = faux · 1 = imprécis · 2 = juste | la règle française expliquée est exacte |
| E-2 Justesse du tamoul | 0 = fautes gênantes · 1 = fautes légères · 2 = correct | orthographe, grammaire, ponctuation tamoules |
| E-3 Naturel | 0 = traduction mot à mot · 1 = compréhensible · 2 = naturel | phrases qu'un enseignant tamoulophone écrirait |
| E-4 Registre | 0 = inadapté · 2 = adapté | registre écrit standard, poli, accessible ; **noter** les termes propres à l'Inde ou au Sri Lanka |
| E-5 Terminologie | 0 = incohérente · 2 = cohérente | mêmes termes grammaticaux partout (glossaire, section 6) |
| E-6 Contraste (notes) | 0 = absent · 1 = superficiel · 2 = utile | la note explique **pourquoi** un tamoulophone se trompe, et comment l'éviter |
| E-7 Exemples | 0 = faux · 1 = peu clairs · 2 = justes et parlants | exemples français corrects, traductions tamoules justes |

**Seuils :**
- une leçon est **publiable** si E-1, E-2 et E-7 valent 2 et que toutes les autres valent au moins 1 ;
- une note est **validée** si, de plus, E-6 vaut 2 ;
- chaque leçon notée porte les initiales du relecteur et la date dans le tableau de suivi.

## 4. Grille simplifiée pour les élèves bêta (par leçon, de 1 à 5)

1. J'ai compris l'explication en tamoul.
2. Les exemples m'ont aidé.
3. Les exercices étaient au bon niveau.
4. (Si le tuteur est activé) Les corrections du tuteur étaient claires.

Plus une remarque libre : un mot ou une phrase tamoule qui « sonne mal ».

## 5. Reconnaissance et synthèse vocales

Les mesures se font sur fiches, selon `PROTOCOLE-TESTS-HUMAINS.md`.

| Mesure | Calcul | Seuil proposé |
|---|---|---|
| Taux de reconnaissance (français) | phrases correctement prononcées qui obtiennent au moins 80 %, rapportées au total (test V-4, 5 phrases par appareil et par micro) | ≥ 80 % sur Android et iOS, avec le micro intégré au calme |
| Faux positifs | phrases sans rapport qui obtiennent au moins 60 % (test V-5) | 0 |
| Score moyen des débutants | moyenne des scores V-6 | mesuré, sans seuil (sert à calibrer les seuils 85 / 60 du code) |
| Reconnaissance du tamoul (tuteur) | phrases transcrites sans erreur de sens, rapportées au total (V-8) | ≥ 70 %, sinon le micro tamoul est déconseillé |
| Synthèse française | intelligibilité de 1 à 5, par le testeur | ≥ 4 |
| Synthèse tamoule | intelligibilité et justesse de 1 à 5, par R1 | ≥ 3 pour garder le bouton, sinon il est masqué |

## 6. Plan de rédaction et de relecture des 195 notes manquantes

La liste vient de `docs/NOTES-TAMOULES-A-REDIGER.md`, générée à partir des vraies données :
- par niveau : A1 49, A2 49, B1 52, B2 45 ;
- par section : Grammaire 88, Vocabulaire 79, Conjugaison 28.

| Étape | Qui | Contenu | Contrôle |
|---|---|---|---|
| 0. Glossaire | R1 | fixer les termes tamouls (verbe, nom, article, accord, temps, mode, COD, COI, subjonctif…) à partir de ceux déjà employés dans les 14 notes et les explications | validé par R1, ajouté en tête de `src/data/tamil-notes/a1.js` en commentaire |
| 1. Relecture des 14 notes existantes | R1 | grille de la section 3 ; corrections | E-1 à E-7 notés |
| 2. Rédaction par lots | R1, ou rédacteur + R1 | lots de 15 leçons, dans l'ordre : grammaire et conjugaison A1 → A2 → B1 → B2, puis vocabulaire | `npm run check:content` (forme), puis affichage dans l'application |
| 3. Relecture croisée | R2 | 20 % de chaque lot, tiré au hasard | écart > 25 % : le lot entier est relu |
| 4. Intégration | développeur | ajout dans `src/data/tamil-notes/<niveau>.js`, `npm run test:all`, contrôle navigateur (`e2e/03-lessons`) | tests au vert ; colonne « État » mise à jour (`node scripts/audit-tamil.mjs`) |
| 5. Retours des élèves | élèves bêta | grille de la section 4 | notes < 3 : à reprendre |

**Volume :** 195 notes, réparties en 13 lots de 15.

**Format de chaque note** (identique aux existantes) :
- `contrast` : la différence français / tamoul, en 2 à 4 phrases ;
- `mistakes` : 2 à 3 erreurs typiques, sous la forme faux → juste, avec le pourquoi ;
- `examples` : 2 exemples avec traduction ;
- `tip` : facultatif.

**Priorité :** grammaire et conjugaison d'abord (116 leçons). Les leçons de vocabulaire (79) peuvent avoir des notes plus courtes, centrées sur les faux amis et la prononciation.

**Interdit :** intégrer une note non relue par R1 en la présentant comme validée.
