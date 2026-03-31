# Paperclip Chinese (Simplified) Localization Plugin

简体中文 / Simplified Chinese

## Overview / 概述

This plugin provides comprehensive Chinese (Simplified) localization for the Paperclip UI. It demonstrates how to build a proper internationalization (i18n) plugin that bridges the plugin system with the core i18n framework.

此插件为 Paperclip UI 提供全面的简体中文本地化。它演示了如何构建一个适当的国际化 (i18n) 插件，将插件系统与核心 i18n 框架相结合。

## Features / 特性

- Automatic Chinese (Simplified) translation registration on plugin load
- Global toolbar button to toggle between English and Chinese
- Settings page for language preference management
- Bridge between the plugin system and core i18n API
- Comprehensive translation coverage (700+ UI strings)

## Installation / 安装

The plugin is designed to be installed as part of the Paperclip monorepo:

```bash
pnpm install
pnpm build
```

## How It Works / 工作原理

### Architecture

The plugin consists of three main components:

1. **Worker** (`src/worker.ts`)
   - Manages plugin lifecycle and state
   - Provides data handlers for retrieving translations and locale
   - Handles locale preference persistence

2. **UI Components** (`src/ui/index.tsx`)
   - **LanguageToggle**: Toolbar button for quick language switching
   - **I18nSettingsPage**: Comprehensive settings page for locale management
   - Automatically registers Chinese translations with the global i18n API

3. **Translations** (`src/locales/zh-CN.ts`)
   - Complete Chinese (Simplified) translation dictionary
   - Maps UI keys to Chinese strings
   - Extensible for future improvements

### Global I18n API Integration

When the plugin loads, it:

1. Checks for the global `window.__paperclipI18n__` API
2. Registers Chinese translations using `registerLocale("zh-CN", translations)`
3. Optionally auto-switches the locale to Chinese
4. Listens for the "paperclip-i18n-ready" event as a fallback

This mechanism allows the plugin to bridge the plugin system with the core i18n framework seamlessly.

## Usage / 用法

### Toolbar Button

The plugin automatically adds a language toggle button to the global toolbar. Click it to switch between English and Chinese.

### Settings Page

Navigate to the plugin settings to:
- View the current language selection
- Choose your preferred locale from the dropdown
- Save your language preference for future sessions

### For Developers / 对开发者

To integrate additional locales or extend translations:

1. Add new translations to `src/locales/zh-CN.ts`
2. Update the `availableLocales` in `src/ui/index.tsx`
3. Extend the worker's data handlers for additional locales
4. Rebuild: `pnpm build`

## Plugin Manifest / 插件清单

```typescript
{
  id: "paperclip.i18n-zh",
  displayName: "简体中文 (Chinese Simplified)",
  description: "Provides Chinese (Simplified) translations for the Paperclip UI",
  capabilities: [
    "ui.settingsPage.register",
    "ui.globalToolbarButton.register",
    "plugin.state.read",
    "plugin.state.write"
  ]
}
```

## Capabilities / 能力

- `ui.settingsPage.register`: Register the language settings page
- `ui.globalToolbarButton.register`: Register the language toggle button
- `plugin.state.read`: Read locale preference from plugin state
- `plugin.state.write`: Save locale preference to plugin state

## Translation Coverage / 翻译覆盖

The plugin provides translations for 700+ UI strings covering:

- Agent management (agents, configurations, status)
- Approvals and workflows (approval states, actions)
- Comments and collaboration (comment threads, discussions)
- Common UI elements (buttons, dialogs, forms, inputs)
- Navigation and menus (command palette, sidebars)
- Settings and preferences (configuration options, layouts)
- And much more...

## Building / 构建

```bash
# Build the plugin
pnpm build

# Type check
pnpm typecheck

# Clean build artifacts
pnpm clean
```

## Structure / 结构

```
plugin-i18n-zh/
├── src/
│   ├── index.ts              # Entry point
│   ├── manifest.ts           # Plugin manifest and metadata
│   ├── worker.ts             # Worker lifecycle and data handlers
│   ├── ui/
│   │   └── index.tsx         # UI components (LanguageToggle, I18nSettingsPage)
│   └── locales/
│       └── zh-CN.ts          # Chinese translation dictionary
├── tsconfig.json             # TypeScript configuration
├── package.json              # Package metadata
└── README.md                 # This file
```

## Future Enhancements / 未来改进

- Additional language support (Traditional Chinese, Japanese, Korean, etc.)
- Dynamic translation loading
- Translation crowdsourcing integration
- RTL (right-to-left) language support
- Pluralization and context-aware translations

## Author / 作者

Paperclip

## License / 许可证

Same as Paperclip main repository.
