import { beforeEach, describe, expect, it, vi } from 'vitest';

const supabase = vi.hoisted(() => ({
  auth: { signInWithPassword: vi.fn(), signOut: vi.fn() },
  functions: { invoke: vi.fn() },
  rpc: vi.fn()
}));
vi.mock('../supabase', () => ({ default: supabase }));

const { deleteMyAccount, translateDbError, validateProfile } = await import('./account');

const valid = { fullName: '  Kavi  ', gender: '', dateOfBirth: '', phone: ' ', currentLevel: 'B1' };

describe('validateProfile', () => {
  it('normalise : espaces retirés, champs vides -> null', () => {
    expect(validateProfile(valid)).toEqual({
      changes: { full_name: 'Kavi', gender: null, date_of_birth: null, phone: null, current_level: 'B1' }
    });
  });

  it.each([
    ['nom vide', { fullName: '   ' }],
    ['nom trop long (101)', { fullName: 'a'.repeat(101) }],
    ['téléphone trop long (31)', { phone: '1'.repeat(31) }],
    ['téléphone avec lettres', { phone: '06abc' }],
    ['date avant 1900', { dateOfBirth: '1899-12-31' }],
    ['date future', { dateOfBirth: '2999-01-01' }],
    ['genre inconnu', { gender: 'robot' }],
    ['niveau inconnu', { currentLevel: 'C1' }]
  ])('refuse : %s (mêmes bornes que la base)', (_label, override) => {
    const result = validateProfile({ ...valid, ...override });
    expect(result.changes).toBeUndefined();
    expect(result.error).toBeTruthy();
  });

  it('accepte les bornes exactes', () => {
    expect(validateProfile({ ...valid, fullName: 'a'.repeat(100), phone: '+33 6 12-34'.padEnd(30, '0'), dateOfBirth: '1900-01-01' }).changes)
      .toBeTruthy();
  });
});

describe('translateDbError', () => {
  it('contrainte violée ou droit refusé : message tamoul, jamais le détail technique', () => {
    expect(translateDbError({ code: '23514', message: 'violates check constraint "profiles_phone_length"' })).not.toMatch(/profiles/);
    expect(translateDbError({ code: '42501', message: 'permission denied' })).toMatch(/அனுமதி/);
  });
});

describe('deleteMyAccount', () => {
  const refusal = (status, error) => ({ data: null, error: { context: new Response(JSON.stringify({ error }), { status }) } });
  const { invoke } = supabase.functions;

  beforeEach(() => {
    invoke.mockReset();
    supabase.rpc.mockReset();
    supabase.auth.signInWithPassword.mockReset();
    supabase.auth.signOut.mockReset().mockResolvedValue({ error: null });
    window.localStorage.clear();
  });

  it('passe par la fonction serveur avec le mot de passe seulement, puis ferme la session', async () => {
    invoke.mockResolvedValue({ data: { deleted: true }, error: null });
    expect(await deleteMyAccount({ password: 'bon' })).toEqual({ error: null });
    expect(invoke).toHaveBeenCalledExactlyOnceWith('delete-account', { body: { password: 'bon' } });
    expect(supabase.rpc).not.toHaveBeenCalled();
    expect(supabase.auth.signInWithPassword).not.toHaveBeenCalled();
    expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });

  it('efface aussi les données de l’élève gardées dans ce navigateur, pas les réglages de l’appareil', async () => {
    for (const key of ['fa-writing-v1', 'fa-tutor-conversation-v1', 'fa-word-notebook', 'fa-activity', 'fa-text-size', 'fa-french-voice', 'autre-site']) {
      window.localStorage.setItem(key, 'x');
    }
    window.sessionStorage.setItem('fa-tutor-conversation-v1', 'x');
    invoke.mockResolvedValue({ data: { deleted: true }, error: null });
    await deleteMyAccount({ password: 'bon' });
    expect(Object.keys(window.localStorage).sort()).toEqual(['autre-site', 'fa-french-voice', 'fa-text-size']);
    expect(window.sessionStorage.getItem('fa-tutor-conversation-v1')).toBeNull();
  });

  it.each([
    [403, 'invalid_password'], [409, 'subscription_active'], [429, 'too_many_attempts'],
    [503, 'deletion_check_failed'], [503, 'deletion_failed'], [401, 'not_authenticated']
  ])('refus %i %s : code transmis, session et données conservées', async (status, code) => {
    window.localStorage.setItem('fa-writing-v1', 'x');
    invoke.mockResolvedValue(refusal(status, code));
    expect(await deleteMyAccount({ password: 'x' })).toEqual({ error: code });
    expect(supabase.auth.signOut).not.toHaveBeenCalled();
    expect(window.localStorage.getItem('fa-writing-v1')).toBe('x');
  });

  it('fonction absente, erreur inconnue ou réseau coupé : résultat annoncé comme inconnu', async () => {
    for (const answer of [refusal(404, 'NOT_FOUND'), refusal(500, 'détail interne'), { data: null, error: new Error('réseau') }, { data: {}, error: null }]) {
      invoke.mockResolvedValueOnce(answer);
      expect(await deleteMyAccount({ password: 'x' })).toEqual({ error: 'no_answer' });
    }
    expect(supabase.auth.signOut).not.toHaveBeenCalled();
  });
});
