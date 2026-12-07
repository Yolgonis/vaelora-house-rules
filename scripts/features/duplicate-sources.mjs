// Hides duplicate compendium entries in the D&D 5e Compendium Browser. When one of the table's own
// (purchased) sources has an entry, the same-named entry with the same type and source book coming
// from another package (e.g. an automation module's copy) is left out of the browser results.
// Nothing is deleted; only entries that have an owned twin are hidden.
export const ID = "duplicateSources";

/** Packages whose content belongs to the table (the purchased books). */
export const OWNED_PACKAGES = new Set([
  "dnd-players-handbook",
  "dnd-dungeon-masters-guide",
  "dnd-heroes-faerun",
  "dnd-forge-artificer",
  "grim-hollow-players-guide",
  "dnd-monster-manual",
  "drakkenheim-monsters",
  "dnd-ravenloft-horrors-within",
  "dnd-tashas-cauldron",
  "mage-hand-press-valdas-spire-of-secrets",
  "dnd-arcana-unleashed"
]);

/**
 * Other spellings that some modules use for the owned books. Each maps to the book key the owned
 * module registers, so the Source filter lists the book once and copies are matched as duplicates.
 */
export const BOOK_ALIASES = {
  "Tasha’s Cauldron of Everything": "TCoE",
  "EFotA": "EFA",
  "FRHoF": "HoF",
  "RtHW": "RHW",
  "MoDr": "MoD",
  "Grim Hollow: Player's Guide": "GHPG",
  "AU": "AUN",
  "Player's Handbook (2024)": "PHB 2024"
};

const hidden = new Set();

/** The owned book key for a source book value (aliases resolved). */
export function canonicalBook(book) {
  const value = String(book ?? "").trim();
  return BOOK_ALIASES[value] ?? value;
}

/** Key that identifies "the same entry": document type, subtype, name and source book. */
export function entryKey({ documentName, type, name, book }) {
  return `${documentName}|${type ?? ""}|${String(name ?? "").trim().toLowerCase()}|${canonicalBook(book).toLowerCase()}`;
}

/** Give every alias the same label as its owned book, so the Source filter shows the book once. */
function registerAliasLabels() {
  const books = CONFIG.DND5E?.sourceBooks;
  if (!books) return;
  for (const [alias, key] of Object.entries(BOOK_ALIASES)) {
    if (!(key in books) || (alias in books)) continue;
    books[alias] = books[key];
  }
}

/**
 * Pick the UUIDs to hide.
 * @param {{uuid:string, packageName:string, documentName:string, type?:string, name:string, book?:string}[]} entries
 * @param {Set<string>} owned  Package ids that count as the table's own sources.
 * @returns {Set<string>}  UUIDs of non-owned entries that have an owned twin.
 */
export function findDuplicates(entries, owned = OWNED_PACKAGES) {
  const ownedKeys = new Set();
  for (const e of entries) if (e.book && owned.has(e.packageName)) ownedKeys.add(entryKey(e));
  const result = new Set();
  for (const e of entries) {
    if (!e.book || owned.has(e.packageName)) continue;
    if (ownedKeys.has(entryKey(e))) result.add(e.uuid);
  }
  return result;
}

async function collectEntries() {
  const entries = [];
  for (const pack of game.packs) {
    if (!["Item", "Actor"].includes(pack.documentName)) continue;
    let index;
    try { index = await pack.getIndex({ fields: ["system.source", "type"] }); }
    catch (err) { console.warn(`Vaelora House Rules | ${pack.collection} could not be indexed`, err); continue; }
    for (const i of index) {
      const source = i.system?.source;
      const book = (source && typeof source === "object") ? source.book : null;
      entries.push({
        uuid: i.uuid ?? `Compendium.${pack.collection}.${pack.documentName}.${i._id}`,
        packageName: pack.metadata.packageName,
        documentName: pack.documentName,
        type: i.type,
        name: i.name,
        book
      });
    }
  }
  return entries;
}

export function register() {
  const Browser = globalThis.dnd5e?.applications?.CompendiumBrowser;
  if (!Browser?.fetch) {
    console.warn("Vaelora House Rules | CompendiumBrowser.fetch not found; duplicate hiding disabled.");
    return;
  }
  const original = Browser.fetch;
  Browser.fetch = async function(...args) {
    const [results] = await Promise.all([original.apply(this, args), loadHidden()]);
    if (!hidden.size || !Array.isArray(results)) return results;
    return results.filter(r => !hidden.has(r?.uuid));
  };
}

let loading = null;

/**
 * Index the packs and pick the duplicates, once per session. Runs when the Compendium Browser first
 * fetches, so clients that never open it don't index every pack while the world loads.
 */
function loadHidden() {
  loading ??= (async () => {
    const found = findDuplicates(await collectEntries());
    hidden.clear();
    for (const uuid of found) hidden.add(uuid);
    console.log(`Vaelora House Rules | ${hidden.size} duplicate compendium entries hidden from the Compendium Browser.`);
  })().catch(err => {
    loading = null;
    console.warn("Vaelora House Rules | duplicate compendium entries could not be collected", err);
  });
  return loading;
}

export async function ready() {
  registerAliasLabels();
}

/** For the console: `game.modules.get("vaelora-house-rules").api.hiddenDuplicates()` */
export async function hiddenDuplicates() {
  await loadHidden();
  return [...hidden];
}
