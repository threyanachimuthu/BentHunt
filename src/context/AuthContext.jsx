import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  isSupabaseConfigured,
  setRememberMePreference,
  supabase,
  SUPABASE_CONFIG_ERROR
} from '../lib/supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [passwordRecoveryMode, setPasswordRecoveryMode] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return undefined;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        setSession(data?.session ?? null);
        setUser(data?.session?.user ?? null);
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setSession(null);
        setUser(null);
        setLoading(false);
      });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!mounted) return;
      if (event === 'PASSWORD_RECOVERY') {
        setPasswordRecoveryMode(true);
      }
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  const signIn = async ({ email, password, rememberMe = true }) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: SUPABASE_CONFIG_ERROR } };
    }
    setRememberMePreference(rememberMe);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    if (!error && data?.session) {
      setSession(data.session);
      setUser(data.session.user);
    }
    return { data, error };
  };

  const signUp = async ({ fullName, email, password }) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: SUPABASE_CONFIG_ERROR } };
    }
    setRememberMePreference(true);
    const trimmedName = fullName.trim();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: trimmedName
        }
      }
    });
    if (!error && data?.session) {
      setSession(data.session);
      setUser(data.session.user);
    }
    return { data, error };
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setPasswordRecoveryMode(false);
  };

  const sendPasswordReset = async (email) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: SUPABASE_CONFIG_ERROR } };
    }
    const redirectTo = `${window.location.origin}/reset-password`;
    const { data, error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo
    });
    return { data, error };
  };

  const updatePassword = async (newPassword) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: SUPABASE_CONFIG_ERROR } };
    }
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword
    });
    if (!error) {
      setPasswordRecoveryMode(false);
    }
    return { data, error };
  };

  const value = {
    session,
    user,
    loading,
    isAuthenticated: Boolean(user),
    isConfigured: isSupabaseConfigured,
    configError: SUPABASE_CONFIG_ERROR,
    passwordRecoveryMode,
    signIn,
    signUp,
    signOut,
    sendPasswordReset,
    updatePassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
