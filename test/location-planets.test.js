import fs from "node:fs";
import path from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { STARSMITH_ID } from "../esmodules/constants.js";
import { BETTER_MOONS_PLANETS } from "../esmodules/better-moons-planets.js";
import { EXOTIC_PLANETS } from "../esmodules/exotic-planets.js";
import { EXPLORATION_ARRAYS } from "../esmodules/exploration-arrays.js";
import {
    addPlanetOracles,
    addPlanetTypes,
    enabledPlanetTypes,
    explorationRows,
    planetOracles,
    PLANET_TYPES,
    tableUuid
} from "../esmodules/location-planets.js";
import { stubGame } from "./helpers.js";

const ORACLES = path.resolve(import.meta.dirname, "../json-packs/starforged-custom-oracles");
const SYSTEM_PLANETS = path.resolve(import.meta.dirname, "../../foundry-ironsworn/system/assets/planets");

/** Every table in the oracle pack, by id. */
const TABLES = new Map(
    fs
        .readdirSync(ORACLES)
        .map((name) => JSON.parse(fs.readFileSync(path.join(ORACLES, name), "utf8")))
        .filter((doc) => doc._key.startsWith("!tables!"))
        .map((doc) => [doc._id, doc])
);

/** The rows the system builds for a Starforged planet: three type-specific rows, then Peril and Opportunity. */
function systemRows() {
    const typed = (title) => ({ title, dsid: `oracle_rollable:starforged/planet/x/${title}`, requiresKlass: true });
    const generic = (title) => ({ title, dsid: `oracle_rollable:starforged/planet/${title}` });
    return [
        [typed("atmosphere"), typed("observed_from_space")],
        [typed("settlements"), typed("life")],
        [typed("feature")],
        [generic("peril/lifebearing"), generic("opportunity/lifebearing")],
        [generic("peril/lifeless"), generic("opportunity/lifeless")]
    ];
}

describe("EXOTIC_PLANETS", () => {
    it("names tables that exist in the oracle pack", () => {
        for (const planet of EXOTIC_PLANETS) {
            const ids = [
                planet.names,
                planet.atmosphere,
                planet.observedFromSpace,
                planet.life,
                planet.feature,
                ...Object.values(planet.settlements)
            ];
            for (const id of ids) expect(TABLES.has(id), `${planet.label}: ${id}`).toBe(true);
        }
    });

    it("has a settlements table for every region", () => {
        for (const planet of EXOTIC_PLANETS) {
            expect(Object.keys(planet.settlements).sort()).toEqual(["expanse", "outlands", "terminus"]);
        }
    });

    it("uses unique, prefixed type values", () => {
        const values = EXOTIC_PLANETS.map((planet) => planet.value);
        expect(new Set(values).size).toBe(values.length);
        for (const value of values) expect(value).toMatch(/^exotic-/);
    });

    it.runIf(fs.existsSync(SYSTEM_PLANETS))("uses planet tokens the system ships", () => {
        for (const planet of EXOTIC_PLANETS) {
            const token = path.join(SYSTEM_PLANETS, `Starforged-Planet-Token-${planet.image}-01.webp`);
            expect(fs.existsSync(token), token).toBe(true);
        }
    });
});

describe("BETTER_MOONS_PLANETS", () => {
    it("names tables that exist in the oracle pack", () => {
        for (const planet of BETTER_MOONS_PLANETS) {
            for (const { title, table } of planet.rows.flat()) {
                expect(TABLES.has(table), `${planet.label} ${title}: ${table}`).toBe(true);
            }
        }
    });

    it.runIf(fs.existsSync(SYSTEM_PLANETS))("uses planet tokens the system ships", () => {
        for (const planet of BETTER_MOONS_PLANETS) {
            const token = path.join(SYSTEM_PLANETS, `Starforged-Planet-Token-${planet.image}-01.webp`);
            expect(fs.existsSync(token), token).toBe(true);
        }
    });
});

/** The English strings, as Foundry would load them from lang/en.json. */
const LANG = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);

/** Both planet type settings on. */
const PLANETS_ON = { locationExoticPlanets: true, locationBetterMoons: true };

/** Stub `game` with an i18n that reads lang/en.json, falling back to the key the way Foundry does. */
function stubLocalized(settings = PLANETS_ON) {
    const game = stubGame({ settings });
    game.i18n.localize = (key) => translate(key) ?? key;
    return game;
}

describe("PLANET_TYPES", () => {
    it("uses unique, prefixed type values", () => {
        const values = PLANET_TYPES.map((planet) => planet.value);
        expect(new Set(values).size).toBe(values.length);
        for (const value of values) expect(value).toMatch(/^(exotic|better-moons)-/);
    });

    it("names every label and group in lang/en.json, with no two types named alike", () => {
        for (const planet of PLANET_TYPES) {
            expect(typeof translate(planet.label), planet.label).toBe("string");
            expect(typeof translate(planet.group), planet.group).toBe("string");
        }
        const names = PLANET_TYPES.map((planet) => translate(planet.label));
        expect(new Set(names).size).toBe(names.length);
    });

    it("lists the mjatthijs types under Exotic Planets and the ellie-valkyrie types under Better + Moons", () => {
        const groups = Object.fromEntries(PLANET_TYPES.map((planet) => [planet.value, translate(planet.group)]));
        for (const planet of EXOTIC_PLANETS) expect(groups[planet.value]).toBe("Exotic Planets");
        for (const planet of BETTER_MOONS_PLANETS) expect(groups[planet.value]).toBe("Better + Moons");
    });
});

describe("addPlanetTypes", () => {
    beforeEach(() => stubLocalized());

    it("adds every type after the existing ones, leaving their order alone", () => {
        const options = [
            { value: "vital", label: "Vital World" },
            { value: "desert", label: "Desert World" }
        ];
        addPlanetTypes({ subtype: "planet", options });
        expect(options).toHaveLength(2 + PLANET_TYPES.length);
        expect(options.slice(0, 2).map((option) => option.value)).toEqual(["vital", "desert"]);

        const added = options.slice(2);
        const labels = added.map((option) => option.label);
        expect(labels).toEqual([...labels].sort((a, b) => a.localeCompare(b)));
        expect(labels).toContain("Crystal Planet");
        expect(new Set(added.map((option) => option.group))).toEqual(new Set(["Exotic Planets", "Better + Moons"]));

        const crystal = options.find((option) => option.value === "exotic-crystal");
        expect(crystal.group).toBe("Exotic Planets");
        expect(crystal.nameTable).toBe(tableUuid("Zgvo15Q6bq4hIWNH"));
        expect(crystal.img).toBe("systems/foundry-ironsworn/assets/planets/Starforged-Planet-Token-Ice-01.webp");
    });

    it("gives a type without a name table no random name button", () => {
        const options = [];
        addPlanetTypes({ subtype: "planet", options });
        const dustRing = options.find((option) => option.value === "better-moons-dust-ring");
        expect(dustRing).toEqual({
            value: "better-moons-dust-ring",
            label: "Dust Ring World",
            group: "Better + Moons",
            img: "systems/foundry-ironsworn/assets/planets/Starforged-Planet-Token-Shattered-01.webp"
        });
    });

    it("does not add a type twice", () => {
        const options = [];
        addPlanetTypes({ subtype: "planet", options });
        addPlanetTypes({ subtype: "planet", options });
        expect(options).toHaveLength(PLANET_TYPES.length);
    });

    it("leaves other location types alone", () => {
        const options = [{ value: "orbital", label: "Orbital" }];
        addPlanetTypes({ subtype: "settlement", options });
        expect(options).toEqual([{ value: "orbital", label: "Orbital" }]);
    });

    it("adds only the types of the authors whose settings are on", () => {
        for (const [settings, planets] of [
            [{ locationExoticPlanets: true }, EXOTIC_PLANETS],
            [{ locationBetterMoons: true }, BETTER_MOONS_PLANETS],
            [{}, []]
        ]) {
            stubLocalized(settings);
            const options = [];
            addPlanetTypes({ subtype: "planet", options });
            expect(options.map((o) => o.value).sort()).toEqual(planets.map((p) => p.value).sort());
            expect(enabledPlanetTypes().map((p) => p.value).sort()).toEqual(planets.map((p) => p.value).sort());
        }
    });
});

/** The Starforged planet types the system offers. */
const STARFORGED_TYPES = [
    "desert", "furnace", "grave", "ice", "jovian", "jungle", "ocean", "rocky", "shattered", "tainted", "vital"
];

describe("EXPLORATION_ARRAYS", () => {
    it("covers every Starforged and exotic planet type, and the Dust Ring World", () => {
        expect(Object.keys(EXPLORATION_ARRAYS).sort()).toEqual(
            [...STARFORGED_TYPES, ...EXOTIC_PLANETS.map((planet) => planet.value), "better-moons-dust-ring"].sort()
        );
    });

    it("names d6 tables that exist in the oracle pack", () => {
        for (const [klass, arrays] of Object.entries(EXPLORATION_ARRAYS)) {
            for (const id of Object.values(arrays)) {
                expect(TABLES.get(id)?.formula, `${klass}: ${id}`).toBe("1d6");
            }
        }
    });
});

describe("explorationRows", () => {
    it("offers the arrays only while Starsmith is active", () => {
        stubGame();
        expect(explorationRows("desert")).toEqual([]);
        stubGame({ modules: [STARSMITH_ID], settings: { locationArrays: true } });
        const [row] = explorationRows("desert");
        expect(row.map((button) => button.title)).toEqual(["Feature (array)", "Peril (array)", "Opportunity (array)"]);
        expect(row[0].uuid).toBe(tableUuid(EXPLORATION_ARRAYS.desert.feature));
        expect(row.every((button) => button.requiresKlass && !button.fl)).toBe(true);
    });

    it("offers nothing while the arrays setting is off", () => {
        stubGame({ modules: [STARSMITH_ID], settings: { locationArrays: false } });
        expect(explorationRows("desert")).toEqual([]);
    });

    it("offers nothing for a type without arrays", () => {
        stubGame({ modules: [STARSMITH_ID], settings: { locationArrays: true } });
        expect(explorationRows("crystalline")).toEqual([]);
        expect(explorationRows(null)).toEqual([]);
    });
});

describe("addPlanetOracles", () => {
    beforeEach(() => stubGame({ settings: PLANETS_ON }));

    it("replaces the type-specific rows and keeps Peril and Opportunity", () => {
        const oracles = systemRows();
        const generic = oracles.slice(3);
        addPlanetOracles({ subtype: "planet", klass: "exotic-rogue", region: "outlands", oracles });

        const rogue = EXOTIC_PLANETS.find((planet) => planet.value === "exotic-rogue");
        expect(oracles).toEqual([...planetOracles(rogue, "outlands"), ...generic]);
    });

    it("rolls the region's settlements table, and First Look rolls what a Starforged planet's does", () => {
        const living = EXOTIC_PLANETS.find((planet) => planet.value === "exotic-living");
        const buttons = planetOracles(living, "expanse").flat();

        const settlements = buttons.find((button) => button.title === "Settlements");
        expect(settlements.uuid).toBe(tableUuid(living.settlements.expanse));
        expect(settlements.dsid).toBe(settlements.uuid);
        expect(buttons.filter((button) => button.fl).map((button) => button.title)).toEqual([
            "Atmosphere",
            "Observed from space",
            "Settlements"
        ]);
        expect(buttons.every((button) => button.requiresKlass)).toBe(true);
    });

    it("falls back to the Terminus settlements for an unknown region", () => {
        const metallic = EXOTIC_PLANETS.find((planet) => planet.value === "exotic-metallic");
        const settlements = planetOracles(metallic, "nowhere")[1][0];
        expect(settlements.uuid).toBe(tableUuid(metallic.settlements.terminus));
    });

    it("adds the arrays to a Starforged type ahead of Peril and Opportunity, with Starsmith active", () => {
        stubGame({ modules: [STARSMITH_ID], settings: { locationArrays: true } });
        const oracles = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "desert", region: "terminus", oracles });
        expect(oracles).toEqual([...systemRows().slice(0, 3), ...explorationRows("desert"), ...systemRows().slice(3)]);
    });

    it("adds the arrays after an exotic planet's own rows, with Starsmith active", () => {
        stubGame({ modules: [STARSMITH_ID], settings: { ...PLANETS_ON, locationArrays: true } });
        const oracles = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "exotic-crystal", region: "terminus", oracles });
        const crystal = EXOTIC_PLANETS.find((planet) => planet.value === "exotic-crystal");
        expect(oracles).toEqual([
            ...planetOracles(crystal, "terminus"),
            ...explorationRows("exotic-crystal"),
            ...systemRows().slice(3)
        ]);
    });

    it("shows a Better + Moons world's own oracles and keeps Peril and Opportunity", () => {
        const oracles = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "better-moons-dust-ring", region: "expanse", oracles });
        expect(oracles.slice(0, 2).map((row) => row.map((button) => button.title))).toEqual([
            ["Atmosphere", "Feature"],
            ["Dust ring peril", "Dust ring opportunity"]
        ]);
        expect(oracles.slice(2)).toEqual(systemRows().slice(3));
        const feature = oracles[0][1];
        expect(feature).toEqual({
            title: "Feature",
            dsid: tableUuid("H2vXAYLxRWS1Ipkz"),
            uuid: tableUuid("H2vXAYLxRWS1Ipkz"),
            qty: "1-2",
            fl: true,
            requiresKlass: true
        });
    });

    it("adds the Dust Ring World's arrays with Starsmith active, and none for the Exotic World", () => {
        stubGame({ modules: [STARSMITH_ID], settings: { ...PLANETS_ON, locationArrays: true } });
        const dustRing = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "better-moons-dust-ring", region: "terminus", oracles: dustRing });
        expect(dustRing[2]).toEqual(explorationRows("better-moons-dust-ring")[0]);

        const exotic = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "better-moons-exotic", region: "terminus", oracles: exotic });
        expect(exotic.map((row) => row[0].title)).toEqual(["Exotic descriptor", "peril/lifebearing", "peril/lifeless"]);
    });

    it("leaves a type alone while its author's setting is off", () => {
        stubGame({ settings: { locationBetterMoons: true } });
        const oracles = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "exotic-crystal", region: "terminus", oracles });
        expect(oracles).toEqual(systemRows());
    });

    it("adds the arrays to a Starforged type with both planet settings off", () => {
        stubGame({ modules: [STARSMITH_ID], settings: { locationArrays: true } });
        const oracles = systemRows();
        addPlanetOracles({ subtype: "planet", klass: "desert", region: "terminus", oracles });
        expect(oracles[3]).toEqual(explorationRows("desert")[0]);
    });

    it("leaves the system's own planet types and other subtypes alone", () => {
        for (const args of [
            { subtype: "planet", klass: "desert" },
            { subtype: "planet", klass: null },
            { subtype: "star", klass: "exotic-crystal" }
        ]) {
            const oracles = systemRows();
            addPlanetOracles({ ...args, region: "terminus", oracles });
            expect(oracles).toEqual(systemRows());
        }
    });
});

describe("hook registration", () => {
    /**
     * Load the script under a system, with the world's stored setting values as given; a setting with no stored
     * value reads its registered default, as Foundry's does.
     * @returns {Promise<{registered: string[], settings: object[]}>}
     */
    async function load(systemId, stored = {}, starsmith = false) {
        vi.resetModules();
        const registered = [];
        const settings = [];
        let init;
        vi.stubGlobal("Hooks", {
            once: (name, fn) => {
                registered.push(`once:${name}`);
                init = fn;
            },
            on: (name) => registered.push(`on:${name}`)
        });
        vi.stubGlobal("game", {
            system: { id: systemId },
            modules: new Map(starsmith ? [[STARSMITH_ID, { active: true }]] : []),
            settings: {
                register: (namespace, key, config) => settings.push({ namespace, key, ...config }),
                get: (namespace, key) => {
                    expect(namespace).toBe("starforged-custom-oracles");
                    const setting = settings.find((s) => s.key === key);
                    if (!setting) throw new Error(`${key} is not registered`);
                    return key in stored ? stored[key] : setting.default;
                }
            }
        });
        await import("../esmodules/location-planets.js");
        init();
        return { registered, settings };
    }

    const HOOKS = ["once:init", "on:ironswornLocationKlassOptions", "on:ironswornLocationOracles"];

    it("registers a localized setting per author, off by default, and the 4.0 one hidden", async () => {
        const { settings } = await load("foundry-ironsworn", {}, true);
        expect(settings.map((s) => [s.key, s.config, s.default])).toEqual([
            ["locationPlanets", false, false],
            ["locationExoticPlanets", true, false],
            ["locationBetterMoons", true, false],
            ["locationArrays", true, false]
        ]);
        for (const setting of settings) {
            expect(setting).toMatchObject({ scope: "world", type: Boolean, requiresReload: true });
            expect(typeof translate(setting.name), setting.name).toBe("string");
            expect(typeof translate(setting.hint), setting.hint).toBe("string");
        }
        expect(translate(settings[1].name)).toBe("Add mjatthijs's resources");
        expect(translate(settings[2].name)).toBe("Add ellie-valkyrie's resources");
        expect(translate(settings[3].name)).toBe("Add castelviator's resources");
    });

    it("registers no arrays setting without Starsmith", async () => {
        const { settings } = await load("foundry-ironsworn");
        expect(settings.map((s) => s.key)).not.toContain("locationArrays");
    });

    it("defaults both planet settings on in a world that turned on the 4.0 setting", async () => {
        const { settings, registered } = await load("foundry-ironsworn", { locationPlanets: true });
        expect(settings.filter((s) => s.config).map((s) => s.default)).toEqual([true, true]);
        expect(registered).toEqual(HOOKS);
    });

    it("adds nothing to the location sheet while every setting is off", async () => {
        expect((await load("foundry-ironsworn", {}, true)).registered).toEqual(["once:init"]);
    });

    it("registers the location hooks when any one setting is on", async () => {
        for (const key of ["locationExoticPlanets", "locationBetterMoons", "locationArrays"]) {
            expect((await load("foundry-ironsworn", { [key]: true }, true)).registered, key).toEqual(HOOKS);
        }
    });

    it("ignores a stored arrays setting without Starsmith", async () => {
        expect((await load("foundry-ironsworn", { locationArrays: true })).registered).toEqual(["once:init"]);
    });

    it("registers no setting and no hooks under another system", async () => {
        const loaded = await load("sfrpg", { locationExoticPlanets: true });
        expect(loaded).toEqual({ registered: ["once:init"], settings: [] });
    });
});
