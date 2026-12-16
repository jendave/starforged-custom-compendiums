// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";

import {
    drawOracleTable,
    oracleTable,
    oracleTables,
    plainText,
    rowMarkup,
    splitLinkedRow
} from "../esmodules/oracle-tables.js";
import { fakePack, fakeTable, stubGame } from "./helpers.js";

const LINK = "@UUID[Compendium.foundry-ironsworn.starforgedoracles.RollTable.abc]";

describe("plainText", () => {
    it("strips markup and trims", () => {
        expect(plainText("<p> Governing <em>power</em> </p>")).toBe("Governing power");
    });

    it("treats a missing value as empty", () => {
        expect(plainText(undefined)).toBe("");
    });
});

describe("rowMarkup", () => {
    it("joins paragraphs with a space and keeps enricher links", () => {
        expect(rowMarkup(`<p>${LINK}{Culture}</p><p>of   the ${LINK}{Identity}</p>`)).toBe(
            `${LINK}{Culture} of the ${LINK}{Identity}`
        );
    });

    it("reads a row without paragraphs as plain text", () => {
        expect(rowMarkup("Just  text")).toBe("Just text");
    });
});

describe("splitLinkedRow", () => {
    it("takes the link text of the first paragraph as the label and the rest as text", () => {
        expect(splitLinkedRow(`<p>${LINK}{Fringe Group}</p><p>Outsiders</p><p>and exiles</p>`)).toEqual({
            label: "Fringe Group",
            text: "Outsiders and exiles"
        });
    });

    it("treats a row without paragraphs as all label", () => {
        expect(splitLinkedRow("Dominion")).toEqual({ label: "Dominion", text: "" });
    });
});

describe("drawOracleTable", () => {
    it("returns a single row as drawn, name included", async () => {
        const table = fakeTable([{ name: "Forsaken", description: "<p>Banished or forgotten</p>" }]);
        expect(await drawOracleTable(table)).toEqual({ name: "Forsaken", description: "<p>Banished or forgotten</p>" });
    });

    it("replaces a Roll twice row with two further rows, joined as text", async () => {
        const table = fakeTable(["<p>Roll twice</p>", "<p>Smugglers</p>", "<p>Pirates</p>"]);
        expect(await drawOracleTable(table)).toEqual({ name: "", description: "Smugglers, Pirates" });
    });

    it("recognises a Roll twice row written as a self-link", async () => {
        const table = fakeTable([`<p>${LINK}{Roll twice}</p>`, "A", "B"]);
        expect((await drawOracleTable(table)).description).toBe("A, B");
    });

    it("draws again rather than repeat a row", async () => {
        const table = fakeTable(["<p>Roll twice</p>", "A", "A", "B"]);
        expect((await drawOracleTable(table)).description).toBe("A, B");
    });

    it("gives up on a row that keeps repeating", async () => {
        const table = fakeTable(["<p>Roll twice</p>", "A"]);
        expect((await drawOracleTable(table)).description).toBe("A");
        expect(table.draw.mock.calls.length).toBeLessThan(50);
    });

    it("returns empty strings when the table yields nothing", async () => {
        expect(await drawOracleTable(fakeTable([]))).toEqual({ name: "", description: "" });
    });

    it("never posts the draw to chat", async () => {
        const table = fakeTable(["A"]);
        await drawOracleTable(table);
        expect(table.draw).toHaveBeenCalledWith({ displayChat: false });
    });
});

describe("oracleTables / oracleTable", () => {
    it("finds every table carrying a Datasworn id", async () => {
        const a = fakeTable(["a"]);
        const b = fakeTable(["b"]);
        stubGame({
            packs: {
                "test.split": fakePack([
                    { id: "1", dsid: "oracle:x", table: a },
                    { id: "2", dsid: "oracle:x", table: b },
                    { id: "3", dsid: "oracle:y", table: fakeTable(["c"]) },
                    { id: "4", table: fakeTable(["untagged"]) }
                ])
            }
        });
        expect(await oracleTables("test.split", "oracle:x")).toEqual([a, b]);
    });

    it("picks one of the tables at random", async () => {
        const a = fakeTable(["a"]);
        const b = fakeTable(["b"]);
        stubGame({
            packs: {
                "test.random": fakePack([
                    { id: "1", dsid: "oracle:x", table: a },
                    { id: "2", dsid: "oracle:x", table: b }
                ])
            }
        });
        vi.spyOn(Math, "random").mockReturnValue(0.99);
        expect(await oracleTable("test.random", "oracle:x")).toBe(b);
    });

    it("reads a pack's index once", async () => {
        const pack = fakePack([{ id: "1", dsid: "oracle:x", table: fakeTable(["a"]) }]);
        stubGame({ packs: { "test.cached": pack } });
        await oracleTable("test.cached", "oracle:x");
        await oracleTable("test.cached", "oracle:x");
        expect(pack.getIndex).toHaveBeenCalledTimes(1);
    });

    it("finds nothing in a pack that is not there", async () => {
        stubGame();
        expect(await oracleTables("test.absent", "oracle:x")).toEqual([]);
        expect(await oracleTable("test.absent", "oracle:x")).toBeUndefined();
    });
});
