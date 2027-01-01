"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { JerseyItem } from "@/data/catalog";

export type Draft = { values?: Record<string, string>; catalog?: JerseyItem[]; page?: string };
const DraftContext = createContext<Draft>({});

export function DraftProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<Draft>({});
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "mrsport-preview") setDraft(event.data.draft ?? {});
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  return <DraftContext.Provider value={draft}>{children}</DraftContext.Provider>;
}

export const useDraft = () => useContext(DraftContext);
