/**
 * The Exploration Oracle Arrays by Castelviator for each planet type, as extra buttons on the location sheet.
 *
 * Each array is a d6 table whose rows point at other oracles, mostly Starsmith's, so a roll gives a link to follow
 * rather than a result. The buttons are therefore only shown while the Starsmith module is active. Keyed by the
 * planet class (`system.klass`): the Starforged types, this module's exotic planets and the Dust Ring World. The
 * ids are RollTable ids in this module's Starforged Custom Oracles compendium, under "Exploration Oracle Arrays by
 * castelviator/Planets"; the tests check that each one exists.
 */

/** @typedef {{feature: string, peril: string, opportunity: string}} ExplorationArrays */

/** @type {Record<string, ExplorationArrays>} */
export const EXPLORATION_ARRAYS = {
    "better-moons-dust-ring": {
        feature: "GKiGaPyDFsmM8QfT",
        peril: "Oz0Tn02XYB0nMtjt",
        opportunity: "UL7xUc44RZCcVwla"
    },
    "exotic-artificial": {
        feature: "WYQ8FbxRXh8jumAw",
        peril: "OQHKGgezOLIZ8xcF",
        opportunity: "Ws9WtdRb54ViFUgC"
    },
    "exotic-crystal": {
        feature: "2I8S7CyQojxMOtB1",
        peril: "UHzI6dhnlDflOERF",
        opportunity: "HtLRG2vVd9FldXQF"
    },
    "desert": {
        feature: "vZHZHEYNKhmCJTIa",
        peril: "JvhYu2ZM2kjqnL86",
        opportunity: "WuPCEvjWpcwBOPtz"
    },
    "exotic-extradimensional": {
        feature: "MUOpxXjrT6yl3IC3",
        peril: "YuX0stHSFape1XBZ",
        opportunity: "43TA3tdyx2mxp7Dc"
    },
    "furnace": {
        feature: "6NfeHgtFqttab5G3",
        peril: "18g3svcVWoUnvPRx",
        opportunity: "0MNu8Vx1ihRMqFQ7"
    },
    "grave": {
        feature: "KZiSXmL7Mtc8HfcB",
        peril: "OSTqP2kF4k9C5xc2",
        opportunity: "M735PowFZkFq9V8d"
    },
    "ice": {
        feature: "fnm7daxcLaAfLWXK",
        peril: "ju2quTekzU9wsvKP",
        opportunity: "14T07yHjCHQOAxL1"
    },
    "jovian": {
        feature: "yxzENBYDkcmWw9GW",
        peril: "CC5GO0TURJ6ZvfLL",
        opportunity: "Ws532czghCImzgnR"
    },
    "jungle": {
        feature: "FiaqSkfItlBnrr8M",
        peril: "ERemAQnI5PPm0wVh",
        opportunity: "vbFfgTZVoIMwctxp"
    },
    "exotic-living": {
        feature: "4IerMVbLjDXUe6bO",
        peril: "NF0XHG9FrSX78Wtj",
        opportunity: "32BXLsk9XGFerFd6"
    },
    "exotic-metallic": {
        feature: "TnfVKqNQ0jwJNMhl",
        peril: "S00xC6qWbzzMh7J1",
        opportunity: "YjygxaSAGqGLomdx"
    },
    "ocean": {
        feature: "5VxxtOXOvGBTK6sV",
        peril: "Ec7SAUYiuIOJBKye",
        opportunity: "sXboRgqzDv3eEebe"
    },
    "rocky": {
        feature: "pknmYVr8Xy8cbezb",
        peril: "C8ZXD3RHQchwnSaX",
        opportunity: "QPKuzBor6R7zhNGw"
    },
    "exotic-rogue": {
        feature: "arn7f9VLcAHmUJAD",
        peril: "bCmshWrAJT99NPtB",
        opportunity: "FEagSZdq2q9iUWtY"
    },
    "shattered": {
        feature: "fUyY8zw4skRgLSMA",
        peril: "zhmTMOzx4fgwWsgJ",
        opportunity: "DZIIwaZvy9nxcGAQ"
    },
    "tainted": {
        feature: "o177eu0l8dddaZOG",
        peril: "11LEAidSVCCxg2OE",
        opportunity: "TkjJTOAenpEpMxp5"
    },
    "vital": {
        feature: "KzO1cpirAUZqqj8J",
        peril: "bQPflTFp7HfP81IM",
        opportunity: "WEwPGEnCtJdtOwWh"
    }
};
