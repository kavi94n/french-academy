import { useCallback, useEffect, useMemo, useState } from 'react';
import supabase from '../supabase';
import { fetchEntitlements, fetchLaunchOffer } from '../lib/subscription';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  // Id of the user whose profile request has completed (success or failure).
  const [profileLoadedFor, setProfileLoadedFor] = useState(null);
  const [loading, setLoading] = useState(true);
  // { userId, value } : droits (formule effective) lus par my_entitlements() ; value null si erreur.
  const [entitlementsState, setEntitlementsState] = useState({ userId: null, value: null });
  const [entitlementsVersion, setEntitlementsVersion] = useState(0);
  const [launchOffer, setLaunchOffer] = useState(null);

  // Launch offer (free period): read once, for visitors too. The server decides the actual rights.
  useEffect(() => {
    let cancelled = false;
    fetchLaunchOffer().then((offer) => {
      if (!cancelled) setLaunchOffer(offer);
    });
    return () => {
      cancelled = true;
    };
  }, []);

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
        setProfileLoadedFor(userId);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    fetchEntitlements().then(({ entitlements, error }) => {
      if (cancelled) return;
      if (error) console.error('Entitlements load failed:', error.message);
      setEntitlementsState({ userId, value: entitlements });
    });
    return () => {
      cancelled = true;
    };
  }, [userId, entitlementsVersion]);

  const refreshEntitlements = useCallback(() => setEntitlementsVersion((version) => version + 1), []);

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

  // null tant que les droits de l'utilisateur courant ne sont pas chargés (ou en cas d'erreur).
  const entitlements = userId && entitlementsState.userId === userId ? entitlementsState.value : null;
  const entitlementsLoading = Boolean(userId) && entitlementsState.userId !== userId;

  const profileLoading = Boolean(userId) && profileLoadedFor !== userId;

  const displayName =
    currentProfile?.full_name || user?.user_metadata?.full_name || user?.email || '';

  const value = useMemo(
    () => ({
      session,
      user,
      profile: currentProfile,
      displayName,
      loading,
      profileLoading,
      entitlements,
      entitlementsLoading,
      launchOffer,
      refreshEntitlements,
      updateProfile,
      signOut
    }),
    [session, user, currentProfile, displayName, loading, profileLoading, entitlements, entitlementsLoading,
      launchOffer, refreshEntitlements, updateProfile, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
