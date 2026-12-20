/**
 * Shared identifiers for the code side of this module.
 *
 * The module id and the directory name differ, so the id is kept here rather than derived from a path.
 */

export const MODULE_ID = "starforged-custom-oracles";

export const SYSTEM_ID = "foundry-ironsworn";

/** The supplement supplying the expanded faction oracles, which the Starsmith Faction button needs. */
export const STARSMITH_ID = "starsmith-expanded-oracles";

/**
 * Prefix of the system's own settings for the rulesets its Configuration dialog turns on and off, one per
 * ruleset id: `ruleset-starforged`, `ruleset-sundered_isles`.
 *
 * The Sundered Isles oracles ship with the system rather than with a module of their own, so its ruleset being
 * enabled is what says a world plays with them.
 */
export const RULESET_SETTING_PREFIX = "ruleset-";

/**
 * Foundry namespaces module-provided Document subtypes with the id of the module that declared them, so
 * the Actor type is not simply "faction". This must match the key under `documentTypes.Actor` in
 * module.json.
 */
export const FACTION_TYPE = `${MODULE_ID}.faction`;

/** The world settings that turn the Faction buttons on and off. */
export const FACTION_SETTING = "factionActor";

export const FACTION_STARSMITH_SETTING = "factionStarsmithActor";

export const FACTION_SUNDERED_ISLES_SETTING = "factionSunderedIslesActor";

/**
 * The 4.0 world setting that added both sets of planet types at once. It is kept, hidden, so the per-author settings
 * that replace it default to what a world had chosen.
 */
export const LOCATION_PLANETS_SETTING = "locationPlanets";

/** The world setting that adds the Exotic Planets by mjatthijs to the location sheet's planet types. */
export const LOCATION_EXOTIC_PLANETS_SETTING = "locationExoticPlanets";

/** The world setting that adds the Better + Moons worlds by ellie-valkyrie to the location sheet's planet types. */
export const LOCATION_BETTER_MOONS_SETTING = "locationBetterMoons";

/** The world setting that adds the Castelviator Exploration Oracle Arrays to planet locations, with Starsmith. */
export const LOCATION_ARRAYS_SETTING = "locationArrays";

/**
 * The authors whose assets and moves can be added to the character sheet's browsers, each with its world setting.
 * `name` is the author as written in the compendium folders ("Assets by Ludic Pen", "Moves by Ludic Pen").
 */
export const BROWSER_AUTHORS = [
    { name: "cdoghusk", setting: "browserCdoghusk" },
    { name: "GrimsonGrudgebringer", setting: "browserGrimsonGrudgebringer" },
    { name: "Iceyman", setting: "browserIceyman" },
    { name: "lemunde", setting: "browserLemunde" },
    { name: "Ludic Pen", setting: "browserLudicPen" },
    { name: "nqjasmine", setting: "browserNqjasmine" },
    { name: "shawn-tomkin", setting: "browserShawnTomkin" }
];
