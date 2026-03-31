import { definePlugin, runWorker } from "@paperclipai/plugin-sdk";
import { zhCN } from "./locales/zh-CN.js";

const PLUGIN_NAME = "i18n-zh";
const HEALTH_MESSAGE = "Chinese localization plugin ready";
const DEFAULT_LOCALE = "zh-CN";

/**
 * Worker lifecycle hooks for the Chinese localization plugin.
 * Provides data handlers for getting translations and locale preferences,
 * and actions for setting locale preferences.
 */
const plugin = definePlugin({
  /**
   * Called when the host starts the plugin worker.
   */
  async setup(ctx) {
    // Register data handler to retrieve Chinese translations
    ctx.onData("get-translations", async () => {
      return zhCN;
    });

    // Register data handler to get current locale from plugin state
    ctx.onData("get-locale", async () => {
      const state = await ctx.getPluginState();
      return state?.locale || DEFAULT_LOCALE;
    });

    // Register action to set locale preference in plugin state
    ctx.onAction("set-locale", async (locale: string) => {
      await ctx.setPluginState({ locale });
      return { success: true, locale };
    });

    ctx.logger.info(`${PLUGIN_NAME} plugin setup complete`);
  },

  /**
   * Called by the host health probe endpoint.
   */
  async onHealth() {
    return { status: "ok", message: HEALTH_MESSAGE };
  },
});

export default plugin;
runWorker(plugin, import.meta.url);
