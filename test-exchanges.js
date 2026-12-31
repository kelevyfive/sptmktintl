// Run with `node test-exchanges.js`.
"use strict";

const assert = require("assert");
const { matchExchanges } = require("./exchanges.js");

const cases = [
  // Exchange names, and abbreviations shared with exchanges elsewhere
  ["The Nairobi Securities Exchange rose", "NSE Kenya"],
  ["Kenya's NSE hits a record", "NSE Kenya"],
  ["India's NSE and the Nifty 50 slip as Kenya trade talks open", ""],
  ["NSE hits a record", ""],
  ["Ghana: GSE index climbs", "GSE"],
  ["Fed comments on GSE debt held by Fannie Mae", ""],
  ["Jamaica's JSE gains", ""],
  ["The Nigerian stock market lost ground", "NGX"],
  // A country alone is not an exchange
  ["Kenya raises import duties", ""],
  ["Nigerian banks face new rules", ""],
  // Subsidiaries are used up before their parent's name
  ["MTN Ghana lifts profit", "GSE"],
  ["MTN Group lifts profit", "JSE"],
  ["Absa Group to earn dividend from Absa Bank Kenya", "JSE / NSE Kenya"],
  ["Absa Kenya’s finance chief", "NSE Kenya"],
  ["Ecobank expands", "BRVM / GSE / NGX"],
  // Lookalikes
  ["Kenya eyes a stake in the planned Dangote refinery on Lamu Island", ""],
  ["Dangote refinery shares rise", "NGX"],
  ["Airtel Money lists in London as Africa fintech grows", ""],
  ["India's Bharti Airtel, owner of an African arm, lifts tariffs", ""],
  ["Airtel first in Africa with Starlink Mobile", "NGX"],
  ["Airtel Zambia pays dividend as African telecoms grow", "LuSE"],
  ["KCBX and the equity market", ""],
];

cases.forEach(([text, expected]) => assert.strictEqual(matchExchanges(text).join(" / "), expected, text));
console.log(`${cases.length} exchange checks passed`);
