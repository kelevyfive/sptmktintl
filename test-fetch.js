// Run with `node test-fetch.js`. Uses made-up stories; fetches nothing.
"use strict";

const assert = require("assert");
const { mergeAndPrune } = require("./fetch.js");

const old = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString();
const item = (id) => ({ id: id, publishedAt: old });
const ids = (stored, fetched) => mergeAndPrune(stored.map(item), fetched.map(item)).map((it) => it.id);

assert.deepStrictEqual(ids(["wb-NGA"], ["wb-NGA"]), ["wb-NGA"], "a current figure stays, however old");
assert.deepStrictEqual(ids(["wb-NGA-2024"], ["wb-NGA-2025"]), ["wb-NGA-2025"], "a replaced figure goes");
assert.deepStrictEqual(ids(["africanews-1"], ["fed-1"]), [], "old news still goes");
console.log("3 retention checks passed");
