import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type UserRecord = {
  email: string;
  hash: string;
  verified: boolean;
};

const USERS_KEY = 'physical-ai-users';
const SESSION_KEY = 'physical-ai-session';

const encodePassword = async (plain: string) => {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return plain;
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

const loadUsers = (): UserRecord[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveUsers = (users: UserRecord[]) => {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const getSession = (): { email: string } | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  const raw = window.localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
};

const setSession = (email: string) => {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
};

const clearSession = () => {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.removeItem(SESSION_KEY);
};

type AuthContextValue = {
  session: { email: string } | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  verifyEmail: (email: string) => { success: boolean; message: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<React.PropsWithChildren<unknown>> = ({ children }) => {
  const [session, setSessionState] = useState<{ email: string } | null>(() => getSession());

  useEffect(() => {
    setSessionState(getSession());
  }, []);

  const login = async (email: string, password: string) => {
    const users = loadUsers();
    const hash = await encodePassword(password);
    const entry = users.find((user) => user.email === email);
    if (!entry) {
      return { success: false, message: 'No account found for that email.' };
    }
    if (!entry.verified) {
      return { success: false, message: 'Please verify your email before logging in.' };
    }
    if (entry.hash !== hash) {
      return { success: false, message: 'Incorrect password.' };
    }
    setSession(email);
    setSessionState({ email });
    return { success: true, message: 'Logged in successfully.' };
  };

  const signup = async (email: string, password: string) => {
    const users = loadUsers();
    if (users.some((user) => user.email === email)) {
      return { success: false, message: 'That email is already registered.' };
    }
    const hash = await encodePassword(password);
    users.push({ email, hash, verified: false });
    saveUsers(users);
    return {
      success: true,
      message: 'Account created. Please verify your email to complete signup.',
    };
  };

  const verifyEmail = (email: string) => {
    const users = loadUsers();
    const entry = users.find((user) => user.email === email);
    if (!entry) {
      return { success: false, message: 'No such account to verify.' };
    }
    if (entry.verified) {
      return { success: false, message: 'Email already verified.' };
    }
    entry.verified = true;
    saveUsers(users);
    setSession(email);
    setSessionState({ email });
    return { success: true, message: 'Email verified; you are now logged in.' };
  };

  const logout = () => {
    clearSession();
    setSessionState(null);
  };

  const value = useMemo(
    () => ({
      session,
      login,
      signup,
      verifyEmail,
      logout,
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
