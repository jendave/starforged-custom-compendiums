/**
 * The new world types from Better + Moons by ellie-valkyrie, as planet types for the location sheet.
 *
 * Its Expanded World Table adds four types to the Starforged ones. Two are here: the Dust Ring World and the Exotic
 * World. The other two, the Artificial and Crystalline Worlds, are left out because the Exotic Planets by mjatthijs
 * already add an Artificial and a Crystal Planet.
 *
 * These types have fewer oracles than a Starforged planet (no settlements or names), so each lists its buttons
 * directly. The ids are RollTable ids in this module's Starforged Custom Oracles compendium, under
 * "Oracles by ellie-valkyrie/Better + Moons"; the tests check that each one exists.
 *
 * Fields:
 *   value   The stored planet class (`system.klass`), prefixed so it cannot collide with another module's type.
 *   label   The lang/en.json key of the name in the planet type list.
 *   image   The Starforged planet token the type uses (`Starforged-Planet-Token-<image>-01.webp`).
 *   rows    Rows of oracle buttons: `{ title, table, fl?, qty? }`, where `fl` buttons are rolled by First Look.
 */

/** @typedef {{title: string, table: string, fl?: boolean, qty?: string}} OracleButton */

/**
 * @typedef {object} BetterMoonsPlanet
 * @property {string} value
 * @property {string} label
 * @property {string} image
 * @property {OracleButton[][]} rows
 */

/** @type {BetterMoonsPlanet[]} */
export const BETTER_MOONS_PLANETS = [
    {
        value: "better-moons-dust-ring",
        label: "SFCC.LOCATION.TYPE.better-moons-dust-ring",
        image: "Shattered",
        rows: [
            [
                { title: "Atmosphere", table: "i9Aeb38RIMsMVqWM", fl: true },
                { title: "Feature", table: "H2vXAYLxRWS1Ipkz", fl: true, qty: "1-2" }
            ],
            [
                { title: "Dust ring peril", table: "LkVyAWVWxHaVfOpX" },
                { title: "Dust ring opportunity", table: "3u05KTcbYUPA8HPc" }
            ]
        ]
    },
    {
        value: "better-moons-exotic",
        label: "SFCC.LOCATION.TYPE.better-moons-exotic",
        image: "Vital",
        rows: [
            [
                { title: "Exotic descriptor", table: "g7xmcQZ1ch2Ei77o", fl: true },
                { title: "Exotic feature", table: "tL7jrXCa0Lz2kJW7", fl: true }
            ]
        ]
    }
];
