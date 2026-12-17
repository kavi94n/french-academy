export const LEVEL_CODES = ['A1', 'A2', 'B1', 'B2'];

export const levels = [
  {
    level: 'A1',
    title: 'தொடக்கநிலை',
    description: 'பிரெஞ்சு மொழியின் அடிப்படைகளைக் கற்றுக்கொள்ளுங்கள்.'
  },
  {
    level: 'A2',
    title: 'அடிப்படை நிலை',
    description: 'அன்றாட வாழ்க்கையில் பிரெஞ்சு மொழியில் பேசுங்கள்.'
  },
  {
    level: 'B1',
    title: 'இடைநிலை',
    description: 'உங்கள் கருத்துக்களைத் தெளிவாக வெளிப்படுத்துங்கள்.'
  },
  {
    level: 'B2',
    title: 'உயர்நிலை',
    description: 'பிரெஞ்சு மொழியில் சரளமாகப் பேசக் கற்றுக்கொள்ளுங்கள்.'
  }
];

export function getLevel(code) {
  return levels.find((item) => item.level === code) ?? null;
}
