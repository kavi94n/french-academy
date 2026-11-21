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

export const features = [
  {
    icon: '🎙️',
    title: 'AI குரல் ஆசிரியர்',
    description: 'AI ஆசிரியருடன் பிரெஞ்சு மொழியில் பேசி பயிற்சி செய்யுங்கள்.'
  },
  {
    icon: '📚',
    title: 'பிரெஞ்சு பாடங்கள்',
    description: 'A1 முதல் B2 வரை இலக்கணம் மற்றும் சொற்களஞ்சியம் கற்றுக்கொள்ளுங்கள்.'
  },
  {
    icon: '✍️',
    title: 'ஊடாடும் பயிற்சிகள்',
    description: 'பல்வேறு பயிற்சிகள் மூலம் உங்கள் பிரெஞ்சு மொழித் திறனை வளர்த்துக்கொள்ளுங்கள்.'
  },
  {
    icon: '📈',
    title: 'உங்கள் முன்னேற்றம்',
    description: 'உங்கள் கற்றல் முன்னேற்றத்தைக் கண்காணியுங்கள்.'
  }
];

export function getLevel(code) {
  return levels.find((item) => item.level === code) ?? null;
}
