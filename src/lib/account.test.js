import { beforeEach, describe, expect, it, vi } from 'vitest';

const supabase = vi.hoisted(() => ({
  auth: { signInWithPassword: vi.fn(), signOut: vi.fn() },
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
  beforeEach(() => {
    supabase.auth.signInWithPassword.mockReset();
    supabase.auth.signOut.mockReset().mockResolvedValue({ error: null });
    supabase.rpc.mockReset();
  });

  it('mot de passe faux : aucune suppression', async () => {
    supabase.auth.signInWithPassword.mockResolvedValue({ error: { code: 'invalid_credentials' } });
    const result = await deleteMyAccount({ email: 'e@test.invalid', password: 'faux' });
    expect(result.step).toBe('password');
    expect(supabase.rpc).not.toHaveBeenCalled();
    expect(supabase.auth.signOut).not.toHaveBeenCalled();
  });

  it('mot de passe correct : appelle delete_my_account puis ferme la session', async () => {
    supabase.auth.signInWithPassword.mockResolvedValue({ error: null });
    supabase.rpc.mockResolvedValue({ error: null });
    const result = await deleteMyAccount({ email: 'e@test.invalid', password: 'bon' });
    expect(result.error).toBeNull();
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({ email: 'e@test.invalid', password: 'bon' });
    expect(supabase.rpc).toHaveBeenCalledWith('delete_my_account');
    expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });

  it('échec de la suppression : session conservée, erreur renvoyée', async () => {
    supabase.auth.signInWithPassword.mockResolvedValue({ error: null });
    supabase.rpc.mockResolvedValue({ error: { code: '42501' } });
    const result = await deleteMyAccount({ email: 'e@test.invalid', password: 'bon' });
    expect(result.step).toBe('delete');
    expect(supabase.auth.signOut).not.toHaveBeenCalled();
  });
});
