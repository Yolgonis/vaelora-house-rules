import assert from "node:assert/strict";
import test from "node:test";
import { applyFaithOnly } from "../scripts/features/faith-only.mjs";

test("drops Ariadne's Mettle and Perseverance, keeps its Faith and core skills", () => {
  const faith = { fullKey: "faith", ability: "wis" };
  const skills = {
    acr: { fullKey: "acrobatics" },
    met: { fullKey: "mettle" },
    pers: { fullKey: "perseverance" },
    fat: faith
  };
  assert.deepEqual(applyFaithOnly(skills), { dropped: ["met", "pers"], added: false });
  assert.deepEqual(Object.keys(skills), ["acr", "fat"]);
  assert.equal(skills.fat, faith);
});

test("adds Faith when Ariadne's skills are off", () => {
  const skills = { acr: { fullKey: "acrobatics" } };
  assert.deepEqual(applyFaithOnly(skills), { dropped: [], added: true });
  assert.deepEqual(skills.fat, { ability: "wis", fullKey: "faith", icon: "", label: "Faith", reference: "" });
});

test("leaves a same-key skill from another source alone", () => {
  const skills = { met: { fullKey: "metallurgy" }, fat: { fullKey: "faith" } };
  assert.deepEqual(applyFaithOnly(skills).dropped, []);
  assert.ok(skills.met);
  assert.deepEqual(applyFaithOnly(undefined), { dropped: [], added: false });
});
