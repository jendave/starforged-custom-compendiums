/**
 * Stand-ins for the parts of Foundry the faction code touches: `game.packs`, `game.modules`, `game.i18n`,
 * compendium packs and roll tables.
 */

import { vi } from "vitest";

/**
 * A roll table whose draws return the given rows in order, repeating the last once they run out.
 * @param {Array<string|{name?: string, description: string}>} rows   Rows to draw, as descriptions or results.
 * @param {object} [extra]   Further properties, such as `results` for code that reads every row.
 */
export function fakeTable(rows, extra = {}) {
    const queue = rows.map((row) => (typeof row === "string" ? { name: "", description: row } : row));
    let next = 0;
    return {
        documentName: "RollTable",
        draw: vi.fn(async () => {
            const result = queue[Math.min(next++, queue.length - 1)];
            return { results: result ? [result] : [] };
        }),
        ...extra
    };
}

/**
 * A compendium pack holding the given tables, each tagged with a Datasworn id.
 * @param {Array<{id: string, dsid?: string, table: object}>} entries
 */
export function fakePack(entries) {
    return {
        getIndex: vi.fn(async () =>
            entries.map(({ id, dsid }) => ({ _id: id, flags: dsid ? { "foundry-ironsworn": { dsid } } : {} }))
        ),
        getDocument: vi.fn(async (id) => entries.find((entry) => entry.id === id)?.table ?? null)
    };
}

/**
 * Install a `game` global with the given packs and active modules.
 * @param {object} [options]
 * @param {Record<string, object>} [options.packs]   Packs by id.
 * @param {string[]} [options.modules]               Ids of the active modules.
 * @param {Record<string, unknown>} [options.settings]  Setting values by key.
 */
export function stubGame({ packs = {}, modules = [], settings = {} } = {}) {
    const game = {
        packs: new Map(Object.entries(packs)),
        modules: new Map(modules.map((id) => [id, { id, active: true }])),
        settings: { get: (_namespace, key) => settings[key] },
        i18n: { localize: (key) => key }
    };
    vi.stubGlobal("game", game);
    return game;
}
