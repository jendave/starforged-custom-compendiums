#!/usr/bin/env node
/**
 * Keep the JSON pack sources loadable in Foundry v13 and free of the exporting world's user ids.
 *
 *   node script/normalize-packs.mjs           rewrite json-packs/ in place (`npm run unpack` runs it after extracting)
 *   node script/normalize-packs.mjs --check   only report, and exit non-zero (the build runs this)
 *
 * Foundry stamps every document it saves with its own version in `_stats.coreVersion`, and v13 refuses to migrate or
 * import a document stamped by a newer version. Anything edited in v14 is therefore stamped back to the newest v13
 * release, which is safe because the documents the modules ship have the same data in both versions.
 *
 * Rewriting also resets user ids, as the validators require: `ownership` keeps only `default`, and
 * `_stats.lastModifiedBy` is emptied. A macro's `author` is left alone; Foundry requires it and replaces it on import.
 * `--check` reports only newer stamps, since the validators already report user ids.
 *
 * The same file is in every module that has JSON pack sources; keep the copies identical.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** The newest Foundry v13 release: the version stamped on documents saved by a newer one. */
export const V13_VERSION = "13.351";

/**
 * Whether version `a` is newer than version `b`, comparing their dot-separated numbers.
 * @param {string} a
 * @param {string} b
 * @returns {boolean}
 */
export function isNewer(a, b) {
	const left = String(a).split(".").map(Number);
	const right = String(b).split(".").map(Number);
	for (let i = 0; i < Math.max(left.length, right.length); i++) {
		const difference = (left[i] || 0) - (right[i] || 0);
		if (difference !== 0) return difference > 0;
	}
	return false;
}

/**
 * Visit a document and every document embedded in it: each object with a `_stats` or `ownership` field.
 * @param {unknown} node
 * @param {(node: object, where: string) => void} visit
 * @param {string} [where]   The path to the node, for messages.
 */
function eachDocument(node, visit, where = "") {
	if (Array.isArray(node)) {
		node.forEach((child, i) => eachDocument(child, visit, `${where}[${child?._id ?? i}]`));
		return;
	}
	if (!node || typeof node !== "object") return;
	if ("_stats" in node || "ownership" in node) visit(node, where || "document");
	for (const [key, value] of Object.entries(node)) {
		if (key !== "_stats" && key !== "ownership") eachDocument(value, visit, where ? `${where}.${key}` : key);
	}
}

/**
 * The places in a document stamped by a Foundry version newer than v13.
 * @param {object} doc
 * @returns {string[]}
 */
export function newerStamps(doc) {
	const problems = [];
	eachDocument(doc, (node, where) => {
		const version = node._stats?.coreVersion;
		if (version && isNewer(version, V13_VERSION)) {
			problems.push(`${where} _stats.coreVersion is ${version}, newer than v13; run npm run normalize`);
		}
	});
	return problems;
}

/**
 * Stamp a document back to v13 and remove user ids, in place.
 * @param {object} doc
 * @returns {boolean} Whether anything changed.
 */
export function normalizeDocument(doc) {
	let changed = false;
	eachDocument(doc, (node) => {
		const stats = node._stats;
		if (stats?.coreVersion && isNewer(stats.coreVersion, V13_VERSION)) {
			stats.coreVersion = V13_VERSION;
			changed = true;
		}
		if (stats?.lastModifiedBy) {
			stats.lastModifiedBy = null;
			changed = true;
		}
		if (node.ownership && typeof node.ownership === "object") {
			for (const key of Object.keys(node.ownership)) {
				if (key === "default") continue;
				delete node.ownership[key];
				changed = true;
			}
		}
	});
	return changed;
}

/**
 * Every JSON file under a directory.
 * @param {string} dir
 * @returns {string[]}
 */
function jsonFiles(dir) {
	if (!fs.existsSync(dir)) return [];
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const file = path.join(dir, entry.name);
		if (entry.isDirectory()) return jsonFiles(file);
		return entry.name.endsWith(".json") ? [file] : [];
	});
}

/**
 * Normalize or check every pack source of a module.
 * @param {object} [options]
 * @param {string} [options.root]    The project directory.
 * @param {boolean} [options.check]  Only report newer stamps; change nothing.
 * @returns {{files: number, changed: string[], problems: string[]}}
 */
export function normalizePacks({ root = ROOT, check = false } = {}) {
	const files = jsonFiles(path.join(root, "json-packs"));
	const changed = [];
	const problems = [];
	for (const file of files) {
		const relative = path.relative(root, file);
		const doc = JSON.parse(fs.readFileSync(file, "utf8"));
		if (check) {
			problems.push(...newerStamps(doc).map((problem) => `${relative}: ${problem}`));
		} else if (normalizeDocument(doc)) {
			fs.writeFileSync(file, `${JSON.stringify(doc, null, 2)}\n`);
			changed.push(relative);
		}
	}
	return { files: files.length, changed, problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const check = process.argv.includes("--check");
	const { files, changed, problems } = normalizePacks({ check });
	if (check) {
		for (const problem of problems) console.error(`error: ${problem}`);
		if (problems.length) {
			console.error(`${problems.length} document(s) stamped newer than v13 (${files} files checked).`);
			process.exit(1);
		}
		console.log(`Pack sources load in v13 (${files} files checked).`);
	} else {
		for (const file of changed) console.log(`normalized ${file}`);
		console.log(`Normalized ${changed.length} of ${files} pack source files.`);
	}
}
