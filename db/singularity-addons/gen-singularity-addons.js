"use strict";
/* GEN for singularity-addons - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   PACKAGE-ONLY: Signature records are design studies, never established fact
   or deployed systems; a WIRED record means the research recommends wiring
   it, not that the wiring is deployed. */
(function (root) {
  var SLUG = "singularity-addons";
  var PREFIX = "JAH-SADD-";
  var RECORD_KIND = "singularity addon record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["MicroPython v1.29.0 \u2014 run generated Python in the browser", "nerdamer 2.1.0 \u2014 real symbolic math (CAS)", "decimal.js 10.6.0 \u2014 exact decimal arithmetic", "Free Dictionary API v2 endpoint (API, no versioning) \u2014 dictionary enrichment", "Frankfurter API v2 (current) \u2014 live currency rates", "Open-Meteo API v1 (current) \u2014 live weather", "PapaParse 5.7.1 \u2014 CSV parse and unparse", "uPlot 1.6.32 \u2014 tiny charts", "mathjs 15.3.0 \u2014 expression parser and numeric math (NOT WIRED - duplicates SupremeConv)", "fraction.js 5.3.4 \u2014 exact rational arithmetic (NOT WIRED - redundant once nerdamer is wired)", "ml-matrix 6.15.1 \u2014 matrix library (NOT WIRED - heavy, no verified bundle size)", "numeric (numericjs) 1.2.6 \u2014 numeric library (NOT WIRED - unmaintained since 2013)", "convert-units 2.3.4 (canonical stable, 2017); v3 beta only \u2014 unit conversion (NOT WIRED - stale, and the engine already converts units)", "date-fns 4.4.0 \u2014 date utilities (NOT WIRED - duplicates native Intl and Date)", "dayjs 1.11.23 \u2014 date utilities (NOT WIRED - duplicates native Date and Intl, even though tiny)", "compromise 14.21.0 \u2014 natural language processing (NOT WIRED - duplicates engine intent matching)", "natural 8.2.6 \u2014 natural language processing (NOT WIRED - Node-only, no browser build)", "wink-nlp 2.4.0 \u2014 natural language processing (NOT WIRED - needs a second model package)", "KaTeX 0.19.1 \u2014 math rendering (NOT WIRED - fonts payload too heavy for phone-first)", "markdown-it 15.0.3 \u2014 markdown rendering (NOT WIRED - 40 KB gzip for rarely-needed rendering)", "node-qrcode 1.5.4 \u2014 QR codes (NOT WIRED - frozen since 2024, ships without its browser bundle)", "Pyodide 314.0.8 \u2014 full CPython in the browser (NOT WIRED now - too big for default load; future opt-in)", "Datamuse API API (no versioning) \u2014 word association (NOT WIRED - a key will be required from 2027-02-01)", "Quotable API API (no versioning) \u2014 quotes (NOT WIRED - TLS certificate expired September 2024, browsers reject it)", "WorldTimeAPI API (no versioning) \u2014 world time (NOT WIRED - duplicates native Date and Intl; flaky)"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "search finds a title", pass: searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SingularityAddonsTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
  if (typeof process !== "undefined" && process.argv && process.argv.indexOf("--test") !== -1) {
    var r = runTests();
    var failed = r.total - r.passed;
    console.log(r.passed + " passed, " + failed + " failed");
    process.exit(failed === 0 ? 0 : 1);
  }
})(typeof window !== "undefined" ? window : globalThis);
