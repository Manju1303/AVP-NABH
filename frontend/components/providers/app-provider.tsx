"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { AuthUser, PublicSettings } from "@/types";
import { DEFAULT_PUBLIC_SETTINGS } from "@/lib/site-data";
import { apiFetch } from "@/lib/api";

interface AppContextValue {
  settings: PublicSettings;
  refreshSettings: () => Promise<void>;
  user: AuthUser | null;
  token: string | null;
  setSession: (user: AuthUser | null, token: string | null) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextValue>({
  settings: DEFAULT_PUBLIC_SETTINGS,
  refreshSettings: async () => {},
  user: null,
  token: null,
  setSession: () => {},
  logout: () => {},
});

const TOKEN_KEY = "avp_digicare_token";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_PUBLIC_SETTINGS);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const refreshSettings = useCallback(async () => {
    try {
      const data = await apiFetch<PublicSettings>("/settings/public");
      setSettings(data);
    } catch {
      // Retain default provisional settings when backend is offline during static preview
    }
  }, []);

  const setSession = useCallback((nextUser: AuthUser | null, nextToken: string | null) => {
    setUser(nextUser);
    setToken(nextToken);
    if (typeof window !== "undefined") {
      if (nextToken) {
        window.localStorage.setItem(TOKEN_KEY, nextToken);
      } else {
        window.localStorage.removeItem(TOKEN_KEY);
      }
    }
  }, []);

  const logout = useCallback(() => {
    setSession(null, null);
  }, [setSession]);

  useEffect(() => {
    refreshSettings();
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem(TOKEN_KEY);
      if (saved) {
        setToken(saved);
        apiFetch<AuthUser>("/auth/me", { token: saved })
          .then((me) => setUser(me))
          .catch(() => {
            window.localStorage.removeItem(TOKEN_KEY);
            setToken(null);
            setUser(null);
          });
      }
    }
  }, [refreshSettings]);

  return (
    <AppContext.Provider value={{ settings, refreshSettings, user, token, setSession, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
