# Protocole des tests humains (appareils réels)

Ces tests **ne peuvent pas être automatisés ici**. La reconnaissance vocale ne fonctionne pas dans un navigateur piloté, aucune voix tamoule n'est installée sur l'ordinateur de développement, et il n'y a pas d'appareil Apple. Ils doivent être exécutés par une personne, de préférence un élève tamoulophone, sur l'environnement **TEST** uniquement.

## 0. Préparation

1. **Comptes de test :**
   - créer deux comptes fictifs confirmés : `node scripts/e2e-seed.mjs <fichier hors du dépôt>` ;
   - remettre les identifiants au testeur **en main propre**, jamais dans une conversation ou un ticket.
2. **Accès au site :**
   - lancer `npm run dev -- --host` sur l'ordinateur (mode test, projet TEST) ;
   - relever l'adresse locale affichée (`http://192.168.x.x:5173`) ;
   - téléphone et ordinateur doivent être sur le même réseau Wi-Fi.
   - La reconnaissance vocale exige souvent HTTPS ou `localhost`. Sur téléphone, en HTTP local, le micro peut être refusé : noter ce résultat tel quel (BLOCKED), sans contournement. Un hébergement de test HTTPS lèvera cette limite.
3. **Fiche de résultats :** une ligne par test.
   - Champs à remplir : appareil, système, navigateur et version, date, testeur, résultat (PASS / FAIL / BLOCKED / NOT TESTED), observation ou capture.
   - **Ne jamais noter PASS sans avoir vu le résultat.**
4. **Fin de session :** supprimer les comptes depuis « என் சுயவிவரம் » → « என் கணக்கை நீக்கு » (le test H-10 ci-dessous).

## 1. Appareils à couvrir

| Code | Appareil | Navigateur | Priorité |
|---|---|---|---|
| AND-1 | Android récent (Pixel, Samsung) | Chrome | haute |
| AND-2 | Android d'entrée de gamme (écran ≤ 6", 3 Go de RAM) | Chrome | haute |
| IOS-1 | iPhone récent | Safari | haute |
| IOS-2 | iPad | Safari | moyenne |
| PC-1 | Windows | Chrome et Edge | haute |
| MAC-1 | macOS | Safari et Chrome | moyenne |
| FF-1 | Windows ou macOS | Firefox (pas de reconnaissance vocale : vérifier que le micro est masqué) | moyenne |

## 2. Microphones

Pour chaque appareil, faire les tests de la section 3 avec au moins deux micros :
- **M1 :** le micro intégré, dans une pièce calme ;
- **M2 :** un casque ou des écouteurs filaires ou Bluetooth ;
- **M3 (facultatif) :** le micro intégré avec un bruit de fond (radio basse, rue).

Noter le modèle de micro.

## 3. Reconnaissance vocale

**Accès au micro :**

| Test | Étapes | Résultat attendu |
|---|---|---|
| V-1 Permission | Leçon A1-3 → onglet « 🎙️ உச்சரிக்க » → « 🎙️ சொல்லுங்கள் » | Le navigateur demande l'accès au micro. Après acceptation, le bouton affiche « கேட்கிறது... ». |
| V-2 Refus | Refuser la permission | Message tamoul « மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது… », sans blocage de la page |
| V-3 Silence | Accepter, puis ne rien dire pendant 8 s | Message « எதுவும் கேட்கவில்லை… » |

**Reconnaissance du français (V-4), dans l'exercice de prononciation :**
- prononcer distinctement les 5 phrases de la leçon A1-3 ;
- noter pour chacune le texte « கேட்டது » et le score affiché ;
- **attendu :** un score d'au moins 80 % pour une prononciation correcte.

**Faux positif (V-5) :** prononcer une phrase sans rapport avec la cible.
- **Attendu :** un score bas (moins de 40 %) et un conseil de réessayer.

**Accent (V-6) :** reprendre V-4 avec un locuteur tamoulophone débutant.
- Noter les scores ; c'est le cas d'usage réel.

**Tuteur, micro en français (V-7) :**
- Le tuteur doit avoir été activé par décision du responsable. Sinon, **BLOCKED**.
- Dans le tuteur, choisir « மைக் : பிரெஞ்சு » et dire « Bonjour, je m'appelle … ».
- **Attendu :** le texte reconnu est envoyé comme message.

**Tuteur, micro en tamoul (V-8) :** même condition que V-7.
- Choisir « மைக் : தமிழ் » et dire « வணக்கம், என் பெயர் … ».
- **Attendu :** le texte tamoul est reconnu ; noter son exactitude.

**Firefox (V-9) :**
- **Attendu :** pas de bouton micro dans l'exercice de prononciation, et le message « Chrome, Edge அல்லது Safari ».

## 4. Synthèse vocale (lecture à voix haute)

| Test | Étapes | Attendu |
|---|---|---|
| S-1 Français | Leçon A1-2 : 🔊 à côté de « Bonjour » | Voix française audible et intelligible. Noter le nom de la voix si l'appareil l'affiche. |
| S-2 Débit | Écouter une phrase longue (A2-35, exemples de la note) | Débit lent (0,9), sans coupure |
| S-3 Tamoul disponible | Leçon A1-2 : bouton « 🔈த » à côté de la traduction | Bouton présent **seulement** si une voix tamoule est installée. Noter s'il est présent. |
| S-4 Tamoul audible | Appuyer sur « 🔈த » | Voix tamoule audible et compréhensible. Faire juger la prononciation par le testeur tamoulophone. |
| S-5 Installer la voix tamoule (Android) | Paramètres → Synthèse vocale → moteur Google → installer « Tamil (India) », puis recharger la page | Le bouton « 🔈த » apparaît |
| S-6 iOS | Réglages → Accessibilité → Contenu énoncé → Voix → Tamoul (si proposée) | Noter la disponibilité et le résultat |
| S-7 Écoute | Exercice « 👂 கேட்டு அறிக » : 5 questions | Chaque mot est lu ; la bonne réponse est reconnue comme juste |
| S-8 Mode silencieux | iPhone en mode silencieux (S-1) | Noter si le son est coupé (comportement du système) |

## 5. Parcours complet sur chaque appareil

**H-1 Lisibilité :**
- les textes tamouls sont lisibles (police), sans caractère manquant (□) ;
- il n'y a pas de défilement horizontal.

**H-2 Menu :** sur téléphone, le bouton ☰ ouvre puis referme le menu, et chaque lien fonctionne.

**H-3 Connexion :**
- connexion, tableau de bord avec le bandeau d'essai, déconnexion, retour à l'accueil.

**H-4 Leçon :**
- explication, vocabulaire et notes tamoules (A1-6) ;
- quiz terminé, puis message « சேமிக்கப்பட்டது ».

**H-5 Exercices :** les 6 types, faits au doigt.
- **Attendu :** les cibles sont faciles à toucher et le clavier d'accents fonctionne.

**H-6 Profil :** modifier le niveau et le téléphone, recharger la page.
- **Attendu :** les valeurs sont conservées.

**H-7 Export :** « என் தரவைப் பதிவிறக்கு ».
- **Attendu :** le fichier JSON est téléchargé et s'ouvre.

**H-8 Hors connexion :** couper le réseau, puis ouvrir une leçon d'un autre niveau.
- **Attendu :** un message tamoul et le bouton « மீண்டும் முயலுங்கள் » ; la leçon se charge une fois le réseau revenu.

**H-9 Lecteur d'écran :** TalkBack sur Android, VoiceOver sur iOS.
- Parcourir l'accueil et une leçon.
- **Attendu :** les boutons ont un nom compréhensible ; noter les éléments muets.

**H-10 Suppression :** saisir le mot de passe, puis « நீக்கு ».
- **Attendu :** retour à l'accueil, et connexion ensuite impossible.

## 6. Critères pour lever le blocage « voix » du rapport

Ces critères doivent être remplis en **réel**, sans simulation :
- V-4 réussi sur AND-1, IOS-1 et PC-1 avec M1, et sur au moins un appareil avec M2 ;
- S-1 réussi partout ;
- S-4 réussi sur au moins un appareil Android ;
- tout échec est corrigé ou accepté par écrit par le responsable.
