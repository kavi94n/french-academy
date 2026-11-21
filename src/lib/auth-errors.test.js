import { describe, expect, it } from 'vitest';
import { GENERIC_ERROR, NETWORK_ERROR, translateAuthError } from './auth-errors';

describe('translateAuthError', () => {
  it('traduit par code Supabase', () => {
    expect(translateAuthError({ code: 'invalid_credentials', message: 'Invalid login credentials' }))
      .toBe('மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.');
    expect(translateAuthError({ code: 'user_already_exists', message: 'User already registered' }))
      .toMatch(/ஏற்கனவே ஒரு கணக்கு/);
    expect(translateAuthError({ code: 'over_email_send_rate_limit' })).toMatch(/சில நிமிடங்கள்/);
  });

  it('traduit par message quand le code est absent (ancien serveur)', () => {
    expect(translateAuthError({ message: 'Email not confirmed' })).toMatch(/உறுதிப்படுத்துங்கள்/);
    expect(translateAuthError({ message: 'Password should be at least 6 characters.' })).toMatch(/கடவுச்சொல்/);
  });

  it('erreur réseau : message réseau en tamoul', () => {
    expect(translateAuthError({ name: 'AuthRetryableFetchError', status: 0, message: 'Failed to fetch' })).toBe(NETWORK_ERROR);
  });

  it('erreur inconnue : jamais le message anglais brut', () => {
    const text = translateAuthError({ code: 'something_new', message: 'Database error saving new user' });
    expect(text).toBe(GENERIC_ERROR);
    expect(text).not.toMatch(/[A-Za-z]/);
  });

  it('pas d’erreur : chaîne vide', () => {
    expect(translateAuthError(null)).toBe('');
  });
});
