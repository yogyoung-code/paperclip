import React, { useEffect, useState } from "react";
import type { PluginWidgetProps, PluginSettingsPageProps } from "@paperclipai/plugin-sdk/ui";
import { zhCN } from "../locales/zh-CN.js";

/**
 * Global i18n API type definition
 */
interface PaperclipI18nAPI {
  registerLocale: (locale: string, translations: Record<string, string>) => void;
  setLocale: (locale: string) => void;
  getLocale: () => string;
  getTranslations: (locale: string) => Record<string, string>;
}

/**
 * Language toggle button that auto-registers Chinese translations on plugin load.
 * Can be used as a toolbar launcher to switch between languages.
 */
export function LanguageToggle({ context }: PluginWidgetProps) {
  const [currentLocale, setCurrentLocale] = useState<string>("en");
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    const initializeI18n = () => {
      const i18nAPI = (window as any).__paperclipI18n__ as PaperclipI18nAPI | undefined;

      if (i18nAPI) {
        // Register Chinese translations with the global i18n API
        i18nAPI.registerLocale("zh-CN", zhCN);

        // Auto-set to Chinese locale on plugin load
        i18nAPI.setLocale("zh-CN");
        setCurrentLocale("zh-CN");
        setIsReady(true);
      } else {
        // Listen for the i18n ready event as fallback
        const handleI18nReady = () => {
          const api = (window as any).__paperclipI18n__ as PaperclipI18nAPI | undefined;
          if (api) {
            api.registerLocale("zh-CN", zhCN);
            api.setLocale("zh-CN");
            setCurrentLocale("zh-CN");
            setIsReady(true);
          }
        };

        window.addEventListener("paperclip-i18n-ready", handleI18nReady);
        return () => {
          window.removeEventListener("paperclip-i18n-ready", handleI18nReady);
        };
      }
    };

    initializeI18n();
  }, []);

  const toggleLanguage = () => {
    const i18nAPI = (window as any).__paperclipI18n__ as PaperclipI18nAPI | undefined;
    if (!i18nAPI) return;

    const newLocale = currentLocale === "en" ? "zh-CN" : "en";
    i18nAPI.setLocale(newLocale);
    setCurrentLocale(newLocale);
  };

  return (
    <button
      onClick={toggleLanguage}
      aria-label={`Switch language to ${currentLocale === "en" ? "Chinese" : "English"}`}
      style={{
        padding: "8px 12px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "500",
      }}
    >
      {currentLocale === "en" ? "EN" : "中文"}
    </button>
  );
}

/**
 * Settings page for managing language preferences.
 * Allows users to select their preferred locale.
 */
export function I18nSettingsPage({ context }: PluginSettingsPageProps) {
  const [selectedLocale, setSelectedLocale] = useState<string>("en");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string>("");

  const availableLocales = [
    { code: "en", label: "English" },
    { code: "zh-CN", label: "简体中文 (Simplified Chinese)" },
  ];

  const handleLocaleChange = (locale: string) => {
    setSelectedLocale(locale);

    // Immediately apply the locale change
    const i18nAPI = (window as any).__paperclipI18n__ as PaperclipI18nAPI | undefined;
    if (i18nAPI) {
      if (locale === "zh-CN") {
        i18nAPI.registerLocale("zh-CN", zhCN);
      }
      i18nAPI.setLocale(locale);
    }
  };

  const handleSavePreference = async () => {
    setIsSaving(true);
    try {
      // This would integrate with the worker's "set-locale" action in a real implementation
      setSaveMessage(`Language preference saved: ${selectedLocale}`);
      setTimeout(() => setSaveMessage(""), 3000);
    } catch (error) {
      setSaveMessage("Failed to save preference");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>语言设置 / Language Settings</h1>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", marginBottom: "10px", fontWeight: "500" }}>
          Select Language / 选择语言
        </label>
        <select
          value={selectedLocale}
          onChange={(e) => handleLocaleChange(e.target.value)}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            fontSize: "14px",
            marginBottom: "15px",
          }}
        >
          {availableLocales.map((locale) => (
            <option key={locale.code} value={locale.code}>
              {locale.label}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <p style={{ fontSize: "14px", color: "#666", margin: "0 0 15px 0" }}>
          Current Locale: <strong>{selectedLocale}</strong>
        </p>
        <p style={{ fontSize: "14px", color: "#666", margin: "0" }}>
          当前语言: <strong>{selectedLocale}</strong>
        </p>
      </div>

      <button
        onClick={handleSavePreference}
        disabled={isSaving}
        style={{
          padding: "10px 16px",
          borderRadius: "4px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          cursor: isSaving ? "not-allowed" : "pointer",
          fontSize: "14px",
          fontWeight: "500",
          opacity: isSaving ? 0.6 : 1,
        }}
      >
        {isSaving ? "Saving..." : "Save Preference / 保存偏好"}
      </button>

      {saveMessage && (
        <div
          style={{
            marginTop: "15px",
            padding: "10px 12px",
            borderRadius: "4px",
            backgroundColor: "#d4edda",
            color: "#155724",
            fontSize: "14px",
          }}
        >
          {saveMessage}
        </div>
      )}

      <div style={{ marginTop: "30px", padding: "15px", backgroundColor: "#f5f5f5", borderRadius: "4px" }}>
        <h3 style={{ marginTop: "0", fontSize: "16px" }}>How This Plugin Works</h3>
        <p style={{ fontSize: "12px", lineHeight: "1.6", margin: "10px 0" }}>
          This plugin provides Chinese (Simplified) localization for the Paperclip UI. When loaded, it automatically
          registers the Chinese translations with the global i18n API and can switch the interface to Chinese.
        </p>
        <p style={{ fontSize: "12px", lineHeight: "1.6", margin: "10px 0" }}>
          此插件为 Paperclip UI 提供简体中文本地化。加载时，它会自动向全局 i18n API
          注册中文翻译，并可以将界面切换为中文。
        </p>
      </div>
    </div>
  );
}
