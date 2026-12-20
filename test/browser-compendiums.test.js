import fs from "node:fs";
import path from "node:path";

import { describe, expect, it, vi } from "vitest";

import {
    addCustomCompendiums,
    BROWSER_COMPENDIUMS,
    folderAuthor,
    initBrowserCompendiums,
    shortFolderLabel
} from "../esmodules/browser-compendiums.js";
import { BROWSER_AUTHORS } from "../esmodules/constants.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const LANG = JSON.parse(fs.readFileSync(path.join(ROOT, "lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));
const TYPES = { asset: "asset", foe: "foe", move: "sfmove" };
const packDocs = (name) => {
    const dir = path.join(ROOT, "json-packs", path.basename(MANIFEST.packs.find((p) => p.name === name).path));
    return fs.readdirSync(dir).map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
};
const stubSettings = (on = []) =>
    vi.stubGlobal("game", {
        i18n: { localize: (key) => translate(key) ?? key },
        settings: {
            register: () => {},
            get: (_ns, key) => on.some((name) => BROWSER_AUTHORS.find((a) => a.name === name).setting === key)
        }
    });

describe("BROWSER_COMPENDIUMS", () => {
    const listed = Object.values(BROWSER_COMPENDIUMS).flatMap((kinds) =>
        Object.entries(kinds).flatMap(([kind, packs]) => packs.map((p) => ({ kind, ...p })))
    );

    it.each(listed)("$name is a manifest pack of $kind entries with a title", ({ kind, name, title }) => {
        const entry = MANIFEST.packs.find((p) => p.name === name);
        expect(entry, name).toBeDefined();
        const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
        const types = fs
            .readdirSync(dir)
            .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")))
            .filter((doc) => !doc._key.startsWith("!folders!"))
            .map((doc) => doc.type);
        expect(new Set(types)).toEqual(new Set([TYPES[kind]]));
        expect(typeof translate(title), title).toBe("string");
    });

    it("lists every asset and move pack", () => {
        const browsable = MANIFEST.packs.filter((p) => /custom-(assets|moves)$/.test(p.path)).map((p) => p.name);
        expect(listed.map((p) => p.name).sort()).toEqual(browsable.sort());
    });
});

describe("BROWSER_AUTHORS", () => {
    it("has a setting for exactly the authors of the asset and move folders", () => {
        const topFolders = Object.values(BROWSER_COMPENDIUMS.starforged)
            .flat()
            .flatMap(({ name }) => packDocs(name))
            .filter((doc) => doc._key.startsWith("!folders!") && doc.folder == null)
            .map((doc) => folderAuthor(doc.name));
        expect(topFolders).not.toContain(undefined);
        expect([...new Set(topFolders)].sort()).toEqual(BROWSER_AUTHORS.map((a) => a.name).sort());
    });

    it("has unique settings", () => {
        expect(new Set(BROWSER_AUTHORS.map((a) => a.setting)).size).toBe(BROWSER_AUTHORS.length);
    });
});

describe("addCustomCompendiums", () => {
    it("adds the Starforged section's compendiums of the browser's kind, and nothing to other rulesets", () => {
        stubSettings(["Iceyman"]);
        const packs = [];
        addCustomCompendiums({ kind: "asset", rulesetKey: "starforged", packs });
        addCustomCompendiums({ kind: "move", rulesetKey: "classic", packs });
        addCustomCompendiums({ kind: "foe", rulesetKey: "starforged", packs });
        const pack = "starforged-custom-oracles.starforgedcustomassets";
        expect(packs).toEqual([
            { pack, title: "SF Custom", folderLabel: shortFolderLabel, filter: expect.any(Function) }
        ]);
    });

    it("keeps only the folders of the authors whose settings are on", () => {
        stubSettings(["Ludic Pen", "shawn-tomkin"]);
        const packs = [];
        addCustomCompendiums({ kind: "asset", rulesetKey: "starforged", packs });
        const { filter } = packs[0];
        expect(filter("Assets by Ludic Pen / Path Assets")).toBe(true);
        expect(filter("Assets by shawn-tomkin")).toBe(true);
        expect(filter("Moves by shawn-tomkin / Failure Moves")).toBe(true);
        expect(filter("Assets by Iceyman / Path Assets")).toBe(false);
        expect(filter("Assets by Ludic Pen Fan / Path Assets")).toBe(false);
        expect(filter("")).toBe(false);
    });
});

describe("initBrowserCompendiums", () => {
    it("registers a setting per author, off by default and localized, and the hook only while one is on", () => {
        const on = vi.fn();
        vi.stubGlobal("Hooks", { on });
        for (const enabled of [[], ["cdoghusk"]]) {
            const registered = [];
            stubSettings(enabled);
            game.settings.register = (_ns, key, config) => registered.push({ key, ...config });
            initBrowserCompendiums();
            expect(registered.map((r) => r.key)).toEqual(BROWSER_AUTHORS.map((a) => a.setting));
            for (const setting of registered) {
                expect(setting).toMatchObject({ scope: "world", type: Boolean, default: false, requiresReload: true });
                expect(typeof translate(setting.name), setting.name).toBe("string");
                expect(typeof translate(setting.hint)).toBe("string");
            }
        }
        expect(on).toHaveBeenCalledTimes(1);
        expect(on).toHaveBeenCalledWith("ironswornCompendiums", addCustomCompendiums);
    });
});

describe("folderAuthor", () => {
    it.each([
        ["Assets by Iceyman / Path Assets", "Iceyman"],
        ["Assets by Ludic Pen", "Ludic Pen"],
        ["Moves by shawn-tomkin / Failure Moves", "shawn-tomkin"],
        ["Companion Assets", undefined],
        ["", undefined]
    ])("%s is by %s", (path, author) => {
        expect(folderAuthor(path)).toBe(author);
    });
});

describe("shortFolderLabel", () => {
    it.each([
        ["Assets by Iceyman / Path Assets", "Iceyman / Path"],
        ["Assets by cdoghusk / Path Assets / Species", "cdoghusk / Path / Species"],
        ["Moves by Iceyman / Legacy Moves", "Iceyman / Legacy"],
        ["Moves by GrimsonGrudgebringer", "GrimsonGrudgebringer"],
        ["Companion Assets", "Companion"],
        ["Corruption Moves", "Corruption"],
        ["Combat Talent", "Combat Talent"]
    ])("%s becomes %s", (path, label) => {
        expect(shortFolderLabel(path)).toBe(label);
    });
});

describe("move categories", () => {
    it("gives every move a colored border: its folder has a color, or the compendium does", () => {
        const moves = Object.values(BROWSER_COMPENDIUMS)
            .flatMap((kinds) => kinds.move ?? [])
            .map((entry) => (typeof entry === "string" ? { name: entry } : entry));
        for (const { name, color } of moves) {
            const entry = MANIFEST.packs.find((p) => p.name === name);
            const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
            const docs = fs
                .readdirSync(dir)
                .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
            const folderDocs = docs.filter((doc) => doc._key.startsWith("!folders!"));
            const folders = new Map(folderDocs.map((doc) => [doc._id, doc]));
            for (const move of docs.filter((doc) => doc.type === "sfmove")) {
                const folderColor = folders.get(move.folder)?.color;
                expect(folderColor ?? color, `${name}: ${move.name}`).toMatch(/^#[0-9a-f]{6}$/i);
            }
        }
    });
});
