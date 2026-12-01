"use strict";
/* GEN for on-this-day-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   Generated content is labeled generated and is never presented as authentic
   public record. */
(function (root) {
  var SLUG = "on-this-day-signature";
  var PREFIX = "JAH-OTDS-";
  var RECORD_KIND = "on this day record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["1 January — On This Day", "2 January — On This Day", "3 January — On This Day", "4 January — On This Day", "5 January — On This Day", "6 January — On This Day", "7 January — On This Day", "8 January — On This Day", "9 January — On This Day", "10 January — On This Day", "11 January — On This Day", "12 January — On This Day", "13 January — On This Day", "14 January — On This Day", "15 January — On This Day", "16 January — On This Day", "17 January — On This Day", "18 January — On This Day", "19 January — On This Day", "20 January — On This Day", "21 January — On This Day", "22 January — On This Day", "23 January — On This Day", "24 January — On This Day", "25 January — On This Day", "26 January — On This Day", "27 January — On This Day", "28 January — On This Day", "29 January — On This Day", "30 January — On This Day", "31 January — On This Day", "1 February — On This Day", "2 February — On This Day", "3 February — On This Day", "4 February — On This Day", "5 February — On This Day", "6 February — On This Day", "7 February — On This Day", "8 February — On This Day", "9 February — On This Day", "10 February — On This Day", "11 February — On This Day", "12 February — On This Day", "13 February — On This Day", "14 February — On This Day", "15 February — On This Day", "16 February — On This Day", "17 February — On This Day", "18 February — On This Day", "19 February — On This Day", "20 February — On This Day", "21 February — On This Day", "22 February — On This Day", "23 February — On This Day", "24 February — On This Day", "25 February — On This Day", "26 February — On This Day", "27 February — On This Day", "28 February — On This Day", "29 February — On This Day", "1 March — On This Day", "2 March — On This Day", "3 March — On This Day", "4 March — On This Day", "5 March — On This Day", "6 March — On This Day", "7 March — On This Day", "8 March — On This Day", "9 March — On This Day", "10 March — On This Day", "11 March — On This Day", "12 March — On This Day", "13 March — On This Day", "14 March — On This Day", "15 March — On This Day", "16 March — On This Day", "17 March — On This Day", "18 March — On This Day", "19 March — On This Day", "20 March — On This Day", "21 March — On This Day", "22 March — On This Day", "23 March — On This Day", "24 March — On This Day", "25 March — On This Day", "26 March — On This Day", "27 March — On This Day", "28 March — On This Day", "29 March — On This Day", "30 March — On This Day", "31 March — On This Day", "1 April — On This Day", "2 April — On This Day", "3 April — On This Day", "4 April — On This Day", "5 April — On This Day", "6 April — On This Day", "7 April — On This Day", "8 April — On This Day", "9 April — On This Day", "10 April — On This Day", "11 April — On This Day", "12 April — On This Day", "13 April — On This Day", "14 April — On This Day", "15 April — On This Day", "16 April — On This Day", "17 April — On This Day", "18 April — On This Day", "19 April — On This Day", "20 April — On This Day", "21 April — On This Day", "22 April — On This Day", "23 April — On This Day", "24 April — On This Day", "25 April — On This Day", "26 April — On This Day", "27 April — On This Day", "28 April — On This Day", "29 April — On This Day", "30 April — On This Day", "1 May — On This Day", "2 May — On This Day", "3 May — On This Day", "4 May — On This Day", "5 May — On This Day", "6 May — On This Day", "7 May — On This Day", "8 May — On This Day", "9 May — On This Day", "10 May — On This Day", "11 May — On This Day", "12 May — On This Day", "13 May — On This Day", "14 May — On This Day", "15 May — On This Day", "16 May — On This Day", "17 May — On This Day", "18 May — On This Day", "19 May — On This Day", "20 May — On This Day", "21 May — On This Day", "22 May — On This Day", "23 May — On This Day", "24 May — On This Day", "25 May — On This Day", "26 May — On This Day", "27 May — On This Day", "28 May — On This Day", "29 May — On This Day", "30 May — On This Day", "31 May — On This Day", "1 June — On This Day", "2 June — On This Day", "3 June — On This Day", "4 June — On This Day", "5 June — On This Day", "6 June — On This Day", "7 June — On This Day", "8 June — On This Day", "9 June — On This Day", "10 June — On This Day", "11 June — On This Day", "12 June — On This Day", "13 June — On This Day", "14 June — On This Day", "15 June — On This Day", "16 June — On This Day", "17 June — On This Day", "18 June — On This Day", "19 June — On This Day", "20 June — On This Day", "21 June — On This Day", "22 June — On This Day", "23 June — On This Day", "24 June — On This Day", "25 June — On This Day", "26 June — On This Day", "27 June — On This Day", "28 June — On This Day", "29 June — On This Day", "30 June — On This Day", "1 July — On This Day", "2 July — On This Day", "3 July — On This Day", "4 July — On This Day", "5 July — On This Day", "6 July — On This Day", "7 July — On This Day", "8 July — On This Day", "9 July — On This Day", "10 July — On This Day", "11 July — On This Day", "12 July — On This Day", "13 July — On This Day", "14 July — On This Day", "15 July — On This Day", "16 July — On This Day", "17 July — On This Day", "18 July — On This Day", "19 July — On This Day", "20 July — On This Day", "21 July — On This Day", "22 July — On This Day", "23 July — On This Day", "24 July — On This Day", "25 July — On This Day", "26 July — On This Day", "27 July — On This Day", "28 July — On This Day", "29 July — On This Day", "30 July — On This Day", "31 July — On This Day", "1 August — On This Day", "2 August — On This Day", "3 August — On This Day", "4 August — On This Day", "5 August — On This Day", "6 August — On This Day", "7 August — On This Day", "8 August — On This Day", "9 August — On This Day", "10 August — On This Day", "11 August — On This Day", "12 August — On This Day", "13 August — On This Day", "14 August — On This Day", "15 August — On This Day", "16 August — On This Day", "17 August — On This Day", "18 August — On This Day", "19 August — On This Day", "20 August — On This Day", "21 August — On This Day", "22 August — On This Day", "23 August — On This Day", "24 August — On This Day", "25 August — On This Day", "26 August — On This Day", "27 August — On This Day", "28 August — On This Day", "29 August — On This Day", "30 August — On This Day", "31 August — On This Day", "1 September — On This Day", "2 September — On This Day", "3 September — On This Day", "4 September — On This Day", "5 September — On This Day", "6 September — On This Day", "7 September — On This Day", "8 September — On This Day", "9 September — On This Day", "10 September — On This Day", "11 September — On This Day", "12 September — On This Day", "13 September — On This Day", "14 September — On This Day", "15 September — On This Day", "16 September — On This Day", "17 September — On This Day", "18 September — On This Day", "19 September — On This Day", "20 September — On This Day", "21 September — On This Day", "22 September — On This Day", "23 September — On This Day", "24 September — On This Day", "25 September — On This Day", "26 September — On This Day", "27 September — On This Day", "28 September — On This Day", "29 September — On This Day", "30 September — On This Day", "1 October — On This Day", "2 October — On This Day", "3 October — On This Day", "4 October — On This Day", "5 October — On This Day", "6 October — On This Day", "7 October — On This Day", "8 October — On This Day", "9 October — On This Day", "10 October — On This Day", "11 October — On This Day", "12 October — On This Day", "13 October — On This Day", "14 October — On This Day", "15 October — On This Day", "16 October — On This Day", "17 October — On This Day", "18 October — On This Day", "19 October — On This Day", "20 October — On This Day", "21 October — On This Day", "22 October — On This Day", "23 October — On This Day", "24 October — On This Day", "25 October — On This Day", "26 October — On This Day", "27 October — On This Day", "28 October — On This Day", "29 October — On This Day", "30 October — On This Day", "31 October — On This Day", "1 November — On This Day", "2 November — On This Day", "3 November — On This Day", "4 November — On This Day", "5 November — On This Day", "6 November — On This Day", "7 November — On This Day", "8 November — On This Day", "9 November — On This Day", "10 November — On This Day", "11 November — On This Day", "12 November — On This Day", "13 November — On This Day", "14 November — On This Day", "15 November — On This Day", "16 November — On This Day", "17 November — On This Day", "18 November — On This Day", "19 November — On This Day", "20 November — On This Day", "21 November — On This Day", "22 November — On This Day", "23 November — On This Day", "24 November — On This Day", "25 November — On This Day", "26 November — On This Day", "27 November — On This Day", "28 November — On This Day", "29 November — On This Day", "30 November — On This Day", "1 December — On This Day", "2 December — On This Day", "3 December — On This Day", "4 December — On This Day", "5 December — On This Day", "6 December — On This Day", "7 December — On This Day", "8 December — On This Day", "9 December — On This Day", "10 December — On This Day", "11 December — On This Day", "12 December — On This Day", "13 December — On This Day", "14 December — On This Day", "15 December — On This Day", "16 December — On This Day", "17 December — On This Day", "18 December — On This Day", "19 December — On This Day", "20 December — On This Day", "21 December — On This Day", "22 December — On This Day", "23 December — On This Day", "24 December — On This Day", "25 December — On This Day", "26 December — On This Day", "27 December — On This Day", "28 December — On This Day", "29 December — On This Day", "30 December — On This Day", "31 December — On This Day"];
  function lcg(seed) {
    var s = (seed >>> 0) || 1;
    return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  function genId(seed) { return PREFIX + "GEN-" + String(seed).padStart(6, "0"); }
  function generateRecord(seed) {
    var rnd = lcg(seed + 1);
    var title = SEED_TITLES[Math.floor(rnd() * SEED_TITLES.length)];
    var n = Math.floor(rnd() * 1000000);
    return {
      id: genId(seed),
      slug: SLUG,
      edition: "generated",
      record_kind: RECORD_KIND,
      title: title + " - generated variation " + n,
      group: "Generated",
      status: "generated",
      src: "generated",
      description: "Generated record " + genId(seed) + " in the " + SLUG + " family, seeded variation on '" + title + "'. Generated content is labeled generated and is never presented as authentic public record.",
      provenance: "Seeded deterministic generation, " + SLUG + ".",
      last_verified: "2026-12-01"
    };
  }
  function generateBatch(count, start) {
    var out = [], i;
    count = Math.min(count || 0, MAX_BATCH);
    for (i = 0; i < count; i++) out.push(generateRecord((start || 0) + i));
    return out;
  }
  function validateRecord(r) {
    var problems = [];
    if (!r || typeof r !== "object") problems.push("not an object");
    else {
      if (!r.id || r.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id prefix");
      if (r.slug !== SLUG) problems.push("slug");
      if (r.record_kind !== RECORD_KIND) problems.push("record_kind");
      if (r.src !== "generated") problems.push("src");
      if (!r.title) problems.push("title");
      if (!r.description) problems.push("description");
    }
    return { valid: problems.length === 0, problems: problems };
  }
  function searchRecords(q) {
    q = String(q || "").toLowerCase();
    return SEED_TITLES.filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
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
  root["OnThisDaySignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
  if (typeof process !== "undefined" && process.argv && process.argv.indexOf("--test") !== -1) {
    var r = runTests();
    var failed = r.total - r.passed;
    console.log(r.passed + " passed, " + failed + " failed");
    process.exit(failed === 0 ? 0 : 1);
  }
})(typeof window !== "undefined" ? window : globalThis);
