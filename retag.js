// Re-applies exchange tags to the stories already stored, without fetching
// anything, dropping old stories or changing the "last updated" time.
// Run `node retag.js` after editing exchanges.js.
"use strict";

const { loadStore, writeOutputs } = require("./fetch.js");
const { tagExchanges } = require("./exchanges.js");

const store = loadStore();
if (!store.items.length || !store.lastFetchedAt) {
  console.error("No stored stories found in live-data.json; nothing changed.");
  process.exit(1);
}

const items = store.items.map(tagExchanges);
writeOutputs(items, store.lastFetchedAt);

const counts = {};
items.forEach((it) => it.exchanges.forEach((code) => { counts[code] = (counts[code] || 0) + 1; }));
console.log(`${items.filter((it) => it.exchanges.length).length} of ${items.length} stories tagged`, counts);
