"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { french } from "@/data/translations";

type Language = "en" | "fr";
const LanguageContext = createContext({ language: "en" as Language, toggle: () => {}, t: (text: string) => text });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    if (localStorage.getItem("language") === "fr") setLanguage("fr");
  }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function toggle() {
    const next = language === "en" ? "fr" : "en";
    setLanguage(next);
    localStorage.setItem("language", next);
  }
  const t = (text: string) => language === "fr" ? french[text] ?? text : text;
  return <LanguageContext.Provider value={{ language, toggle, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
export function T({ text }: { text: string }) {
  return <>{useLanguage().t(text)}</>;
}
