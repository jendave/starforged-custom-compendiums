/**
 * Adds the Exotic Planets by mjatthijs and the Dust Ring and Exotic Worlds of Better + Moons by ellie-valkyrie to the
 * Ironsworn & Starforged location sheet's planet types, and the Exploration Oracle Arrays by castelviator to every
 * planet type that has them while the Starsmith module is active.
 *
 * Uses two hooks the system calls while it builds the sheet:
 *   - ironswornLocationKlassOptions: the planet type list
 *   - ironswornLocationOracles:      the oracle buttons for the selected type
 * A system version that does not call them simply never shows the types, with nothing logged.
 *
 * Each author's oracles have their own world setting, so a world adds only the authors it wants. They are off by
 * default, except that a world which turned on the 4.0 "Add planets to Location dialog" setting keeps both sets of
 * planet types until it changes them.
 *
 * The random planet type button is left alone. The exotic planets are meant to be rare and placed when the fiction
 * calls for one, so they are chosen from the list rather than rolled.
 */

import {
    LOCATION_ARRAYS_SETTING,
    LOCATION_BETTER_MOONS_SETTING,
    LOCATION_EXOTIC_PLANETS_SETTING,
    LOCATION_PLANETS_SETTING,
    MODULE_ID,
    SYSTEM_ID
} from "./constants.js";
import { isStarsmithAvailable } from "./faction-settings.js";
import { BETTER_MOONS_PLANETS } from "./better-moons-planets.js";
import { EXOTIC_PLANETS } from "./exotic-planets.js";
import { EXPLORATION_ARRAYS } from "./exploration-arrays.js";

const ORACLE_PACK = `Compendium.${MODULE_ID}.starforgedcustomoracles.RollTable`;

/**
 * The UUID of a table in this module's oracle compendium.
 * @param {string} id   The table id.
 * @returns {string}
 */
export function tableUuid(id) {
    return `${ORACLE_PACK}.${id}`;
}

/**
 * The Starforged planet token for an image name.
 * @param {string} image   The image name, such as "Ice".
 * @returns {string}
 */
export function planetImage(image) {
    return `systems/${SYSTEM_ID}/assets/planets/Starforged-Planet-Token-${image}-01.webp`;
}

/**
 * One oracle button, in the shape the sheet expects. The sheet keys buttons by `dsid`; `uuid` is what it rolls.
 * @param {string} title             The button's label.
 * @param {string} id                The table id.
 * @param {object} [options]
 * @param {boolean} [options.fl]     Whether First Look rolls it.
 * @param {string} [options.qty]     How many results to take, shown after the title.
 * @returns {object}
 */
export function oracleSpec(title, id, { fl = false, qty } = {}) {
    const uuid = tableUuid(id);
    return { title, dsid: uuid, uuid, ...(qty ? { qty } : {}), fl, requiresKlass: true };
}

/**
 * The oracle rows for an exotic planet, laid out as the sheet lays out a Starforged planet's.
 * @param {import("./exotic-planets.js").ExoticPlanet} planet
 * @param {string} region   The sheet's region: terminus, outlands or expanse.
 * @returns {object[][]}
 */
export function planetOracles(planet, region) {
    const settlements = planet.settlements[region] ?? planet.settlements.terminus;
    return [
        [
            oracleSpec("Atmosphere", planet.atmosphere, { fl: true }),
            oracleSpec("Observed from space", planet.observedFromSpace, { fl: true, qty: "1-2" })
        ],
        [oracleSpec("Settlements", settlements, { fl: true }), oracleSpec("Life", planet.life)],
        [oracleSpec("Planetside feature", planet.feature, { qty: "1-2" })]
    ];
}

/**
 * Every planet type this module adds, in one shape: the type list entry, the lang/en.json key of the heading it is
 * listed under, the setting that adds it, and the oracle rows for a region.
 * @type {{value: string, label: string, group: string, setting: string, image: string, names?: string,
 *     rows: (region: string) => object[][]}[]}
 */
export const PLANET_TYPES = [
    ...EXOTIC_PLANETS.map((planet) => ({
        ...planet,
        group: "SFCC.LOCATION.GROUP.ExoticPlanets",
        setting: LOCATION_EXOTIC_PLANETS_SETTING,
        rows: (region) => planetOracles(planet, region)
    })),
    ...BETTER_MOONS_PLANETS.map((planet) => ({
        ...planet,
        group: "SFCC.LOCATION.GROUP.BetterMoons",
        setting: LOCATION_BETTER_MOONS_SETTING,
        rows: () =>
            planet.rows.map((row) => row.map(({ title, table, ...options }) => oracleSpec(title, table, options)))
    }))
];

/**
 * The planet types whose author's setting is on.
 * @returns {typeof PLANET_TYPES}
 */
export function enabledPlanetTypes() {
    return PLANET_TYPES.filter((planet) => game.settings.get(MODULE_ID, planet.setting));
}

/**
 * Whether the Exploration Oracle Arrays are added: the setting is only registered while Starsmith is active.
 * @returns {boolean}
 */
export function arraysEnabled() {
    return isStarsmithAvailable() && Boolean(game.settings.get(MODULE_ID, LOCATION_ARRAYS_SETTING));
}

/**
 * The castelviator array row for a planet type: Feature, Peril and Opportunity arrays.
 *
 * Their rows link mostly to Starsmith's oracles, so the row is only offered while that module is active, and only
 * while the world's setting for them is on.
 * @param {string|null} klass   The planet type.
 * @returns {object[][]} One row, or none for a type without arrays, without Starsmith or with the setting off.
 */
export function explorationRows(klass) {
    const arrays = EXPLORATION_ARRAYS[klass];
    if (!arrays || !arraysEnabled()) return [];
    return [
        [
            oracleSpec("Feature (array)", arrays.feature),
            oracleSpec("Peril (array)", arrays.peril),
            oracleSpec("Opportunity (array)", arrays.opportunity)
        ]
    ];
}

/**
 * Add this module's planet types to the end of the planet type list, sorted by name, each under the heading of the
 * set it comes from: "Exotic Planets" or "Better + Moons". The system lists grouped types after its own, so the
 * existing entries keep their order. A type without a name table gets no random name button.
 * @param {object} data
 * @param {string} data.subtype     The location subtype.
 * @param {object[]} data.options   The type options; changed in place.
 */
export function addPlanetTypes({ subtype, options }) {
    if (subtype !== "planet") return;
    const added = enabledPlanetTypes().filter((planet) => !options.some((option) => option.value === planet.value)).map(
        (planet) => ({
            value: planet.value,
            label: game.i18n.localize(planet.label),
            group: game.i18n.localize(planet.group),
            img: planetImage(planet.image),
            ...(planet.names ? { nameTable: tableUuid(planet.names) } : {})
        })
    );
    options.push(...added.sort((a, b) => a.label.localeCompare(b.label)));
}

/**
 * Show one of this module's planet types' own oracles in place of the type-specific rows, and add the Castelviator
 * arrays for the type ahead of the system's Peril and Opportunity rows, which do not depend on the planet type and
 * are kept.
 * @param {object} data
 * @param {string} data.subtype       The location subtype.
 * @param {string|null} data.klass    The planet type.
 * @param {string} data.region        The sheet's region.
 * @param {object[][]} data.oracles   Rows of oracle buttons; changed in place.
 */
export function addPlanetOracles({ subtype, klass, region, oracles }) {
    if (subtype !== "planet") return;
    const typeSpecific = (row) => row.some((oracle) => oracle.requiresKlass);
    const arrays = explorationRows(klass);

    const planet = enabledPlanetTypes().find((candidate) => candidate.value === klass);
    if (planet) {
        const generic = oracles.filter((row) => !typeSpecific(row));
        oracles.splice(0, oracles.length, ...planet.rows(region), ...arrays, ...generic);
        return;
    }

    if (!arrays.length) return;
    const firstGeneric = oracles.findIndex((row) => !typeSpecific(row));
    oracles.splice(firstGeneric < 0 ? oracles.length : firstGeneric, 0, ...arrays);
}

/**
 * Register the setting for each author's planet oracles: the Exotic Planets, the Better + Moons worlds and, with
 * Starsmith active, the Exploration Oracle Arrays. Changing one reloads the world, since the sheet only asks for its
 * planet types when it is built.
 *
 * The hidden 4.0 setting that added both sets of planet types is registered first, so the two that replace it can
 * default to its value: a world that had the planets on keeps them, and one that never chose stays off.
 */
export function registerLocationPlanetsSetting() {
    const register = (key, label, defaultValue = false, config = true) =>
        game.settings.register(MODULE_ID, key, {
            name: `SFCC.SETTINGS.${label}.Name`,
            hint: `SFCC.SETTINGS.${label}.Hint`,
            scope: "world",
            config,
            type: Boolean,
            default: defaultValue,
            requiresReload: true
        });

    register(LOCATION_PLANETS_SETTING, "LocationPlanets", false, false);
    const legacy = Boolean(game.settings.get(MODULE_ID, LOCATION_PLANETS_SETTING));
    register(LOCATION_EXOTIC_PLANETS_SETTING, "LocationExoticPlanets", legacy);
    register(LOCATION_BETTER_MOONS_SETTING, "LocationBetterMoons", legacy);

    // Offered only where the arrays' oracles are: without Starsmith the setting would change nothing.
    if (isStarsmithAvailable()) register(LOCATION_ARRAYS_SETTING, "LocationArrays");
}

/**
 * Whether any of the location settings is on, so the hooks have something to add.
 * @returns {boolean}
 */
export function anyLocationOracles() {
    return enabledPlanetTypes().length > 0 || arraysEnabled();
}

// The system is only known once Foundry starts, after module scripts load, so the check waits for "init".
if (globalThis.Hooks) {
    Hooks.once("init", () => {
        if (game.system?.id !== SYSTEM_ID) return;
        registerLocationPlanetsSetting();
        if (!anyLocationOracles()) return;
        Hooks.on("ironswornLocationKlassOptions", addPlanetTypes);
        Hooks.on("ironswornLocationOracles", addPlanetOracles);
    });
}
