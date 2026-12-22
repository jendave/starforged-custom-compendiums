import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import {
	isNewer,
	newerStamps,
	normalizeDocument,
	normalizePacks,
	V13_VERSION
} from "../script/normalize-packs.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");

/** A table edited in v14 by a user, with a result edited too. */
const editedInV14 = () => ({
	_id: "t1",
	ownership: { default: 0, user1234567890ab: 3 },
	_stats: { coreVersion: "14.371", lastModifiedBy: "user1234567890ab" },
	results: [{ _id: "r1", _stats: { coreVersion: "14.371", lastModifiedBy: null } }],
	pages: [{ _id: "p1", ownership: { default: -1 }, _stats: { coreVersion: "13.351", lastModifiedBy: null } }]
});

describe("isNewer", () => {
	it("compares versions part by part", () => {
		expect(isNewer("14.371", V13_VERSION)).toBe(true);
		expect(isNewer("13.352", "13.351")).toBe(true);
		expect(isNewer("13.351", "13.351")).toBe(false);
		expect(isNewer("12.343", "13.351")).toBe(false);
		expect(isNewer("13.351.1", "13.351")).toBe(true);
	});
});

describe("newerStamps", () => {
	it("reports every document stamped newer than v13, embedded ones too", () => {
		expect(newerStamps(editedInV14())).toEqual([
			"document _stats.coreVersion is 14.371, newer than v13; run npm run normalize",
			"results[r1] _stats.coreVersion is 14.371, newer than v13; run npm run normalize"
		]);
	});

	it("accepts v13 and older stamps, and documents without one", () => {
		expect(newerStamps({ _stats: { coreVersion: "13.351" }, results: [{ _stats: { coreVersion: "11.315" } }] }))
			.toEqual([]);
		expect(newerStamps({ _stats: { coreVersion: null } })).toEqual([]);
	});
});

describe("normalizeDocument", () => {
	it("stamps newer documents back to v13 and removes user ids, keeping each default", () => {
		const doc = editedInV14();
		expect(normalizeDocument(doc)).toBe(true);
		expect(doc.ownership).toEqual({ default: 0 });
		expect(doc._stats).toEqual({ coreVersion: V13_VERSION, lastModifiedBy: null });
		expect(doc.results[0]._stats.coreVersion).toBe(V13_VERSION);
		expect(doc.pages[0].ownership).toEqual({ default: -1 });
		expect(newerStamps(doc)).toEqual([]);
	});

	it("leaves a clean document unchanged", () => {
		const doc = { ownership: { default: 0 }, _stats: { coreVersion: "12.343", lastModifiedBy: null } };
		expect(normalizeDocument(doc)).toBe(false);
		expect(doc._stats.coreVersion).toBe("12.343");
	});
});

describe("normalizePacks", () => {
	const dirs = [];
	afterEach(() => dirs.splice(0).forEach((dir) => fs.rmSync(dir, { recursive: true, force: true })));

	it("checks without changing, then rewrites only the files that need it, in the sources' format", () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), "normalize-packs-"));
		dirs.push(root);
		const pack = path.join(root, "json-packs", "tables");
		fs.mkdirSync(pack, { recursive: true });
		const edited = path.join(pack, "edited.json");
		const clean = path.join(pack, "clean.json");
		const cleanText = `${JSON.stringify({ _stats: { coreVersion: "13.351", lastModifiedBy: null } }, null, 2)}\n`;
		fs.writeFileSync(edited, JSON.stringify(editedInV14()));
		fs.writeFileSync(clean, cleanText);

		const checked = normalizePacks({ root, check: true });
		expect(checked.problems).toHaveLength(2);
		expect(JSON.parse(fs.readFileSync(edited, "utf8"))._stats.coreVersion).toBe("14.371");

		expect(normalizePacks({ root }).changed).toEqual([path.join("json-packs", "tables", "edited.json")]);
		expect(fs.readFileSync(edited, "utf8")).toMatch(/^\{\n {2}"_id": "t1",[\s\S]*\}\n$/);
		expect(fs.readFileSync(clean, "utf8")).toBe(cleanText);
		expect(normalizePacks({ root, check: true }).problems).toEqual([]);
	});

	it("finds no newer stamps in this module's pack sources", () => {
		expect(normalizePacks({ root: ROOT, check: true }).problems).toEqual([]);
	});
});
