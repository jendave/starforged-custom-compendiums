/**
 * Adds the Exotic Planets by mjatthijs and the Dust Ring and Exotic Worlds of Better + Moons by ellie-valkyrie to the
 * Ironsworn & Starforged location sheet's planet types, and the Exploration Oracle Arrays by Castelviator to every
 * planet type that has them while the Starsmith module is active.
 *
 * Uses two hooks the system calls while it builds the sheet:
 *   - ironswornLocationKlassOptions: the planet type list
 *   - ironswornLocationOracles:      the oracle buttons for the selected type
 * A system version that does not call them simply never shows the types, with nothing logged.
 *
 * Nothing is added unless the world turns on the "Add planets to Location dialog" setting, which is off by default,
 * so a world can use this module's compendiums with the system's own planet list.
 *
 * The random planet type button is left alone. The exotic planets are meant to be rare and placed when the fiction
 * calls for one, so they are chosen from the list rather than rolled.
 */

import { LOCATION_ARRAYS_SETTING, LOCATION_PLANETS_SETTING, MODULE_ID, SYSTEM_ID } from "./constants.js";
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
 * listed under, and the oracle rows for a region.
 * @type {{value: string, label: string, group: string, image: string, names?: string,
 *     rows: (region: string) => object[][]}[]}
 */
export const PLANET_TYPES = [
    ...EXOTIC_PLANETS.map((planet) => ({
        ...planet,
        group: "SFCC.LOCATION.GROUP.ExoticPlanets",
        rows: (region) => planetOracles(planet, region)
    })),
    ...BETTER_MOONS_PLANETS.map((planet) => ({
        ...planet,
        group: "SFCC.LOCATION.GROUP.BetterMoons",
        rows: () =>
            planet.rows.map((row) => row.map(({ title, table, ...options }) => oracleSpec(title, table, options)))
    }))
];

/**
 * The Castelviator array row for a planet type: Feature, Peril and Opportunity arrays.
 *
 * Their rows link mostly to Starsmith's oracles, so the row is only offered while that module is active, and only
 * while the world's "Add Exploration Oracle Arrays" setting is on.
 * @param {string|null} klass   The planet type.
 * @returns {object[][]} One row, or none for a type without arrays, without Starsmith or with the setting off.
 */
export function explorationRows(klass) {
    const arrays = EXPLORATION_ARRAYS[klass];
    if (!arrays || !isStarsmithAvailable()) return [];
    if (!game.settings.get(MODULE_ID, LOCATION_ARRAYS_SETTING)) return [];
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
    const added = PLANET_TYPES.filter((planet) => !options.some((option) => option.value === planet.value)).map(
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

    const planet = PLANET_TYPES.find((candidate) => candidate.value === klass);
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
 * Register the "Add planets to Location dialog" setting, and with Starsmith active the "Add Exploration Oracle Arrays"
 * setting. Changing either reloads the world, since the sheet only asks for its planet types when it is built.
 */
export function registerLocationPlanetsSetting() {
    game.settings.register(MODULE_ID, LOCATION_PLANETS_SETTING, {
        name: "SFCC.SETTINGS.LocationPlanets.Name",
        hint: "SFCC.SETTINGS.LocationPlanets.Hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: false,
        requiresReload: true
    });

    // Offered only where the arrays' oracles are: without Starsmith the setting would change nothing.
    if (isStarsmithAvailable()) {
        game.settings.register(MODULE_ID, LOCATION_ARRAYS_SETTING, {
            name: "SFCC.SETTINGS.LocationArrays.Name",
            hint: "SFCC.SETTINGS.LocationArrays.Hint",
            scope: "world",
            config: true,
            type: Boolean,
            default: false,
            requiresReload: true
        });
    }
}

// The system is only known once Foundry starts, after module scripts load, so the check waits for "init".
if (globalThis.Hooks) {
    Hooks.once("init", () => {
        if (game.system?.id !== SYSTEM_ID) return;
        registerLocationPlanetsSetting();
        if (!game.settings.get(MODULE_ID, LOCATION_PLANETS_SETTING)) return;
        Hooks.on("ironswornLocationKlassOptions", addPlanetTypes);
        Hooks.on("ironswornLocationOracles", addPlanetOracles);
    });
}
