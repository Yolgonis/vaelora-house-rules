import assert from "node:assert/strict";
import test from "node:test";
import { findDuplicates, entryKey } from "../scripts/features/duplicate-sources.mjs";

const owned = new Set(["dnd-tashas-cauldron", "dnd-players-handbook"]);
const e = (uuid, packageName, name, book, type = "feat", documentName = "Item") => ({ uuid, packageName, name, book, type, documentName });

test("hides a non-owned copy that has an owned twin", () => {
  const hidden = findDuplicates([
    e("A", "dnd-tashas-cauldron", "Piercer", "TCoE"),
    e("B", "chris-premades", "Piercer", "TCoE")
  ], owned);
  assert.deepEqual([...hidden], ["B"]);
});

test("keeps non-owned entries without an owned twin", () => {
  const hidden = findDuplicates([
    e("A", "dnd-tashas-cauldron", "Piercer", "TCoE"),
    e("B", "chris-premades", "Fey Touched", "TCoE"),
    e("C", "chris-premades", "Piercer", "XGE")
  ], owned);
  assert.equal(hidden.size, 0);
});

test("never hides owned duplicates and requires the same type", () => {
  const hidden = findDuplicates([
    e("A", "dnd-players-handbook", "Lucky", "PHB 2024", "feat"),
    e("B", "dnd-players-handbook", "Lucky", "PHB 2024", "feat"),
    e("C", "midi-qol", "Lucky", "PHB 2024", "spell")
  ], owned);
  assert.equal(hidden.size, 0);
});

test("matches copies that use another spelling of an owned book", () => {
  const hidden = findDuplicates([
    e("A", "dnd-tashas-cauldron", "Guardian Emblem", "TCoE", "equipment"),
    e("B", "chris-premades", "Guardian Emblem", "Tasha’s Cauldron of Everything", "equipment"),
    e("C", "dnd-players-handbook", "Aid", "PHB 2024", "spell"),
    e("D", "midi-qol", "Aid", "Player's Handbook (2024)", "spell")
  ], owned);
  assert.deepEqual([...hidden].sort(), ["B", "D"]);
});

test("key ignores case and surrounding spaces", () => {
  assert.equal(entryKey(e("x", "p", " Piercer ", "tcoe")), entryKey(e("y", "q", "piercer", "TCoE")));
});
