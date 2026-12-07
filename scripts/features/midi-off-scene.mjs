// Skips midi-qol's "Token on another scene" prompt. When the GM uses an actor whose token is on a
// scene they aren't viewing, midi-qol asks whether to view that scene; with this rule the use goes
// ahead on the current scene, as if "Use it anyway" had been chosen. midi-qol's files are untouched:
// the rule answers that one dialog (matched by its localized title and its "use" button).
export const ID = "midiOffScene";

const TITLE_KEY = "midi-qol.UseOffScene.Title";

/** True when a DialogV2.wait config is midi-qol's off-scene use prompt. */
export function isOffScenePrompt(config, localizedTitle) {
  if (!config || !localizedTitle || localizedTitle === TITLE_KEY) return false;
  const title = config.window?.title;
  const buttons = Array.isArray(config.buttons) ? config.buttons : [];
  return title === localizedTitle && buttons.some(b => b?.action === "use");
}

export function register() {
  Hooks.once("setup", () => {
    if (!game.modules.get("midi-qol")?.active) return;
    const DialogV2 = foundry.applications?.api?.DialogV2;
    if (typeof DialogV2?.wait !== "function") return;
    const original = DialogV2.wait;
    DialogV2.wait = function (config, ...rest) {
      if (isOffScenePrompt(config, game.i18n.localize(TITLE_KEY))) return Promise.resolve("use");
      return original.call(this, config, ...rest);
    };
  });
}
