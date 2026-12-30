// Circuit de validation des contenus : brouillon → relu → validé → publié.
//
// Registre CENTRAL des relectures : une entrée par contenu relu, ajoutée à la main après chaque relecture
// (fiche de relecture : npm run review:sheets → dossier relecture/). Un contenu SANS entrée est un brouillon.
// Les fichiers de contenu eux-mêmes ne changent pas : leurs identifiants restent les mêmes.
//
// Forme d'une entrée :  'A1-1': { status: 'relu', by: 'Nom du relecteur', date: '2027-01-05', note: 'facultatif' }
//   status : 'brouillon' | 'relu' | 'valide' | 'publie'
//   by     : la personne qui a relu ou validé (obligatoire dès 'relu')
//   date   : AAAA-MM-JJ de la dernière décision
// Seul 'publie' retire la mention « relecture en cours » de la page vue par les élèves.
// Vérifié par src/lib/content-status.test.js (statut connu, leçon existante, nom et date présents).
export default {
  lessons: {}
};
