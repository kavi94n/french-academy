// Exemple de leçon avec les 4 rubriques facultatives (forme : lib/lesson-extras.js), pour les tests.
export const SAMPLE = {
  id: 999,
  guided: [{ prompt: 'Je ___ français.', ta: 'சரியான வினை வடிவத்தை எழுதுங்கள்.', steps: ['எழுவாய் je.', 'parler வினை, je வடிவம்.'], answer: 'Je parle français.', explanation: 'je உடன் -er வினை -e இல் முடிகிறது.' }],
  sentenceBuilding: { serie: 1, ta: 'இந்தத் தொடர் தன்னை அறிமுகப்படுத்தும் வாக்கியங்களைப் பயிற்றுவிக்கிறது.' },
  situation: {
    ta: 'நீங்கள் ஒரு புதிய சக ஊழியரைச் சந்திக்கிறீர்கள்.',
    lines: [{ who: 'Paul', fr: 'Bonjour, je m’appelle Paul.', ta: 'வணக்கம், என் பெயர் போல்.' }, { who: 'Priya', fr: 'Enchantée, moi c’est Priya.', ta: 'மகிழ்ச்சி, நான் பிரியா.' }],
    task: { fr: 'Présentez-vous à Paul.', ta: 'போலிடம் உங்களை அறிமுகப்படுத்துங்கள்.' }
  },
  checkpoint: Array.from({ length: 5 }, (_, i) => ({
    fr: `Je ___ étudiant (${i + 1}).`, question: 'சரியான வடிவம் எது?', options: ['suis', 'es', 'est'], answer: 0, explanation: 'je உடன் être = suis.'
  }))
};
