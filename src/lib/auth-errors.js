// Traduction en tamoul des erreurs de Supabase Auth.
// On s'appuie d'abord sur `error.code` (stable, documenté par Supabase), puis sur le message
// pour les anciennes versions du serveur. Un message anglais brut n'est jamais affiché :
// à défaut, l'élève voit un message générique en tamoul.

const BY_CODE = {
  invalid_credentials: 'மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.',
  email_not_confirmed: 'உங்கள் மின்னஞ்சலை முதலில் உறுதிப்படுத்துங்கள்.',
  user_already_exists: 'இந்த மின்னஞ்சலுடன் ஏற்கனவே ஒரு கணக்கு உள்ளது. உள்நுழையுங்கள்.',
  email_exists: 'இந்த மின்னஞ்சலுடன் ஏற்கனவே ஒரு கணக்கு உள்ளது. உள்நுழையுங்கள்.',
  weak_password: 'கடவுச்சொல் மிகவும் எளிமையானது. குறைந்தது 8 எழுத்துகள், எண்கள் மற்றும் எழுத்துகளைப் பயன்படுத்துங்கள்.',
  same_password: 'புதிய கடவுச்சொல் பழையதிலிருந்து வேறுபட வேண்டும்.',
  email_address_invalid: 'இந்த மின்னஞ்சல் முகவரி செல்லாது.',
  validation_failed: 'உள்ளிட்ட தகவல் செல்லாது. சரிபார்த்து மீண்டும் முயலுங்கள்.',
  over_email_send_rate_limit: 'பல மின்னஞ்சல்கள் அனுப்பப்பட்டுவிட்டன. சில நிமிடங்கள் கழித்து மீண்டும் முயலுங்கள்.',
  over_request_rate_limit: 'பல முயற்சிகள். சில நிமிடங்கள் கழித்து மீண்டும் முயலுங்கள்.',
  signup_disabled: 'புதிய பதிவுகள் தற்போது நிறுத்தப்பட்டுள்ளன.',
  user_banned: 'இந்தக் கணக்கு தற்காலிகமாக முடக்கப்பட்டுள்ளது.',
  session_expired: 'உங்கள் அமர்வு காலாவதியானது. மீண்டும் உள்நுழையுங்கள்.',
  session_not_found: 'உங்கள் அமர்வு காலாவதியானது. மீண்டும் உள்நுழையுங்கள்.',
  reauthentication_needed: 'பாதுகாப்புக்காக மீண்டும் உள்நுழையுங்கள்.'
};

const BY_MESSAGE = [
  [/invalid login credentials/i, 'invalid_credentials'],
  [/email not confirmed/i, 'email_not_confirmed'],
  [/already registered|already exists/i, 'user_already_exists'],
  [/password should be|weak password/i, 'weak_password'],
  [/should be different from the old/i, 'same_password'],
  [/rate limit|too many/i, 'over_request_rate_limit'],
  [/invalid.*email|email.*invalid/i, 'email_address_invalid']
];

export const NETWORK_ERROR = 'இணைய இணைப்பில் சிக்கல். இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.';
export const GENERIC_ERROR = 'ஏதோ தவறு நடந்துவிட்டது. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.';

export function translateAuthError(error) {
  if (!error) return '';
  if (error.code && BY_CODE[error.code]) return BY_CODE[error.code];
  const message = String(error.message ?? '');
  for (const [pattern, code] of BY_MESSAGE) {
    if (pattern.test(message)) return BY_CODE[code];
  }
  if (error.status === 0 || error.name === 'AuthRetryableFetchError' || /fetch|network/i.test(message)) {
    return NETWORK_ERROR;
  }
  return GENERIC_ERROR;
}
