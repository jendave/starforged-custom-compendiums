/**
 * Adds the Starforged Custom Compendiums assets and moves to the Ironsworn & Starforged character sheet's asset
 * browser and move list, in the Starforged section, one category per compendium folder ("SF Custom:
 * Iceyman / Path").
 *
 * Each author has a setting, off by default, so a world lists only the authors it wants. Their items can still be
 * added by copying them into the system's Custom Assets and Custom Moves folders. Uses the system's
 * `ironswornCompendiums` hook; a system version without it shows nothing new.
 */

import { BROWSER_AUTHORS, MODULE_ID, SYSTEM_ID } from "./constants.js";

/** The compendiums each browser offers, by ruleset, with the label key of each one's title. */
export const BROWSER_COMPENDIUMS = {
    starforged: {
        asset: [{ name: "starforgedcustomassets", title: "SFCC.BROWSER.Title" }],
        move: [{ name: "starforgedcustommoves", title: "SFCC.BROWSER.Title" }]
    }
};

/**
 * Shorten a folder path for a browser category's title: "Assets by Iceyman / Path Assets" becomes "Iceyman / Path",
 * and "Corruption Moves" becomes "Corruption". The compendium keeps the full folder names.
 * @param {string} path   Folder names, outermost first, joined by " / ".
 * @returns {string}
 */
export function shortFolderLabel(path) {
    return path
        .split(" / ")
        .map((part) => part.replace(/^(Assets|Moves) by /, "").replace(/ (Assets|Moves)$/, ""))
        .join(" / ");
}

/**
 * The author of a folder path, from its outermost folder: "Assets by Iceyman / Path Assets" is by "Iceyman".
 * @param {string} path   Folder names, outermost first, joined by " / ".
 * @returns {string|undefined}
 */
export function folderAuthor(path) {
    return /^(?:Assets|Moves) by (.+?)(?: \/ |$)/.exec(path)?.[1];
}

/**
 * The authors whose settings are on.
 * @returns {Set<string>}
 */
export function enabledAuthors() {
    return new Set(BROWSER_AUTHORS.filter(({ setting }) => game.settings.get(MODULE_ID, setting)).map((a) => a.name));
}

/**
 * Add the module's compendiums of a browser's kind to the ruleset section being built.
 * @param {object} data
 * @param {string} data.kind                              `asset`, `foe` or `move`.
 * @param {string} data.rulesetKey                        The ruleset section, such as `starforged`.
 * @param {object[]} data.packs                          The compendiums to add; changed in place.
 */
export function addCustomCompendiums({ kind, rulesetKey, packs }) {
    const authors = enabledAuthors();
    const filter = (path) => authors.has(folderAuthor(path));
    for (const { name, title } of BROWSER_COMPENDIUMS[rulesetKey]?.[kind] ?? []) {
        packs.push({
            pack: `${MODULE_ID}.${name}`,
            title: game.i18n.localize(title),
            folderLabel: shortFolderLabel,
            filter
        });
    }
}

/** Register a setting per author, and the hook while any of them is on. */
export function initBrowserCompendiums() {
    for (const { setting } of BROWSER_AUTHORS) {
        game.settings.register(MODULE_ID, setting, {
            name: `SFCC.SETTINGS.BrowserAuthors.${setting}`,
            hint: "SFCC.SETTINGS.BrowserAuthors.Hint",
            scope: "world",
            config: true,
            type: Boolean,
            default: false,
            requiresReload: true
        });
    }
    if (enabledAuthors().size > 0) Hooks.on("ironswornCompendiums", addCustomCompendiums);
}

// The system is only known once Foundry starts, after module scripts load, so the check waits for "init".
if (globalThis.Hooks) {
    Hooks.once("init", () => {
        if (game.system?.id !== SYSTEM_ID) return;
        initBrowserCompendiums();
    });
}
