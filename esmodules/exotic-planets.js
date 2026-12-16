/**
 * The Exotic Planets by mjatthijs, as planet types for the Ironsworn & Starforged location sheet.
 *
 * Each type has the same oracles a Starforged planet type has, so the sheet lays them out the same way. The ids are
 * RollTable ids in this module's Starforged Custom Oracles compendium, under "Exotic Planets by mjatthijs"; the
 * tests check that each one exists.
 *
 * Fields:
 *   value   The stored planet class (`system.klass`). Prefixed so it cannot collide with another module's type
 *           of the same name, such as Ancient Wonders' Living and Metallic Worlds.
 *   label   The lang/en.json key of the name in the planet type list.
 *   image   The Starforged planet token the type uses (`Starforged-Planet-Token-<image>-01.webp`).
 *   names   The table the sheet's random name button rolls.
 *   The rest are the tables behind each oracle button; `settlements` has one per region.
 */

/** @typedef {{terminus: string, outlands: string, expanse: string}} RegionTables */

/**
 * @typedef {object} ExoticPlanet
 * @property {string} value
 * @property {string} label
 * @property {string} image
 * @property {string} names
 * @property {string} atmosphere
 * @property {string} observedFromSpace
 * @property {RegionTables} settlements
 * @property {string} life
 * @property {string} feature
 */

/** @type {ExoticPlanet[]} */
export const EXOTIC_PLANETS = [
    {
        value: "exotic-crystal",
        label: "SFCC.LOCATION.TYPE.exotic-crystal",
        image: "Ice",
        names: "Zgvo15Q6bq4hIWNH",
        atmosphere: "iaaKRQdYILbDKlnO",
        observedFromSpace: "6yhsY0615HtAnbTT",
        settlements: { terminus: "QhEbOrmajgsoGGPd", outlands: "w5TuxtuoQUpjiOQd", expanse: "snbWV6Ejnq5Wv0L8" },
        life: "XdJ6meZwPI1oSl8f",
        feature: "hA1YCJMCsbDLXGtw"
    },
    {
        value: "exotic-rogue",
        label: "SFCC.LOCATION.TYPE.exotic-rogue",
        image: "Grave",
        names: "dROGDPuBcWKyIsca",
        atmosphere: "y05k084HkR5Gxa8T",
        observedFromSpace: "2GAnQD2WPXn1HJVx",
        settlements: { terminus: "AvfUdC5WcCMJHtln", outlands: "t2bxoJGJHXawsudc", expanse: "pn2JNNryzKLi60yD" },
        life: "XANdiJKv6DQkAdzn",
        feature: "peTA7v2lPFk9ymYz"
    },
    {
        value: "exotic-living",
        label: "SFCC.LOCATION.TYPE.exotic-living",
        image: "Jungle",
        names: "NhULdHWF4f3vw3VG",
        atmosphere: "dzQKpfm3YRxkGC5c",
        observedFromSpace: "us0gm8Xj2Q4aPAwD",
        settlements: { terminus: "cgJ1sIPOIjuEIvPh", outlands: "N9ViylfEjYk4DPEg", expanse: "UAD6HYEHUqJmjMQo" },
        life: "M2yNZOP8bwIf5IHp",
        feature: "Qliw1klOgHw8h5Bo"
    },
    {
        value: "exotic-metallic",
        label: "SFCC.LOCATION.TYPE.exotic-metallic",
        image: "Rocky",
        names: "wdZzLp9jBLhkviDu",
        atmosphere: "6uZjDTIYuVWXhezu",
        observedFromSpace: "xTq1jF3mcP0F6ixH",
        settlements: { terminus: "ecMrKry4EoHwAe6c", outlands: "iM8sVPJjjYYFfiUq", expanse: "AFR64NYro0VKimLq" },
        life: "6dfRBNbkiySJgf0Q",
        feature: "2adX6kgwzZd8IC1n"
    },
    {
        value: "exotic-artificial",
        label: "SFCC.LOCATION.TYPE.exotic-artificial",
        image: "Shattered",
        names: "ar27I0bX778Qi5Uy",
        atmosphere: "1sZqZHQIHkf5iUJu",
        observedFromSpace: "L0zvdOi8NwGlGV4i",
        settlements: { terminus: "gSYBcYUaLV45XgSE", outlands: "AFLcD4x9YeHOr80o", expanse: "msBBA87aYjNMzYVn" },
        life: "zzDWjdpWFQ90s9Tl",
        feature: "OYh7pT6IKREk3nHf"
    },
    {
        value: "exotic-extradimensional",
        label: "SFCC.LOCATION.TYPE.exotic-extradimensional",
        image: "Tainted",
        names: "uf7j8j2doMtCkVYi",
        atmosphere: "YTzJPlmXYxuYmhQh",
        observedFromSpace: "RX82DaEtmDixRNOt",
        settlements: { terminus: "73URVJ0eDSAuMyUy", outlands: "9aAKQqrffOLuF4Yz", expanse: "VzEQ0HDrFc1tJpML" },
        life: "O7PbVPmOds5UyxIv",
        feature: "cpq1odNJNIRZ08qP"
    }
];
