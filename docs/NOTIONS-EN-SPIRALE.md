# Notions reprises d'un niveau à l'autre : ce que chaque leçon doit ajouter

Date : 22/11/2026. **Statut : proposition, à valider par l'enseignant.**

Le programme revoit volontairement certaines notions à plusieurs niveaux (principe P9, `RECHERCHE-PEDAGOGIQUE.md`). La lecture des explications actuelles montre que plusieurs reprises **répètent presque mot pour mot** la leçon précédente. Cela n'apporte rien à l'élève et lui fait perdre du temps.

**Règle de rédaction :** une leçon de reprise commence par 2 ou 3 lignes de rappel (avec un lien vers la leçon précédente), puis enseigne **uniquement** ce qui est nouveau à ce niveau. Ses exercices portent surtout sur la nouveauté. Aucun identifiant n'est modifié.

Constat : « quasi identique » signifie que les règles et les exemples de la seconde leçon sont déjà dans la première.

| Notion | Leçons | Constat (22/11/2026) | Leçon 1 : garder | Leçon de reprise : ajouter |
|---|---|---|---|---|
| Futur proche | A1-41 → A2-5 | quasi identique | aller + infinitif, négation, marqueurs (ce soir, demain) | futur proche ou futur simple ; futur proche avec verbe pronominal (je vais me lever) ; intention et prédiction ; passé récent en miroir (venir de) |
| Passé composé | A1-42 → A2-1 → A2-33 | A2-1 quasi identique à A1-42 | A1-42 : avoir + participes en -é, -i ; être pour aller, venir, partir | A2-1 : participes irréguliers courants, négation (je n'ai pas mangé), place des adverbes (j'ai bien dormi), raconter une journée · A2-33 : les 16 verbes avec être, accord, verbes pronominaux |
| Pronoms y et en | A2-14 → B1-8 | B1-8 ajoute peu (penser à, il n'y en a plus) | lieu (y), quantité (en), négation | y / en avec des verbes à préposition (penser à, s'occuper de, avoir besoin de) ; à + personne → lui, pas y ; y et en au passé composé et avec l'infinitif ; expressions figées (on y va, je m'en vais, ça y est) |
| COD et COI | A2-9 → B1-11 | progression correcte | le, la, les, lui, leur au présent | passé composé et accord avec le COD ; avec l'infinitif ; liste des verbes COD / COI qui piègent les tamoulophones (aider, téléphoner à, demander à) |
| Double pronominalisation | B1-12 → B2-18 | progression correcte | ordre des pronoms au présent, impératif affirmatif | passé composé avec accord, infinitif, impératif négatif, y + en, registre oral (« je lui ai dit » au lieu de « je le lui ai dit ») |
| Pronoms relatifs | A2-15 → B1-4 → B1-17 | B1-4 répète qui, que, où | A2-15 : qui, que, où | B1-4 : **dont** seul, avec ses verbes (parler de, avoir besoin de) · B1-17 : ce qui, ce que, ce dont, préposition + qui. Les relatifs composés (lequel, auquel) restent en B2-19 |
| Futur simple | A2-36 → B1-3 | B1-3 répète les formes | formes régulières et irréguliers principaux | quand / dès que + futur ; futur dans les projets et les promesses écrites ; lien avec si + présent (B1-24) ; futur antérieur annoncé (B1-34) |
| Conditionnel | A2-39 → B1-6 → B2-14 | progression correcte | A2-39 : je voudrais, j'aimerais (politesse) | B1-6 : formation complète, conseil, souhait · B2-14 : conditionnel passé, regret, reproche, information non confirmée (presse) |
| Subjonctif | B1-36 → B2-1 → B2-11 → B2-12 | **B2-1 quasi identique à B1-36** | B1-36 : formation, déclencheurs principaux (il faut que, je veux que) | B2-1 : émotions, doute, conjonctions (bien que, pour que, avant que, à moins que), subjonctif ou infinitif selon le sujet (je veux partir / je veux que tu partes) · B2-11 : subjonctif passé · B2-12 : indicatif ou subjonctif |
| Voix passive | B1-27 → B2-3 | **B2-3 plus simple que B1-27** | formation être + participe, par, accord, on | passif à tous les temps (avait été, sera, aurait été), de ou par (être aimé de), se faire + infinitif, se + verbe à sens passif (ça se mange), passif dans la presse et l'administration |
| Discours indirect | B1-26 → B2-5 | B2-5 quasi identique à B1-26 | concordance des temps, pronoms, marqueurs de temps, questions, ordres | verbes introducteurs nuancés (affirmer, prétendre, reconnaître, nier), discours indirect libre, rapporter des propos dans un texte argumenté (selon, d'après) |
| Gérondif | B1-28 → B2-6 | **B2-6 identique à B1-28** | formation, simultanéité, manière, condition, tout en | B2-6 : gérondif ou participe présent ou adjectif verbal (renvoi B2-21), gérondif passé (en ayant fini), concession avec tout en, registre écrit |
| Connecteurs logiques | B1-30 → B2-4 | B2-4 couvre cause, conséquence, opposition à un niveau B1 | B1-30 : ordre, addition, exemple, reformulation, conclusion | B2-4 : connecteurs soutenus et leur ponctuation (en revanche, néanmoins, dès lors, or, ainsi), articulation d'un paragraphe argumenté ; renvoi vers B2-25 (cause et conséquence complexes) |

## Effet sur le programme

- Aucune leçon n'est supprimée ni renumérotée : la progression des élèves y est rattachée.
- Le titre tamoul et la description de chaque leçon de reprise devront annoncer la nouveauté (par exemple « Futur proche : approfondissement »). Cela modifie `lesson-index.json`, à régénérer avec `npm run build:index`.
- Ce tableau sert de consigne de rédaction pour les lots concernés (plan 1).

## Questions pour l'enseignant

1. Les contenus « à ajouter » sont-ils au bon niveau (A2, B1, B2) ?
2. Faut-il fusionner, dans l'affichage, certaines reprises trop proches (par exemple B1-28 et B2-6) ? Une fusion d'affichage reste possible sans toucher aux identifiants.
