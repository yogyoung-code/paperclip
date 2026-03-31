import type { PaperclipPluginManifestV1 } from "@paperclipai/plugin-sdk";

/**
 * Stable plugin ID used by host registration and namespacing.
 */
const PLUGIN_ID = "paperclip.i18n-zh";
const PLUGIN_VERSION = "0.1.0";
const I18N_SETTINGS_PAGE_SLOT_ID = "i18n-settings-page";
const I18N_SETTINGS_PAGE_EXPORT_NAME = "I18nSettingsPage";
const LANGUAGE_TOGGLE_LAUNCHER_ID = "language-toggle-launcher";
const LANGUAGE_TOGGLE_EXPORT_NAME = "LanguageToggle";

/**
 * Plugin manifest for Chinese (Simplified) localization.
 * Provides UI components to register and toggle Chinese translations.
 */
const manifest: PaperclipPluginManifestV1 = {
  id: PLUGIN_ID,
  apiVersion: 1,
  version: PLUGIN_VERSION,
  displayName: "简体中文 (Chinese Simplified)",
  description:
    "Provides Chinese (Simplified) translations for the Paperclip UI. 安装后自动将界面切换为简体中文。",
  author: "Paperclip",
  categories: ["ui"],
  capabilities: [
    "ui.settingsPage.register",
    "ui.globalToolbarButton.register",
    "plugin.state.read",
    "plugin.state.write",
  ],
  entrypoints: {
    worker: "./dist/worker.js",
    ui: "./dist/ui",
  },
  ui: {
    slots: [
      {
        type: "settingsPage",
        id: I18N_SETTINGS_PAGE_SLOT_ID,
        displayName: "Language Settings",
        exportName: I18N_SETTINGS_PAGE_EXPORT_NAME,
      },
    ],
    launchers: [
      {
        type: "globalToolbarButton",
        id: LANGUAGE_TOGGLE_LAUNCHER_ID,
        displayName: "Language Toggle",
        exportName: LANGUAGE_TOGGLE_EXPORT_NAME,
      },
    ],
  },
};

export default manifest;
