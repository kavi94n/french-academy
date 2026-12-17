
# Lecture audio du français : diagnostic, correction, mesures

## 1. Diagnostic (avant correction)

| Point examiné | Constat |
|---|---|
| Moteur | synthèse vocale **du navigateur** (Web Speech API, `speechSynthesis`), gratuite et locale. **Aucun fichier audio** n'est généré ni stocké : le navigateur synthétise en direct. Le lecteur audio n'est donc pas en cause. |
| Vitesse | débit fixe de **0,9 pour tous les niveaux** (`SpeakButton.jsx`), c'est-à-dire presque la vitesse normale. |
| Pauses | aucune : une phrase ou une liste entière est envoyée d'un seul bloc. Chrome ne gère pas le SSML, donc pas de balise de pause possible. |
| Choix de la voix | la première voix `fr-FR` trouvée, même si une voix naturelle (neuronale, en ligne) est disponible. Sous Windows, c'est « Microsoft Hortense », une voix locale ancienne. |
| Traitement du texte | aucun : « je / j’ », « content(e) », « … », les émojis étaient lus ou mal prononcés. |
| Stabilité | rien n'empêchait deux lectures de se chevaucher ; Chrome peut couper les énoncés longs (au-delà d'environ 15 s). |

**Mesure clé** (navigateur réel) :
- **Chrome ignore le débit** avec les voix locales de Windows : 0,8, 0,9 et 1 donnent exactement la même durée (par exemple 4 844, 4 856 et 4 848 ms pour la même phrase).
- **Edge** n'applique que 0,8 : environ −10 %, et 0,9 sonne comme 1.

**Conclusion :** ralentir par le seul débit est inefficace, et le serait encore plus en le poussant au point de déformer la voix. Le problème vient du **traitement du texte** (absence de pauses et de découpage) et du **choix de la voix**, pas du lecteur.

## 2. Correction (à la source, sans déformer la voix)

Fichiers : `src/lib/speech.js`, `SpeakButton.jsx`, `SpeechModeSelector.jsx`, `SpeakableText.jsx`, `hooks/useSpeechMode.js`, page `Lesson.jsx`.

1. **Meilleure voix disponible :** les voix naturelles (« Natural », « Online », « Neural », « Enhanced », « Premium », « Google ») et `fr-FR` passent en premier ; les voix « compact » et eSpeak en dernier. Si une voix naturelle est installée sur l'appareil, elle est utilisée automatiquement.
2. **Texte préparé pour l'oral :** les notations (/, (e), …, flèches, émojis) sont converties en pauses ou supprimées, sans changer le texte affiché.
3. **Silences réels aux coupures naturelles :**
   - le texte est découpé en phrases, puis en **groupes de souffle** (ponctuation, propositions, avant « et », « avec », « pour », « quand », « qui »…) ;
   - les groupes sont lus l'un après l'autre, chacun à la vitesse propre de la voix, avec un **vrai silence** entre eux ;
   - **on ne coupe jamais après un mot lié** à la suite (article, pronom, préposition, « c’est », « très »…), pour préserver liaisons, enchaînements et élisions : « les enfants », « nous avons », « c’est un ».
4. **Trois modes**, choisis par l'élève et mémorisés (lent par défaut en A1–A2, normal en B1–B2) :

   | Mode | Découpage | Débit demandé | Pause entre groupes / entre phrases |
   |---|---|---|---|
   | மெதுவாக (lent) | groupes de souffle d'au plus ~7 mots | 0,8 | 550 / 900 ms |
   | இயல்பாக (normal) | phrases | 1 | 250 / 250 ms |
   | பிரித்துப் படி (répétition) | groupes de 2 à 4 mots | 0,8 | 900 / 1 200 ms |

   Les débits restent entre 0,8 et 1, une plage où les voix gardent leur prosodie naturelle. Un test le vérifie.
5. **Réécouter et arrêter :** chaque bouton 🔊 relance la phrase ; pendant la lecture il devient ⏹ (arrêt).
6. **Mot isolé :** dans le vocabulaire, chaque mot français est cliquable et se lit seul, lentement.
7. **Stabilité :** chaque nouvelle lecture annule la précédente, et les segments en attente d'une lecture annulée ne sont jamais lus. L'énoncé en cours reste référencé, pour éviter que Chrome ne perde l'événement de fin.

**La voix tamoule n'a pas été modifiée :** un seul énoncé, débit 1, même choix de voix. Un test le vérifie.

## 3. Mesures avant / après (reproductibles)

Commande :

```bash
npx playwright test e2e/09-audio-french.spec.js --project=voice-chrome --project=voice-edge
```

Résultats bruts : `docs/preuves/audio-francais-*.json`.

- **Machine :** Windows 11, voix « Microsoft Hortense » (seule voix française disponible en mode automatisé).
- **Indicateur :** mots par minute, **pauses comprises**. Plus bas signifie plus lent.

| Niveau (phrase) | Avant (0,9, un bloc) | Lent | Normal | Répétition |
|---|---|---|---|---|
| A1 « Bonjour, je m’appelle Priya. J’habite à Chennai avec ma famille. » | Chrome 98 · Edge 97 | **70 · 64** | 93 · 93 | 53 · 49 |
| A2 « Hier, nous sommes allés au marché et nous avons acheté des légumes. » | 148 · 148 | **89 · 81** | 149 · 149 | 66 · 61 |
| B1 « Si j’avais plus de temps, je prendrais des cours de français le soir. » | 162 · 162 | **125 · 113** | 161 · 161 | 87 · 80 |
| B2 « Bien qu’il fasse froid, les enfants veulent absolument jouer dehors avant le dîner. » | 141 · 142 | **86 · 79** | 142 · 142 | 82 · 75 |

**Lecture des résultats :**
- **Mode lent :** de 36 à 45 % de mots par minute en moins sur les phrases A2 et B2, et 22 à 30 % en B1. Le gain vient des silences (850 à 1 950 ms par phrase), donc la voix elle-même n'est pas déformée.
- **Mode répétition :** de 49 à 87 mots par minute, avec 2,2 à 3,6 s de silence par phrase pour répéter.
- **Mode normal :** identique à la vitesse naturelle.

**Stabilité, en réel :**
- 10 lectures lancées à 50 ms d'intervalle : 9 interrompues proprement, la dernière complète ;
- une lecture complète en mode répétition se termine, et le moteur ne parle plus ensuite.

**En unitaire (Vitest) :**
- 20 lectures successives sans aucune suite fantôme ;
- arrêt en cours de lecture ;
- durée totale égale à la parole plus les pauses.

**Interface, en réel** (Chrome, Edge, émulations téléphone et tablette) :
- mode par défaut selon le niveau ;
- choix conservé après rechargement ;
- bouton lecture/arrêt ;
- réécoute ;
- mot isolé.

## 4. Limites restantes

1. **Qualité de timbre :** elle dépend des voix installées sur l'appareil. La voix Windows « Hortense » reste peu naturelle. Les voix naturelles (Edge « Denise Online (Natural) », Chrome « Google français », iOS « Amélie (améliorée) », Android Google TTS) sont choisies automatiquement quand elles existent. Elles n'étaient pas disponibles dans le navigateur automatisé (sans réseau pour les voix en ligne) : **non mesuré**.
2. **Intelligibilité :** jugée par un humain, pas par une mesure. Elle relève des tests S-1 et S-2 du protocole humain, sur Android, iOS et ordinateur.
3. **Appareils réels :** les téléphones et tablettes n'ont été testés qu'en **émulation**, avec le moteur Windows. Le comportement du débit sur Android et iOS est à vérifier (S-1, S-2).
4. **Liaisons :** le découpage les protège, mais leur réalisation dépend de la voix (une voix ancienne peut en omettre).

## 5. Solution économique proposée pour une voix de qualité constante (non mise en œuvre)

**Audio pré-généré avec un moteur de synthèse neuronale libre et local** : par exemple **Piper** (licence MIT, fonctionne hors ligne sur un ordinateur ordinaire, voix françaises disponibles sous licences libres à vérifier voix par voix).

- **Principe :**
  - générer une fois, à la construction, un fichier audio compressé (Opus ou MP3) pour chaque phrase des leçons ;
  - le mode lent est produit **par le moteur lui-même** (paramètre de durée des phonèmes), sans étirer un fichier ;
  - les pauses entre groupes restent gérées par l'application.
- **Avantages :**
  - même voix naturelle sur tous les appareils ;
  - aucun coût d'API ;
  - fonctionne hors connexion, une fois les fichiers en cache.
- **Coûts et contraintes :**
  - environ 1 250 entrées de vocabulaire, plus les exemples et les notes, soit quelques milliers de phrases et, à titre d'ordre de grandeur, quelques dizaines de Mo d'audio ;
  - un hébergement des fichiers et un temps de génération ;
  - la licence de chaque voix à valider.
- **Décision à prendre :** choix de la voix, après une écoute par le relecteur, et volume d'hébergement.
- **Repli :** la synthèse du navigateur actuelle reste disponible.
