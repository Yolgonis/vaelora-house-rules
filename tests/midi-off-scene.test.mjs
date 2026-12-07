import assert from "node:assert/strict";
import test from "node:test";
import { isOffScenePrompt, register } from "../scripts/features/midi-off-scene.mjs";

const TITLE = "Token on another scene";
const prompt = {
  window: { title: TITLE },
  buttons: [{ action: "view" }, { action: "use" }, { action: "cancel" }]
};

test("matches only midi-qol's off-scene use prompt", () => {
  assert.equal(isOffScenePrompt(prompt, TITLE), true);
  assert.equal(isOffScenePrompt({ ...prompt, window: { title: "Reaction on another scene" } }, TITLE), false);
  assert.equal(isOffScenePrompt({ ...prompt, buttons: [{ action: "view" }] }, TITLE), false);
  assert.equal(isOffScenePrompt(prompt, "midi-qol.UseOffScene.Title"), false); // midi-qol's language not loaded
  assert.equal(isOffScenePrompt(undefined, TITLE), false);
});

function stub(midiActive) {
  const once = new Map();
  const calls = [];
  const DialogV2 = { wait: async config => { calls.push(config); return "shown"; } };
  globalThis.Hooks = { once: (name, cb) => once.set(name, cb) };
  globalThis.foundry = { applications: { api: { DialogV2 } } };
  globalThis.game = {
    modules: { get: id => (id === "midi-qol" ? { active: midiActive } : undefined) },
    i18n: { localize: key => (key === "midi-qol.UseOffScene.Title" ? TITLE : key) }
  };
  register();
  once.get("setup")();
  return { DialogV2, calls };
}

test("answers the prompt with 'use' and leaves other dialogs alone", async () => {
  const { DialogV2, calls } = stub(true);
  assert.equal(await DialogV2.wait(prompt), "use");
  assert.equal(calls.length, 0);
  assert.equal(await DialogV2.wait({ window: { title: "Other" }, buttons: [] }), "shown");
  assert.equal(calls.length, 1);
});

test("does nothing when midi-qol is not active", async () => {
  const { DialogV2, calls } = stub(false);
  assert.equal(await DialogV2.wait(prompt), "shown");
  assert.equal(calls.length, 1);
});
