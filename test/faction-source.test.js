// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";

import { STARSMITH_ID } from "../esmodules/constants.js";
import { fakePack, fakeTable, stubGame } from "./helpers.js";

// oracle-tables.js caches each pack's index for the session, so every test loads the modules afresh.
let FactionOracles;
let FactionStarsmithOracles;
let FactionSunderedIslesOracles;
let DEFAULT_SOURCE;
let FACTION_SOURCES;
let factionSource;
let factionTypes;

beforeEach(async () => {
    vi.resetModules();
    ({ FactionOracles } = await import("../esmodules/faction-oracles.js"));
    ({ FactionStarsmithOracles } = await import("../esmodules/faction-starsmith-oracles.js"));
    ({ FactionSunderedIslesOracles } = await import("../esmodules/faction-sundered-isles-oracles.js"));
    ({ DEFAULT_SOURCE, FACTION_SOURCES, factionSource, factionTypes } = await import(
        "../esmodules/faction-sources.js"
    ));
});

const link = (label) => `@UUID[Compendium.foundry-ironsworn.starforgedoracles.RollTable.x]{${label}}`;

/** A pack holding one table per Datasworn id of a set, each drawing the given rows. */
function packFor(source, rowsByKey) {
    return fakePack(
        Object.entries(rowsByKey).map(([key, rows], index) => ({
            id: `${index}`,
            dsid: source.ORACLES[key],
            table: fakeTable(rows)
        }))
    );
}

describe("factionSource", () => {
    it("returns the set a faction records", () => {
        stubGame({ modules: [STARSMITH_ID] });
        expect(factionSource("starsmith")).toBe(FactionStarsmithOracles);
        expect(factionSource("sundered_isles")).toBe(FactionSunderedIslesOracles);
    });

    it("falls back to the rulebook set for an unknown key", () => {
        stubGame();
        expect(factionSource("nonsense")).toBe(FACTION_SOURCES[DEFAULT_SOURCE]);
        expect(factionSource(undefined)).toBe(FactionOracles);
    });

    it("falls back to the rulebook set when the set's module is not active", () => {
        stubGame();
        expect(factionSource("starsmith")).toBe(FactionOracles);
    });

    it("keeps the Sundered Isles set, whose oracles ship with the system", () => {
        stubGame();
        expect(factionSource("sundered_isles")).toBe(FactionSunderedIslesOracles);
    });
});

describe("factionTypes", () => {
    it("accepts every type of every set, once each", () => {
        const types = factionTypes();
        for (const source of Object.values(FACTION_SOURCES)) {
            for (const type of source.TYPES) expect(types).toContain(type);
        }
        expect(new Set(types).size).toBe(types.length);
    });
});

describe("FactionOracleSource", () => {
    it("reads the key a row names from its link", () => {
        expect(FactionOracles.rowKey(`<p>${link("Fringe Group")}</p><p>Outsiders</p>`)).toBe("fringe_group");
        expect(FactionOracles.rowKey("<p>AI Hive</p>")).toBe("ai_hive");
    });

    it("offers the rulebook types with the oracle's own wording", async () => {
        stubGame({
            packs: {
                [FactionOracles.PACK]: fakePack([
                    {
                        id: "type",
                        dsid: FactionOracles.ORACLES.type,
                        table: fakeTable([], {
                            results: [
                                { description: `<p>${link("Guild")}</p><p>Commercial</p>` },
                                { description: `<p>${link("Dominion")}</p><p>Governing power</p>` },
                                { description: `<p>${link("Cult")}</p><p>Not a type here</p>` }
                            ]
                        })
                    }
                ])
            }
        });
        expect(await FactionOracles.typeChoices()).toEqual({
            dominion: "Dominion — Governing power",
            guild: "Guild — Commercial",
            fringe_group: "SFCC.FACTION.TYPE.fringe_group"
        });
    });

    it("rolls a type, falling back to the default for a row it does not know", async () => {
        stubGame({ packs: { [FactionOracles.PACK]: packFor(FactionOracles, { type: [`<p>${link("Guild")}</p>`] }) } });
        expect(await FactionOracles.rollType()).toBe("guild");
    });

    it("rolls the default type when the oracle is missing, without failing", async () => {
        stubGame();
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        expect(await FactionOracles.rollType()).toBe(FactionOracles.defaultType);
        expect(warn).toHaveBeenCalledOnce();
    });

    it("rolls an aspect and leadership only for the types that have them", async () => {
        stubGame({
            packs: {
                [FactionOracles.PACK]: packFor(FactionOracles, { dominion: ["Mining"], leadership: ["Council"] })
            }
        });
        expect(await FactionOracles.drawAspect("dominion")).toBe("Mining");
        expect(await FactionOracles.drawLeadership("dominion")).toBe("Council");
        expect(await FactionOracles.drawLeadership("guild")).toBe("");
        expect(await FactionStarsmithOracles.drawAspect("not_a_type")).toBe("");
    });

    it("draws an oracle several times where the rulebook asks for more than one result", async () => {
        stubGame({
            packs: {
                [FactionSunderedIslesOracles.PACK]: packFor(FactionSunderedIslesOracles, {
                    society_chronicles: ["A", "B", "A", "C"]
                })
            }
        });
        vi.spyOn(Math, "random").mockReturnValue(0.99);
        expect(FactionSunderedIslesOracles.drawCount("society_chronicles")).toBe(3);
        expect((await FactionSunderedIslesOracles.draw("society_chronicles")).description).toBe("A, B");
    });

    it("assembles a name from a template", async () => {
        stubGame({
            packs: {
                [FactionOracles.PACK]: packFor(FactionOracles, {
                    legacy: ["Silver"],
                    affiliation: ["Network"],
                    identity: ["Pilgrims"]
                })
            }
        });
        vi.stubGlobal(
            "Roll",
            class {
                async evaluate() {
                    this.total = 60;
                    return this;
                }
            }
        );
        expect(await FactionOracles.rollName("guild")).toBe("Pilgrims of the Silver Network");
    });

    it("rolls no name rather than half of one when a part is missing", async () => {
        stubGame({ packs: { [FactionOracles.PACK]: packFor(FactionOracles, { legacy: ["Silver"] }) } });
        vi.stubGlobal(
            "Roll",
            class {
                async evaluate() {
                    this.total = 10;
                    return this;
                }
            }
        );
        vi.spyOn(console, "warn").mockImplementation(() => {});
        expect(await FactionOracles.rollName("guild")).toBe("");
    });
});

describe("FactionSunderedIslesOracles", () => {
    it("adds the type's own oracles and the cursed ones to the description", () => {
        expect(FactionSunderedIslesOracles.descriptionOracles("empire")).toEqual([
            "influence",
            "relationship",
            "empire_leadership",
            "empire_tactics",
            "empire_vulnerabilities",
            "cursed_role",
            "cursed_aspects"
        ]);
    });

    it("fills a name template, rolling one theme for its Aspect and Persona", async () => {
        const S = FactionSunderedIslesOracles;
        stubGame({
            packs: {
                [S.PACK]: packFor(S, {
                    culture: ["Tidal"],
                    theme_type: [`<p>${link("Secrecy")}</p>`],
                    theme_secrecy_aspect: ["Veiled"],
                    theme_secrecy_persona: ["Whisperers"]
                })
            }
        });
        const template = `${link("Faction Name: Culture")} ${link("Theme Type")} Aspect ${link("Theme Type")} Persona`;
        expect(await S.fillNameTemplate(template)).toBe("Tidal Veiled Whisperers");
        expect(game.packs.get(S.PACK).getDocument).toHaveBeenCalled();
    });

    it("follows a link to an oracle it has no name for", async () => {
        const S = FactionSunderedIslesOracles;
        stubGame();
        vi.stubGlobal("fromUuid", async () => fakeTable(["<p>Corsairs</p>"]));
        expect(await S.fillNameTemplate(`The ${link("Something Else")}`)).toBe("The Corsairs");
    });

    it("rolls no name when its template table is missing", async () => {
        stubGame();
        vi.spyOn(console, "warn").mockImplementation(() => {});
        expect(await FactionSunderedIslesOracles.rollName("society")).toBe("");
    });
});
