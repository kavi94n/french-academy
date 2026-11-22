# Audit des pages légales (liste des lacunes)

**Ceci n'est pas une certification juridique.** C'est un relevé technique des pages existantes, fait par un non-juriste. Il compare ces pages aux principales obligations connues en France et dans l'UE, pour un service en ligne destiné à des consommateurs.

Pages examinées :
- `src/pages/Privacy.jsx` (`/confidentialite`) ;
- `src/pages/Terms.jsx` (`/conditions`) ;
- `src/pages/LegalNotice.jsx` (`/mentions-legales`, ajoutée pendant cet audit) ;
- `src/data/legal.js`.

**Une validation par un avocat ou un juriste est indispensable avant toute ouverture au public.**

Légende : ✅ présent · ⚠️ partiel · ❌ absent · 🔧 dépend d'une décision ou d'une information du responsable.

## 1. Politique de confidentialité (RGPD, art. 13)

| Exigence | État | Constat |
|---|---|---|
| Identité et coordonnées du responsable du traitement | 🔧 | Rubrique présente ; valeurs « à compléter » (`publisher`, `address`, `contactEmail`) |
| Délégué à la protection des données (DPO) | ⚠️ | Non mentionné. Il n'est obligatoire que dans certains cas : à confirmer, puis à indiquer « pas de DPO » ou ses coordonnées. |
| Finalités et bases légales | ✅ | Contrat (compte, progression, abonnement) et consentement (données facultatives) |
| Destinataires et sous-traitants | ✅ | Supabase, Stripe, Anthropic, services vocaux du navigateur |
| Transferts hors UE et garanties | ⚠️🔧 | Rubrique ajoutée ; mécanisme exact (CCT ou Data Privacy Framework) et région de production « à compléter » |
| Durées de conservation | ⚠️ | « Tant que le compte existe ». La durée des journaux techniques (Auth, API) chez Supabase n'est pas précisée. La conservation légale des factures (10 ans, Code de commerce) est seulement évoquée. |
| Droits (accès, rectification, effacement, portabilité, opposition, limitation, retrait du consentement) | ✅ | Avec boutons d'export et de suppression testés en réel |
| Réclamation auprès de la CNIL | ✅ | |
| Données obligatoires ou facultatives, et conséquences | ✅ | Nom, e-mail et mot de passe obligatoires ; le reste facultatif |
| Décision automatisée ou profilage | ✅ | Déclarée absente |
| Mineurs (consentement numérique à 15 ans en France) | ⚠️ | Mention présente ; **aucun contrôle technique** à l'inscription (pas de case ni de date obligatoire) : décision à prendre |
| Cookies et traceurs (CNIL) | ✅ | Seul le stockage local de session, strictement nécessaire et exempté de consentement. **À revérifier** si un outil de mesure d'audience est ajouté. |
| Contrats de sous-traitance (art. 28) | 🔧 | Accepter les DPA de Supabase, Stripe et Anthropic (hors pages, démarche du responsable) |
| Registre des traitements (art. 30) | 🔧 | Document interne à tenir (pas une page publique) |

## 2. Mentions légales (LCEN, art. 6-III)

| Exigence | État | Constat |
|---|---|---|
| Page distincte et accessible | ✅ | Ajoutée : `/mentions-legales`, avec un lien dans le pied de page |
| Éditeur : nom ou raison sociale, adresse, contact, immatriculation | 🔧 | Rubriques présentes, valeurs « à compléter » |
| Directeur de la publication | 🔧 | « À compléter » |
| Hébergeur : nom, adresse, téléphone | 🔧 | « À compléter » (aucun hébergeur choisi) |

## 3. Conditions d'utilisation et de vente (Code de la consommation)

| Exigence | État | Constat |
|---|---|---|
| Caractéristiques essentielles du service (L111-1) | ✅ | Section 2 |
| Prix **TTC**, durée, modalités de renouvellement (L111-1, L221-5) | ⚠️ | Le prix vient de la table `plans`, sans mention TTC ni HT. Le renouvellement mensuel est dit, mais pas la date ni la fréquence de prélèvement. |
| Premier mois gratuit sans engagement | ✅ | « Aucune facturation automatique » à la fin de l'essai, conforme au fonctionnement réel testé |
| Droit de rétractation de 14 jours (L221-18) et formulaire type (L221-5) | ⚠️ | Mentionné, mais **sans formulaire type de rétractation** |
| Exception au droit de rétractation pour un contenu numérique fourni immédiatement (L221-28, 13°) | ❌ | Il faut, **au moment du paiement**, l'accord exprès du consommateur et son renoncement exprès à la rétractation. Aucune case n'existe dans le parcours de paiement : à ajouter avant d'activer Stripe. |
| Résiliation en ligne simple, « en trois clics » (L215-1-1) | ⚠️ | Prévue par le portail Stripe (`stripe-portal`), non déployé et non testé |
| Information sur la reconduction (L215-1) | ⚠️🔧 | Applicabilité à un abonnement mensuel sans durée minimale : à faire confirmer par un juriste |
| Médiateur de la consommation (L612-1) | 🔧 | Rubrique présente, médiateur « à compléter » (adhésion obligatoire pour un professionnel) |
| Responsabilité, usage acceptable, droit applicable | ✅ | Sections 7, 8 et 10 (droit français) |
| Acceptation des conditions avant inscription | ✅ | Case obligatoire ; version acceptée enregistrée dans les métadonnées du compte (testé) |

## 4. Intelligence artificielle (règlement européen sur l'IA, transparence)

| Exigence | État | Constat |
|---|---|---|
| Informer l'utilisateur qu'il échange avec une IA | ✅ | Page « AI ஆசிரியர் », conditions section 6 |
| Limites et risque d'erreur | ✅ | « L'IA peut se tromper ; aide à l'apprentissage seulement » |
| Données envoyées au fournisseur d'IA | ✅ | Le texte seul, jamais la voix (politique section 4) |

## 5. Accessibilité

| Exigence | État | Constat |
|---|---|---|
| Directive européenne sur l'accessibilité (services de commerce en ligne, depuis le 28/06/2025) | 🔧 | Les micro-entreprises en sont exemptées : à confirmer selon le statut. Contrôle automatique axe sans violation grave (testé), mais **pas d'audit RGAA complet** ni de déclaration d'accessibilité. |

## 6. Actions avant ouverture au public

1. Remplir `src/data/legal.js` : éditeur, adresse, immatriculation, contact, directeur de la publication, hébergeur et son adresse, région des données, médiateur.
2. Préciser le mécanisme de transfert hors UE pour Stripe et Anthropic.
3. Afficher les prix **TTC** et la date de prélèvement sur `/abonnement` et dans les conditions.
4. Avant d'activer Stripe :
   - case d'accord exprès et de renoncement à la rétractation dans le parcours de paiement ;
   - formulaire type de rétractation ;
   - test du portail de résiliation.
5. Décider du contrôle de l'âge (moins de 15 ans).
6. Préciser les durées de conservation des journaux et des factures.
7. Accepter les DPA des sous-traitants ; tenir le registre des traitements.
8. Faire relire l'ensemble par un juriste, et relire la traduction tamoule de ces pages.
