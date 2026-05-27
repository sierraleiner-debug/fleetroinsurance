"use client";
/* Single source of truth for the selected language.
   Backed by localStorage so it survives page navigation, refresh, and
   browser-tab swaps. Exposes a hook + a programmatic set/get API. */
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const KEY = "fleetro_lang";
const Ctx = createContext({ lang: "en", setLang: () => {} });

function read() {
  if (typeof window === "undefined") return "en";
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "en" || v === "es" ? v : "en";
  } catch (_) {
    return "en";
  }
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => read());

  // Mirror to <html lang> + storage on change. The first effect also
  // re-reads the value in case SSR rendered with the default 'en' but
  // localStorage actually had 'es'.
  useEffect(() => {
    const current = read();
    if (current !== lang) setLangState(current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
    try { window.localStorage.setItem(KEY, lang); } catch (_) {}
  }, [lang]);

  // Cross-tab sync via the storage event
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY && (e.newValue === "en" || e.newValue === "es")) {
        setLangState(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setLang = useCallback((l) => {
    if (l === "en" || l === "es") setLangState(l);
  }, []);

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLanguage() {
  return useContext(Ctx);
}
