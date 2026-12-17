// Simulations orales avec le professeur IA : Claire joue un personnage (serveur, agent de gare,
// médecin…) et l'élève joue son propre rôle. Les identifiants sont les mêmes que la liste fermée du
// serveur (supabase/functions/_shared/tutor.ts, SCENARIOS). La première réplique est dite par le
// personnage ; ensuite Claire reste dans son rôle, attend que l'élève ait fini de parler, corrige
// (FIX, explication en tamoul) et fait avancer la situation.

export const SITUATIONS = [
  { id: 'restaurant', emoji: '🍽️', fr: 'Au restaurant', ta: 'உணவகத்தில்', you: 'வாடிக்கையாளர்', opening: 'Bonsoir, bienvenue ! Vous avez réservé une table ?' },
  { id: 'gare', emoji: '🚉', fr: 'À la gare', ta: 'ரயில் நிலையத்தில்', you: 'பயணி', opening: 'Bonjour, je peux vous aider ? Où voulez-vous aller ?' },
  { id: 'aeroport', emoji: '✈️', fr: 'À l’aéroport', ta: 'விமான நிலையத்தில்', you: 'பயணி', opening: 'Bonjour, votre passeport et votre billet, s’il vous plaît.' },
  { id: 'medecin', emoji: '🩺', fr: 'Chez le médecin', ta: 'மருத்துவரிடம்', you: 'நோயாளி', opening: 'Bonjour, asseyez-vous. Qu’est-ce qui ne va pas aujourd’hui ?' },
  { id: 'entretien', emoji: '💼', fr: 'L’entretien d’embauche', ta: 'வேலை நேர்காணல்', you: 'விண்ணப்பதாரர்', opening: 'Bonjour, merci d’être venu. Pouvez-vous vous présenter ?' },
  { id: 'travail', emoji: '🏭', fr: 'Au travail', ta: 'வேலையிடத்தில்', you: 'ஊழியர்', opening: 'Salut ! Tu as une minute ? On doit parler du planning de la semaine.' },
  { id: 'administration', emoji: '🏛️', fr: 'À la mairie', ta: 'நகராட்சி அலுவலகத்தில்', you: 'கோரிக்கையாளர்', opening: 'Bonjour, c’est pour quelle démarche ?' },
  { id: 'prefecture', emoji: '🗂️', fr: 'À la préfecture', ta: 'பிரிஃபெக்சரில்', you: 'வெளிநாட்டு வசிப்பாளர்', opening: 'Bonjour. Vous avez un rendez-vous ? Votre convocation, s’il vous plaît.' },
  { id: 'quotidien', emoji: '🏠', fr: 'Avec un voisin', ta: 'அண்டை வீட்டுக்காரருடன்', you: 'புதிய அண்டை வீட்டுக்காரர்', opening: 'Bonjour ! Vous êtes le nouveau voisin du troisième ? Moi, c’est Martine.' }
];

export function getSituation(id) {
  return SITUATIONS.find((situation) => situation.id === id) ?? null;
}
