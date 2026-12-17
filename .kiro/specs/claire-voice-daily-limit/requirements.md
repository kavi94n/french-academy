# Requirements Document

## Project Description (Input)
Limite quotidienne par élève pour claire-voice.

**Qui a le problème** : le responsable de French Academy, qui paie la synthèse vocale Azure. Un élève, ou un script utilisant son compte, peut faire monter la facture au-delà du prix de l'abonnement.

**Situation actuelle** : la fonction Edge `claire-voice` vérifie que l'élève est connecté, que sa formule inclut le professeur IA et que chaque texte est court (600 caractères en français, 900 en tamoul). Elle ne compte pas l'utilisation : le nombre de caractères est seulement écrit dans le journal, et le nombre d'appels par jour est illimité. Un tour de Claire envoie jusqu'à 3 appels (français, tamoul, question). Si la fonction échoue, la voix du navigateur prend le relais sans prévenir l'élève.

**Ce qui doit changer** :
- compter, côté serveur, les caractères synthétisés par élève et par jour ;
- appliquer une limite quotidienne propre à chaque formule, calculée pour couvrir tous les messages du jour avec une marge, afin qu'un usage normal ne la touche pas (aujourd'hui 10 messages/jour en standard, 20 en premium) ;
- une fois la limite atteinte, continuer la conversation avec la voix du navigateur et afficher un court message en tamoul qui explique le changement.

**Précisions du responsable (17 décembre 2026)** :
1. **Limites par élève et par jour** : essai 3 000 caractères, standard 6 000, premium 12 000, cours et free 0. Ces valeurs sont stockées dans la table `plans` et doivent pouvoir être modifiées sans changer le code.
2. **Remise à zéro** : au même moment que le compteur de messages du professeur IA.
3. **Compteur indisponible** : si le compteur ne peut pas être lu ou mis à jour, refuser la voix Azure et utiliser la voix du navigateur.
4. **Limite mensuelle globale** : une limite pour tout le site, réglable, de 450 000 caractères par défaut, car le quota Azure gratuit de 500 000 caractères par mois est partagé, y compris avec le script `audio:generate`.
5. **Sécurité du comptage** : le comptage doit être atomique, fait côté serveur, et impossible à modifier par l'élève.

## Requirements
<!-- Will be generated in /kiro-spec-requirements phase -->


