"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { PublicSettings } from "@/types";
import { DEFAULT_PUBLIC_SETTINGS } from "@/lib/site-data";

interface AppContextValue {
  settings: PublicSettings;
}

const AppContext = createContext<AppContextValue>({
  settings: DEFAULT_PUBLIC_SETTINGS,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_PUBLIC_SETTINGS);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return;
    fetch(`${apiUrl}/settings/public`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PublicSettings | null) => {
        if (data && data.business_name) {
          setSettings(data);
        }
      })
      .catch(() => {
        // Retain default provisional settings gracefully
      });
  }, []);

  return <AppContext.Provider value={{ settings }}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
