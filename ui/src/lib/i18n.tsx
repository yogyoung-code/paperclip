/**
 * Lightweight i18n framework for Paperclip UI.
 *
 * Architecture:
 * - I18nProvider wraps the app and holds the current locale + registered translations
 * - useT() returns a `t(key, fallback?)` function for components
 * - useI18n() returns the full context (locale, setLocale, registerLocale)
 * - Plugins can register additional locales via the global API on window.__paperclipI18n__
 *
 * Translation keys use dot-separated namespaces:
 *   "sidebar.dashboard" | "dashboard.agentsEnabled" | "common.save"
 */

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { en } from "@/locales/en";
import { zhCN } from "@/locales/zh-CN";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type TranslationMap = Record<string, string>;

export interface I18nContextValue {
  /** Current locale code, e.g. "en", "zh-CN" */
  locale: string;
  /** Translate a key. Falls back to English, then to fallback, then to the key itself. */
  t: (key: string, fallback?: string) => string;
  /** Switch to a different registered locale */
  setLocale: (locale: string) => void;
  /** Register (or merge) translations for a locale */
  registerLocale: (name: string, translations: TranslationMap) => void;
  /** List of all registered locale codes */
  availableLocales: string[];
}

// ---------------------------------------------------------------------------
// Global API for plugins
// ---------------------------------------------------------------------------

declare global {
  interface Window {
    __paperclipI18n__?: {
      registerLocale: (name: string, translations: TranslationMap) => void;
      setLocale: (locale: string) => void;
      getLocale: () => string;
      getAvailableLocales: () => string[];
    };
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const I18nContext = createContext<I18nContextValue | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

interface I18nProviderProps {
  children: ReactNode;
  defaultLocale?: string;
}

export function I18nProvider({ children, defaultLocale = "en" }: I18nProviderProps) {
  const [currentLocale, setCurrentLocale] = useState(() => {
    // Check localStorage for persisted preference
    try {
      return localStorage.getItem("paperclip-locale") ?? defaultLocale;
    } catch {
      return defaultLocale;
    }
  });

  const [locales, setLocales] = useState<Record<string, TranslationMap>>({ en, "zh-CN": zhCN });

  const registerLocale = useCallback((name: string, translations: TranslationMap) => {
    setLocales((prev) => ({
      ...prev,
      [name]: { ...prev[name], ...translations },
    }));
  }, []);

  const setLocale = useCallback((locale: string) => {
    setCurrentLocale(locale);
    try {
      localStorage.setItem("paperclip-locale", locale);
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (key: string, fallback?: string): string => {
      return locales[currentLocale]?.[key] ?? locales["en"]?.[key] ?? fallback ?? key;
    },
    [currentLocale, locales],
  );

  const availableLocales = Object.keys(locales);

  // Expose global API so plugins can register locales without React context access
  useEffect(() => {
    window.__paperclipI18n__ = {
      registerLocale,
      setLocale,
      getLocale: () => currentLocale,
      getAvailableLocales: () => Object.keys(locales),
    };
    // Dispatch event so plugins that loaded before the provider can pick it up
    window.dispatchEvent(new CustomEvent("paperclip-i18n-ready"));
    return () => {
      delete window.__paperclipI18n__;
    };
  }, [registerLocale, setLocale, currentLocale, locales]);

  return (
    <I18nContext.Provider value={{ locale: currentLocale, t, setLocale, registerLocale, availableLocales }}>
      {children}
    </I18nContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

/** Returns just the t() translation function — the most common usage. */
export function useT(): (key: string, fallback?: string) => string {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Fallback: return key passthrough if used outside provider
    return (key: string, fallback?: string) => fallback ?? key;
  }
  return ctx.t;
}

/** Returns the full i18n context (locale, setLocale, registerLocale, t). */
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
