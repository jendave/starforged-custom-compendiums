# Changelog

[Starforged Custom Compendiums](https://foundryvtt.com/packages/starforged-custom-oracles)

## [4.1.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-12-19)

* Add an `Add <author>'s resources` game setting for each author with assets or moves (cdoghusk, GrimsonGrudgebringer, Iceyman, lemunde, Ludic Pen, nqjasmine, shawn-tomkin), each off by default: the author's assets and moves are listed in the character sheet's asset browser and move list, one category per compendium folder, without copying them into the Custom Assets and Custom Moves folders (which still work). Requires a version of the Ironsworn & Starforged system with compendium browser extensions.
* Replace the `Add planets to Location dialog` game setting with one setting per author, so a world adds only the planet oracles it wants: `Add mjatthijs's resources` (the Exotic Planets), `Add ellie-valkyrie's resources` (the Better + Moons worlds) and `Add castelviator's resources` (the Exploration Oracle Arrays). A world that had the old setting on starts with the Exotic Planets and Better + Moons settings on. The Exploration Oracle Arrays setting no longer needs the planets on to add the arrays to the Starforged planet types.
* Removed the exporting user's id from the ownership and last-modified fields of every compendium entry. `npm run validate` now rejects them.
* Gave the Failure Moves and GrimsonGrudgebringer move folders colors, so every move list category has a colored border.

## [4.0.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-12-16)

* The module now requires the Ironsworn & Starforged system, so the Faction Actor type no longer appears in worlds using other systems.
* Updated the macros so they no longer log deprecation warnings in Foundry v13 and v14.
  * The Action Roll, Progress Roll, Better + Moons, Settlement Details and Settlement Weather dialogs use the v13 dialog framework. Closing a dialog without choosing now rolls nothing.
  * Fixed the Action Roll chat heading.
* A Starsmith faction whose module has been turned off rolls from the Starforged oracles instead of logging warnings.
* Removed a console message logged on every world load.
* Fixed incorrect ranges in nine oracle tables, and the dice formula of The Panic Table - Panic Effect.
* Fixed the Opportunity in the District oracle, which had no dice formula.
* Fixed links to the Frozen Cavern, Icereach, Shadowfen, Tanglewood and Wild delve domains and themes.
* Fixed 92 broken asset links in the Ironsworn 1.5-ish E Assets journal, and removed 16 links to assets it does not include.
* Added the Ironforged V1 Leader path asset.
* Added the Exotic Planets by mjatthijs, and the Dust Ring and Exotic Worlds from Better + Moons by ellie-valkyrie, to the planet types on the Location sheet, with their own oracles, and the Exploration Oracle Arrays by Castelviator to every planet type while the Starsmith module is active. Turn it on with the new "Add planets to Location dialog" game setting, which is off by default. The arrays have their own "Add Exploration Oracle Arrays to Location dialog" setting, off by default. Requires a version of the Ironsworn & Starforged system with location sheet extensions; older versions are unaffected.
  * The new types are listed under `Exotic Planets` and `Better + Moons` headings after the Starforged types, and their names are in `lang/en.json`.
* Added the Overcome Destruction move by Iceyman.
* Removed the journal pages linking to the Impacts and Combat Position macros, which moved to the Ironsworn Impacts module.
* Removed stray double spaces from oracle results.
* Added validation of the compendium sources and macros to the build, unit tests and CI.

## [3.2.4](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-10-12)

* Added [Changeling path asset](https://discord.com/channels/437120373436186625/470610624842301441/1559213641398616094) by Shawn Tomkin and Aven.

## [3.2.3](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-09-19)

* Added [WOMP RATS Roll Tables](https://static1.squarespace.com/static/5990b78fa5790ab65274abc3/t/59d226732aeba5a6d2000844/1506944628037/WOMP+RATS.pdf) by [Chris Ing/SilZeroChris](https://silzero.com/podcasts).

## [3.2.2](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-09-16)

* Added [Star Wars Assets, Species and Truths](https://cdoghusk.itch.io/star-wars-oracles-for-solo-co-op-roleplay) by [cdoghusk](https://cdoghusk.itch.io/).
  * Species have been added as new Paths.
  * Added Force Die Oracle.
  * Updated Droid Type oracle to include Class.
  * Added Truths in the Journal Entries compendium.
  * Added new Starship, Deed, Companion and Path assets.
* Added [Moonbound path asset](https://discord.com/channels/437120373436186625/470610624842301441/1547240395686285332) by Shawn Tomkin and Colin.

## [3.2.1](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-08-29)

* Added [Earn Experience and Heal variant Moves](https://discord.com/channels/437120373436186625/468867952033136652/1539124454012227737) by GrimsonGrudgebringer.

## [3.2.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-08-22)

* Added a `Faction` Actor type to the `Create Actor` dialog
  * Faction Actor Token can be placed onto a Scene.
  * Added `Faction Name` template oracles from Sundered Isles.
  * Added a `Faction (Starsmith)` to the `Create Actor` dialog to create factions from the Starsmith Oracles. Shown when the Starsmith module is active.
  * Added a `Faction (Sundered Isles)` to the `Create Actor` dialog to create factions from the Sundered Isles oracles. Shown when the Sundered Isles ruleset is enabled.
  * Game settings to enable each Faction Actor button.
  * Compatible with the [Token Note Hover](https://foundryvtt.com/packages/token-note-hover) module.

## [3.1.2](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-08-07)

* Added [Wildcard path asset](https://discord.com/channels/437120373436186625/470610624842301441/1519157022149574806) by Shawn Tomkin and bandti.

## [3.1.1](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-08-07)

* Add "Roll twice" and "Roll three times" functionality to tables.

## [3.1.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-07-10)

* Create build process.
* Create compendiums from JSON.

## [3.0.18](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-06-26)

* Added [Anomalist path asset](https://discord.com/channels/437120373436186625/470610624842301441/1519157022149574806) by Shawn Tomkin and Zatch.

## [3.0.17](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-05-21)

* Added [Mutated path asset](https://discord.com/channels/437120373436186625/470610624842301441/1503818321630597170) by Shawn Tomkin and sumnox.
* Fixed typo in the Pactbound path asset.
* Removed `Impacts & Combat Positions` macros and configurations. Use the [Ironsworn Impacts](https://foundryvtt.com/packages/ironsworn-impacts) module instead.

## [3.0.16](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-04-21)

* Updated macro `Build Starting Sector` so it works on both v13 and v14.

## [3.0.15](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-03-27)

* Bug fixes for `Factions`.

## [3.0.14](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-03-26)

* Added macro to generate factions for Sundered Isles.
  * `Faction Names` are incomplete. The `Faction Themes` tables will be included in a later release.
* Added Journal Entry for `Faction Details`.
* Added Oracle template for `Faction Influence Grid`
* Look at the Journal Entry `Gameplay Aids - Factions` for a list of `Faction` resources.

## [3.0.13](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-03-26)

* Added macros to generate factions for Starforged and Starsmith.

## [3.0.12](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-03-16)

* Added [Pactbound path asset](https://discord.com/channels/437120373436186625/470610624842301441/1483105218181988382) by Shawn Tomkin and WolfJuggler.

## [3.0.11](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-02-26)

* Verified for Foundry v14.

## [3.0.10](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-02-07)

* Added [Bearer path asset](https://discord.com/channels/437120373436186625/470610624842301441/1469485084133556357) by Shawn Tomkin and dicegoblin.

## [3.0.9](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2026-01-16)

* Added [Forger path asset](https://discord.com/channels/437120373436186625/470610624842301441/1461732117485457518) by Shawn Tomkin and everhaunted.

## [3.0.8](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-12-08)

* Added `Condition Lab & Triggler` config files to the release .zip file. Updated the installation documentation.

## [3.0.7](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-12-07)

* Added custom Conditions to Actor icons using [Condition Lab & Triggler](https://foundryvtt.com/packages/condition-lab-triggler).
  * [Installation instructions](https://github.com/jendave/starforged-custom-compendiums/tree/main#impacts--combat-positions-setup).
  * Many thanks to graygeist (Discord) for the implementation idea.

## [3.0.6](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-11-18)

* Update minimum FoundryVTT version to v13.

## [3.0.5](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-11-17)

* Added Starsmith Oracles option to `Build Starting Sector` macro.
  * Location and Stellar Object Starsmith oracles were not incorporated since they would require changes to the Actor sheets.
* Many bug fixes.

## [3.0.4](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-11-14)

* Fix bug with marker placement.
* Update minimum FoundryVTT version to v12.

## [3.0.3](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-11-14)

* Added a macro `Build Starting Sector`. For full functionality, include the following modules:
  * [Token Attacher](https://foundryvtt.com/packages/token-attacher) - for attaching planets to settlements.
  * [JB2A - Jules&Ben's Animated Assets](https://foundryvtt.com/packages/JB2A_DnD5e) - for creating passages between settlements.
  * [Sequencer](https://foundryvtt.com/packages/sequencer) - for creating passages between settlements.
* Added sample macro to create passages between settlements from the [fantasycomputer.works](https://fantasycomputer.works/FoundryVTT-Sequencer/#/tutorials/basic-linked) tutorial.

## [3.0.2](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-10-19)

* Added [Legacy Iron (Starforged Asset Pack)](https://www.drivethrurpg.com/en/product/534886/legacy-iron-starforged-asset-pack) by [Ludic Pen](https://www.drivethrurpg.com/en/publisher/14520/ludic-pen).

## [3.0.1](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-10-11)

* Fixed links to [Ironsworn 1.5-ish E](https://discord.com/channels/437120373436186625/970326580909973525/1359736960393941085).
* Update Intro documention.

## [3.0.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-10-11)

* Added documentation to the journal compendium so that finding resources is now much easier.
  * Journal entries are organized by utility, genre and author.
* Added [Ironsworn 1.5-ish E](https://discord.com/channels/437120373436186625/970326580909973525/1359736960393941085) by Iceyman.
* Added icons from [Game-icons.net](https://foundryvtt.com/packages/game-icons-net) to assets by nqjasmine, lemunde and Iceyman.
* Added [Moments Forged - Starforged Adventure Starters](https://margot-hutton.itch.io/moments-forged-starforged-adventure-starters) by [Margot Hutton](https://margot-hutton.itch.io/)
* Updated the filename of the Macro compendium. This may require a re-install of the module since the old compendium may leave an artifact.
* Reorganized and added some missing Oracles, Macros and Assets.

## [2.0.14](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-08-29)

* Added [Voidforged](https://kerys.itch.io/voidforged) by [Kerys](https://kerys.itch.io).
* Created a new compendium to hold Journal Entries. This will be useful for holding custom Truths and for documentation of the resources.

## [2.0.13](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-08-12)

* Added [Spacefaring Interludes](https://tomkinpress.com/blogs/news/spacefaring-interludes) by [Shawn Tomkin](https://tomkinpress.com/).

## [2.0.12](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-05-07)

* Minor fixes.

## [2.0.11](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-05-07)

* Added [Moves from *Learning From Your Failures in Starforged*](https://tomkinpress.com/blogs/news/learn-from-your-failures-in-starforged) by [Shawn Tomkin](https://tomkinpress.com/).

## [2.0.10](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-04-30)

* Added [Spacefaring Waypoints](https://cdn.discordapp.com/attachments/468867952033136652/1366915141106663545/si_waypoints_for_starforged_v1_0.pdf?ex=6813572d&is=681205ad&hm=5e4bfe0e0145a3172264d7f5c56eab06dbe00452cbf9b910216c1732e37badcb&) by [yourGMJack](https://yourgmjack.itch.io/).

## [2.0.9](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-03-23)

* The Oracles/Rolltables are now system-agnostic.

## [2.0.8](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-02-25)

* Verified for Foundry v13.

## [2.0.7](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2025-01-18)

* Added [Sundered Isles Underwater Oracles](https://mjatthijs.itch.io/sundered-isles-underwater-oracles) oracles by [mjatthijs](https://mjatthijs.itch.io).

## [2.0.6](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-12-11)

* Updated [I Owe My Soul to the Company Planet](https://jendave.itch.io/i-owe-my-soul-to-the-company-planet) oracles.

## [2.0.5](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-12-10)

* Fixed Research oracle array from the [The City on the Breeze](https://jendave.itch.io/the-city-on-the-breeze) oracles.

## [2.0.4](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-11-10)

* Added helper macros for Ask the Oracle by benstraub.

## [2.0.3](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-10-09)

* Fixed macros that use [Creature Rank Generator](https://jendave.itch.io/creature-rank-generator).

## [2.0.2](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-10-09)

* Updated [Critical Success](https://jendave.itch.io/critical-successes) oracles by [jendave](https://jendave.itch.io/).

## [2.0.1](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-10-02)

* Added the following resources by [nqjasmine](https://nqjasmine.itch.io).
  * [Ironforged V1](https://nqjasmine.itch.io/ironforged-v1)
  * [Crimes Oracle](https://nqjasmine.itch.io/crimes-oracle)
* Created new Starforged Custom Moves compendium.

## [2.0.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-09-29)

* Renamed and moved Gitlab project to a new URL. [Starforged Custom Compendiums](https://github.com/jendave/starforged-custom-compendiums).
* May require uninstalling/reinstalling the module.
* Reorganized the compendium folder structure.
  * New worlds will create the correct folder structure.
  * Current worlds might not.

## [1.0.18](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-07-19)

* Macros now use the current `Roll Mode` instead of always being `Public Rolls`.

## [1.0.17](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-06-01)

* Verified for FoundryVTT v12.

## [1.0.16](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-04-27)

* Added [Creature Rank Generator](https://jendave.itch.io/creature-rank-generator) oracle by [jendave](https://jendave.itch.io/).
* Added macros to generate creatures and NPCs.

## [1.0.15](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-04-21)

* Added [Time Traveller](https://lemunde.itch.io/ironsworn-starforged-time-traveler) by [lemunde](https://lemunde.itch.io).

## [1.0.14](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-03-15)

* Added [Ship Classes in Starforged](https://www.ironswornrpg.com/post/ship-classes-in-starforged) by [Shawn Tomkin](https://www.ironswornrpg.com/).

## [1.0.13](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-02-12)

* Added [Star Wars Oracles](https://cdoghusk.itch.io/star-wars-oracles-for-solo-co-op-roleplay) by [cdoghusk](https://cdoghusk.itch.io/).
* Added [The City on the Breeze](https://jendave.itch.io/the-city-on-the-breeze) oracle arrays by [jendave](https://jendave.itch.io/).
* Updated [Critical Success](https://jendave.itch.io/critical-successes) oracles by [jendave](https://jendave.itch.io/).
* Added recommended modules for installation.

## [1.0.12](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2024-01-04)

* Added [I'll Be Home for Life Day!](https://jendave.itch.io/ill-be-home-for-life-day) oracle by [jendave](https://jendave.itch.io/).

## [1.0.11](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-12-29)

* Added [Exotic Planets](https://mjatthijs.itch.io/exoticplanetoracles) oracles by [mjatthijs](https://mjatthijs.itch.io).
* Added [Exploration Oracle Arrays](https://castelviator.itch.io/exploration-oracle-arrays) by [Castelviator](https://castelviator.itch.io).
  * The oracle arrays depend on the oracles in the following FoundryVTT modules in addition to the [Starforged Oracles](https://foundryvtt.com/packages/foundry-ironsworn).
    * [Ironsworn and Ironsworn: Delve](https://foundryvtt.com/packages/foundry-ironsworn)
    * [Ironsmith Expanded Oracles for Ironsworn](https://foundryvtt.com/packages/ironsmith-expanded-oracles)
    * [Starsmith Expanded Oracles for Ironsworn: Starforged](https://foundryvtt.com/packages/starsmith-expanded-oracles)
  * The oracle arrays depend on the following oracles in the [Starforged Custom Oracles](https://foundryvtt.com/packages/starforged-custom-compendiums) module.
    * [Better + Moons](https://ellie-valkyrie.itch.io/sfbm) by [Ellie_Valkyrie](https://ellie-valkyrie.itch.io)
    * [Exotic Planet Oracles](https://mjatthijs.itch.io/exoticplanetoracles) by [Mjatthijs](https://mjatthijs.itch.io)
    * [Settlement Detailing for Starforged](https://wilsonam.itch.io/settlement-detailing-for-starforged) by [Alan Wilson](https://wilsonam.itch.io).

## [1.0.10](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-12-06)

* Added [I Owe My Soul to the Corporate Planet](https://jendave.itch.io/i-owe-my-soul-to-the-corporate-planet) oracles by [jendave](https://jendave.itch.io/). Submission to the [Coalitions of Ironsworn and Starforged Jam](https://itch.io/jam/coalitions-of-ironsworn-and-starforged)

## [1.0.9](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-11-24)

* Added [Creature Tags Hot Sauce](https://abalone-cushion-e6c.notion.site/Creature-Tags-Hot-Sauce-eae6966d71524611a17e68a4d425ba9b) and [Sojourn Hot Sauce](https://abalone-cushion-e6c.notion.site/Soujourn-Hot-Sauce-Oracle-03997a33bea84fa68fa0c61a919fb875) oracles by lm77.

## [1.0.8](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-11-21)

* Added [MegaCorp Hot Sauce](https://abalone-cushion-e6c.notion.site/MegaCorp-Hot-Sauce-214602dd86d04a5887f6c28ba879660c) oracles by lm77.
* Added [Critical Success](https://jendave.itch.io/critical-successes) oracles by [jendave](https://jendave.itch.io/).

## [1.0.7](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-11-06)

* Added [The Starforged Sojourner](https://rossum.itch.io/the-starforged-sojourner) oracle from [rossum](https://rossum.itch.io).

## [1.0.6](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-11-05)

* Fixed bug in Sworn Quest Mad-lib oracle

## [1.0.5](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-11-01)

* Added [Iron City](https://vishae.itch.io/ironcity-district-generator) oracles by [vishae](https://vishae.itch.io).
* Cleaned up macro output.
* Cleaned up Oracle descriptions.

## [1.0.4](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-10-30)

* Added [Settlement Weather](https://wilsonam.itch.io/settlement-weather-oracles-for-starforged) oracles and macros from [wilsonam](https://wilsonam.itch.io).

## [1.0.3](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-10-27)

* Added [Forging Festivities](https://birb-nerb.itch.io/forging-festivities-oracle-starforged) oracle from [Julius Hennig](https://birb-nerb.itch.io/).
* Added [Better + Moons](https://ellie-valkyrie.itch.io/sfbm) oracles and macro from [ellie-valkyrie](https://ellie-valkyrie.itch.io).

## [1.0.2](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-10-17)

* Added [She Cannae Take It!](https://wilsonam.itch.io/she-cannae-take-it) and [Settlement Detailing](https://wilsonam.itch.io/settlement-detailing-for-starforged) oracles and macros from [wilsonam](https://wilsonam.itch.io).
* Added "Sworn Quest" Oracle mad-lib from Starforged rulebook p.386.
* Added [Positive Plot Twists Oracle](https://discord.com/channels/437120373436186625/473169644698468352/1128160532113932349) by dukethesquirrelking.
* Added [Gender Expression Oracles](https://gender-oracle.neocities.org) by kindfulkirby.
* Added [Starforged Gear Oracles](https://illinalta.itch.io/starforged-gear-oracle) by [illinalta](https://illinalta.itch.io).

## [1.0.1](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-10-04)

* Added macros for NPC and Plot oracles by [wilsonam](https://wilsonam.itch.io).

## [1.0.0](https://github.com/jendave/starforged-custom-compendiums/blob/main/CHANGELOG.md) (2023-10-01)

* Initial release.
