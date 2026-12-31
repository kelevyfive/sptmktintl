// Works out which African stock exchange(s) a story relates to.
//
// A story is tagged only when its text does one of these:
//   1. names an exchange ("Nairobi Securities Exchange", "NGX", "JSE");
//   2. names a country's stock market ("the Nigerian stock market");
//   3. names a company in LISTED_COMPANIES below.
// It is never tagged from the country alone: a story about Kenya is not a
// story about the Nairobi exchange. When in doubt it stays untagged.
//
// Company listings were checked on 2026-12-31. Listings change, so re-check
// a company when it lists, delists or is taken over.
"use strict";

// `safe` names count wherever they appear. `ambiguous` abbreviations mean
// something else elsewhere (NSE is also India's exchange, GSE is also a U.S.
// government-sponsored enterprise), so they count only if `context` also
// appears in the text and `not` doesn't. `market` is the adjective or city
// used in phrases such as "Kenyan stock market".
const EXCHANGES = [
  { code: "NGX", safe: /\bNGX\b|\b(Nigerian Exchange|Nigerian Stock Exchange|Lagos Stock Exchange)\b/, market: "Nigerian|Nigeria['’]s|Lagos" },
  { code: "NSE Kenya", safe: /\bNairobi (Securities|Stock) Exchange\b/, ambiguous: /\bNSE\b/, context: /\b(Kenyan?|Nairobi)\b/, not: /\b(India|Indian|Mumbai|Nifty|Sensex|Nigerian Stock Exchange)\b/, market: "Kenyan|Kenya['’]s|Nairobi" },
  { code: "JSE", safe: /\bJohannesburg (Stock|Securities) Exchange\b/, ambiguous: /\bJSE\b/, context: /\b(South Africa|South African|Johannesburg|rand)\b/, not: /\b(Jamaica|Jamaican|Kingston)\b/, market: "South African|South Africa['’]s|Johannesburg" },
  { code: "GSE", safe: /\bGhana Stock Exchange\b/, ambiguous: /\bGSE\b/, context: /\b(Ghana|Ghanaian|Accra)\b/, not: /\b(Fannie Mae|Freddie Mac|government-sponsored)\b/i, market: "Ghanaian|Ghana['’]s|Accra" },
  { code: "BRVM", safe: /\bBRVM\b|\bBourse R[ée]gionale des Valeurs Mobili[èe]res\b/, market: "Ivorian|Abidjan|WAEMU" },
  { code: "EGX", safe: /\bEGX(30)?\b|\bEgyptian (Stock )?Exchange\b|\bEgyptian Bourse\b/, market: "Egyptian|Egypt['’]s|Cairo" },
  { code: "CSE Morocco", safe: /\bCasablanca (Stock Exchange|Bourse)\b|\bBourse de Casablanca\b|\bMASI index\b/, market: "Moroccan|Morocco['’]s|Casablanca" },
  { code: "USE", safe: /\bUganda Securities Exchange\b/, market: "Ugandan|Uganda['’]s|Kampala" },
  { code: "DSE", safe: /\bDar es Salaam Stock Exchange\b/, ambiguous: /\bDSE\b/, context: /\b(Tanzanian?|Dar es Salaam)\b/, not: /\b(Dhaka|Bangladesh)\b/, market: "Tanzanian|Tanzania['’]s|Dar es Salaam" },
  { code: "LuSE", safe: /\bLuSE\b|\bLusaka (Securities|Stock) Exchange\b/, market: "Zambian|Zambia['’]s|Lusaka" },
];

// Aliases are case-sensitive whole words. List a company under the African
// exchange that is its main listing, not every secondary one. Give more than
// one only when the listings are of equal standing (Ecobank) or in different
// regions (AngloGold Ashanti). `null` marks a name that looks like a listed
// company but isn't one, which stops the shorter alias matching inside it.
// Leave out names that are also everyday words or other firms, such as
// "Equity", "Discovery", "Access", "Total" and "Woolworths".
const LISTED_COMPANIES = [
  // Nigeria
  [["Dangote Refinery", "Dangote refinery", "Dangote Petroleum Refinery"], ["NGX"]], // listed 2026-12-01
  [["Dangote refinery on Lamu", "Dangote Refinery on Lamu", "Dangote refinery in Lamu", "Dangote Refinery in Lamu"], null], // separate project in Kenya
  [["Dangote Cement", "BUA Foods", "BUA Cement", "MTN Nigeria", "Aradel", "First HoldCo", "FirstHoldCo", "Zenith Bank", "GTCO", "Guaranty Trust", "Stanbic IBTC", "Transcorp", "Nigerian Breweries", "Presco", "Nestlé Nigeria", "Nestle Nigeria", "Geregu Power", "United Bank for Africa", "Access Holdings"], ["NGX"]],
  [["Airtel Africa"], ["NGX"]], // main listing is London
  [["Airtel Money"], null], // London only

  // Kenya
  [["Safaricom", "KCB", "Equity Bank", "Equity Group", "Absa Kenya", "Absa Bank Kenya", "Co-operative Bank of Kenya", "Co-op Bank", "NCBA", "I&M Group", "Standard Chartered Kenya", "Standard Chartered Bank Kenya", "Diamond Trust Bank", "East African Breweries", "EABL", "KenGen", "Kenya Power", "Kenya Pipeline Company", "Kenya Airways", "Kenya Re", "Britam", "Jubilee Holdings", "Bamburi Cement", "Centum Investment", "Nation Media Group", "Sanlam Kenya", "Stanbic Kenya"], ["NSE Kenya"]],

  // South Africa
  [["MTN", "MTN Group", "Vodacom", "Absa Group", "Standard Bank", "Standard Bank Group", "FirstRand", "Nedbank", "Capitec", "Sanlam", "Old Mutual", "Naspers", "Prosus", "Sasol", "Shoprite", "Tiger Brands", "Pick n Pay", "Telkom SA", "Gold Fields", "Harmony Gold", "Sibanye-Stillwater", "Sibanye Stillwater", "Impala Platinum", "Implats", "Northam Platinum", "Valterra Platinum", "Kumba Iron Ore", "Exxaro", "Aspen Pharmacare", "Bidvest", "Growthpoint"], ["JSE"]],
  [["AngloGold Ashanti"], ["JSE", "GSE"]],

  // Ghana
  [["MTN Ghana", "GCB Bank", "Ecobank Ghana", "CalBank", "GOIL", "Republic Bank Ghana", "Cocoa Processing Company", "Kasapreko"], ["GSE"]],

  // West African regional exchange (Abidjan)
  [["Coris Bank", "Sonatel", "Orange Côte d'Ivoire", "Orange Côte d’Ivoire", "Oragroup", "Onatel", "Sucrivoire", "Ecobank Côte d'Ivoire", "Ecobank Côte d’Ivoire"], ["BRVM"]],
  [["Ecobank"], ["BRVM", "GSE", "NGX"]],

  // Egypt, Morocco, Uganda, Tanzania, Zambia
  [["Commercial International Bank", "Telecom Egypt", "Talaat Moustafa", "Orascom Construction", "Abu Qir Fertilizers", "Abou Kir Fertilizers"], ["EGX"]],
  [["Attijariwafa", "Maroc Telecom", "Managem", "Banque Centrale Populaire", "Marsa Maroc", "TAQA Morocco", "Cosumar", "Akdital"], ["CSE Morocco"]],
  [["MTN Uganda", "Airtel Uganda", "Stanbic Uganda", "Umeme"], ["USE"]],
  [["CRDB", "Tanzania Breweries"], ["DSE"]],
  [["ZCCM-IH", "ZCCM Investments", "Copperbelt Energy Corporation", "Zambia Sugar", "Zambeef", "Zanaco", "Airtel Zambia", "Airtel Networks Zambia"], ["LuSE"]],
];

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const EXCHANGES_BY_ALIAS = new Map();
LISTED_COMPANIES.forEach(([aliases, codes]) => aliases.forEach((a) => EXCHANGES_BY_ALIAS.set(a, codes)));

// One pattern, longest alias first, so "MTN Ghana" is used up before "MTN"
// can match inside it. The guards are letters and digits rather than \b,
// which mishandles accented letters.
const COMPANY_RE = new RegExp(
  "(?<![\\p{L}\\p{N}])(" +
    Array.from(EXCHANGES_BY_ALIAS.keys()).sort((a, b) => b.length - a.length).map(escapeRe).join("|") +
    ")(?![\\p{L}\\p{N}])",
  "gu"
);

const MARKET_RES = EXCHANGES.map((ex) => ({
  code: ex.code,
  re: new RegExp(`\\b(${ex.market}) (stock market|stock exchange|equities|bourse)\\b`),
}));

function matchExchanges(text) {
  const found = new Set();

  EXCHANGES.forEach((ex) => {
    if (ex.safe.test(text)) found.add(ex.code);
    else if (ex.ambiguous && ex.ambiguous.test(text) && ex.context.test(text) && !ex.not.test(text)) found.add(ex.code);
  });

  MARKET_RES.forEach((m) => {
    if (m.re.test(text)) found.add(m.code);
  });

  for (const m of text.matchAll(COMPANY_RE)) {
    (EXCHANGES_BY_ALIAS.get(m[1]) || []).forEach((code) => found.add(code));
  }

  // "Airtel" alone is usually India's Bharti Airtel, except in a story about
  // the group's African business.
  if (/\bAirtel\b(?! (Money|Uganda|Zambia|Networks Zambia))/.test(text) && /\bAfrican?\b|\bcontinent\b/.test(text) && !/\b(India|Indian|Bharti)\b/.test(text)) {
    found.add("NGX");
  }

  return Array.from(found).sort();
}

// `exchanges` is what the filters use; `exchange` is the display label.
function tagExchanges(item) {
  const codes = matchExchanges([item.headline, item.summary, item.story].join("\n"));
  return Object.assign({}, item, { exchange: codes.join(" / ") || "n/a", exchanges: codes });
}

module.exports = { matchExchanges, tagExchanges };
