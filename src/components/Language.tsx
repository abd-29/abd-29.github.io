
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { french } from "@/data/translations";

type Language = "en" | "fr";

const LanguageContext = createContext({
  language: "en" as Language,
  toggle: () => {},
  t: (text: string) => text,
});

// Stored language
function getLanguage(): Language {
  return localStorage.getItem("language") === "fr" ? "fr" : "en";
}

function getServerLanguage(): Language {
  return "en";
}

// Language subscription
function subscribe(callback: () => void) {
  window.addEventListener("language-change", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("language-change", callback);
    window.removeEventListener("storage", callback);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getServerLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function toggle() {
    const next = language === "en" ? "fr" : "en";
    localStorage.setItem("language", next);
    window.dispatchEvent(new Event("language-change"));
  }

  const t = (text: string) =>
    language === "fr" ? french[text] ?? text : text;

  return (
    <LanguageContext.Provider value={{ language, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

export function T({ text }: { text: string }) {
  return <>{useLanguage().t(text)}</>;
}
