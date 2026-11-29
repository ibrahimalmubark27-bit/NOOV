"use client";

import * as React from "react";
import { getSessionId } from "@/lib/session";

type StorefrontContextValue = {
  saved: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => Promise<void>;
  savingId: string | null;
};

const StorefrontContext = React.createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = React.useState<string[]>([]);
  const [savingId, setSavingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const sessionId = getSessionId();
    if (!sessionId) return;
    let cancelled = false;
    fetch(`/api/saved?sessionId=${encodeURIComponent(sessionId)}`)
      .then((response) => (response.ok ? response.json() : { ids: [] }))
      .then((data: { ids?: string[] }) => {
        if (!cancelled && Array.isArray(data.ids)) setSaved(data.ids);
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  const toggleSaved = React.useCallback(async (id: string) => {
    const sessionId = getSessionId();
    if (!sessionId || savingId) return;
    setSavingId(id);
    setSaved((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    try {
      const response = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, productId: id }),
      });
      if (!response.ok) throw new Error("save failed");
      const data = (await response.json()) as { ids?: string[] };
      if (Array.isArray(data.ids)) setSaved(data.ids);
    } catch {
      setSaved((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    } finally {
      setSavingId(null);
    }
  }, [savingId]);

  const value = React.useMemo<StorefrontContextValue>(() => ({
    saved,
    isSaved: (id: string) => saved.includes(id),
    toggleSaved,
    savingId,
  }), [saved, toggleSaved, savingId]);

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront() {
  const context = React.useContext(StorefrontContext);
  if (!context) throw new Error("useStorefront must be used inside StorefrontProvider");
  return context;
}
