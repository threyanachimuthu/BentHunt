import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const REMEMBER_ME_KEY = 'benthunt_remember_me';

function isValidSupabaseConfig(url, key) {
  if (!url || !key) return false;
  if (url.includes('your-project-id') || key.includes('your-supabase-anon-key')) {
    return false;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const isSupabaseConfigured = isValidSupabaseConfig(supabaseUrl, supabaseAnonKey);

export const SUPABASE_CONFIG_ERROR =
  'Supabase credentials are not configured. Copy .env.example to .env, set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, run supabase/schema.sql, and restart the dev server.';

export function setRememberMePreference(remember) {
  try {
    localStorage.setItem(REMEMBER_ME_KEY, remember ? 'true' : 'false');
  } catch {
    // Ignore storage access errors
  }
}

export function getRememberMePreference() {
  try {
    return localStorage.getItem(REMEMBER_ME_KEY) !== 'false';
  } catch {
    return true;
  }
}

/**
 * Storage adapter supporting "Remember me":
 * - When enabled (default), Supabase persists tokens in localStorage.
 * - When disabled, tokens live in sessionStorage (survives page refresh, clears on browser close).
 */
const authStorageAdapter = {
  getItem: (key) => {
    try {
      const remember = getRememberMePreference();
      if (remember) {
        return localStorage.getItem(key) ?? sessionStorage.getItem(key);
      }
      return sessionStorage.getItem(key) ?? localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      if (getRememberMePreference()) {
        sessionStorage.removeItem(key);
        localStorage.setItem(key, value);
      } else {
        localStorage.removeItem(key);
        sessionStorage.setItem(key, value);
      }
    } catch {
      // Ignore storage access errors
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch {
      // Ignore storage access errors
    }
  }
};

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: authStorageAdapter
      }
    })
  : null;
