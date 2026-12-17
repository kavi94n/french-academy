// Les outils d'apprentissage proposés en plus des leçons (page des cours, tableau de bord…).
// `color` : couleur d'accent de la carte (contraste vérifié sur fond blanc) ; `login` : réservé aux élèves connectés.
export const LEARNING_TOOLS = [
  { key: 'placement', icon: '🎯', ta: 'நிலைத் தேர்வு', fr: 'Test de niveau', desc: 'எந்த நிலையிலிருந்து தொடங்குவது? 5–15 நிமிடத்தில் கண்டறியுங்கள்.', to: '/test-niveau', color: '#1d4ed8' },
  { key: 'conjugation', icon: '🔤', ta: 'வினை அட்டவணை', fr: 'Conjugueur', desc: '122 வினைகள், 9 காலங்கள், தமிழ் விளக்கமும் பயிற்சியும்.', to: '/conjugaison', color: '#7c3aed' },
  { key: 'stories', icon: '📚', ta: 'சிறு கதைகள்', fr: 'Histoires', desc: 'எளிய கதைகள்: படியுங்கள், கேளுங்கள், சொல்லைத் தொட்டுப் பொருள் பாருங்கள்.', to: '/histoires', color: '#047857' },
  { key: 'listening', icon: '🎧', ta: 'கேட்டல் பட்டறை', fr: 'Dictée et shadowing', desc: 'கேட்டதை எழுதுங்கள்; குரலோடு சேர்ந்து சொல்லிப் பழகுங்கள்.', to: '/atelier-ecoute', color: '#b45309' },
  { key: 'culture', icon: '🇫🇷', ta: 'பிரெஞ்சுப் பண்பாடு', fr: 'Vie en France', desc: 'பழக்கங்கள், பண்டிகைகள், அலுவலகங்கள், உடல்நலம், வேலை.', to: '/culture', color: '#be123c' },
  { key: 'real-life', icon: '🗺️', ta: 'வாழ்க்கைச் சூழல்கள்', fr: 'Vie réelle', desc: 'பேக்கரி, மருந்தகம், பள்ளி, வேலை: உரையாடலைக் கேட்டு, உங்கள் பதிலைத் தேர்ந்தெடுத்துப் பேசுங்கள்.', to: '/vie-reelle', color: '#a21caf' },
  { key: 'my-words', icon: '📒', ta: 'என் சொற்கள்', fr: 'Mes mots', desc: 'தொட்டுச் சேமித்த சொற்கள்: கேளுங்கள், அட்டைகளாகப் பயிற்சி செய்யுங்கள்.', to: '/mes-mots', color: '#0369a1' },
  { key: 'review', icon: '🔁', ta: 'மீள்பார்வை', fr: 'Révision', desc: 'உங்கள் தவறுகளைச் சரியான நேரத்தில் மீண்டும் பயிற்சி செய்யுங்கள்.', to: '/revision', color: '#0e7490', login: true },
  { key: 'voice', icon: '🔊', ta: 'குரல் சோதனை', fr: 'Vérifier la voix', desc: 'உங்கள் சாதனத்தில் பிரெஞ்சு, தமிழ்க் குரல்கள் இருக்கின்றனவா என்று பாருங்கள்.', to: '/voix', color: '#4338ca' },
  { key: 'help', icon: '❓', ta: 'உதவி', fr: 'Aide', desc: 'முதல் முறையா? எல்லாப் பொத்தான்களும் படிப்படியாக விளக்கப்படுகின்றன.', to: '/aide', color: '#334155' }
];
