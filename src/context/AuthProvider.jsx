import { useCallback, useEffect, useMemo, useState } from 'react';
import supabase from '../supabase';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = session?.user ?? null;
  const userId = user?.id ?? null;

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setLoading(false);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) console.error('Profile load failed:', error.message);
        setProfile(data ?? null);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const updateProfile = useCallback(
    async (changes) => {
      if (!userId) return { error: new Error('Not signed in') };
      const { data, error } = await supabase
        .from('profiles')
        .update(changes)
        .eq('id', userId)
        .select()
        .maybeSingle();
      if (!error && data) setProfile(data);
      return { data, error };
    },
    [userId]
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setProfile(null);
  }, []);

  // Ignore a profile left over from a previous user.
  const currentProfile = profile && profile.id === userId ? profile : null;

  const displayName =
    currentProfile?.full_name || user?.user_metadata?.full_name || user?.email || '';

  const value = useMemo(
    () => ({
      session,
      user,
      profile: currentProfile,
      displayName,
      loading,
      updateProfile,
      signOut
    }),
    [session, user, currentProfile, displayName, loading, updateProfile, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
