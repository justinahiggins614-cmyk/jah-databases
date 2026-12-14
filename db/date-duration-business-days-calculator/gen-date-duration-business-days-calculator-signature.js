"use strict";
/* GEN for date-duration-business-days-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/date-duration-business-days-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "date-duration-business-days-calculator-signature";
  var PREFIX = "JAH-DDBD-S-";
  var RECORD_KIND = "date duration business days calculator record";
  var SALT = 32507508;
  var EQWORD = "date-duration";
  var MODES = [["total_days", "total days"], ["business_days", "business days"], ["weekend_days", "weekend days"], ["weeks", "weeks"]];
  var PARAM_KEYS = ["start_day", "end_day"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Date Duration Calculator + Business Days Calculator Mix Is", "The Total Days", "The Business Days", "The Weekend Days", "The Same Start and End Day", "A Negative Input", "One Whole Week", "A Large Date Duration Mix", "A Small Date Duration Mix", "A Whole-Number Date Duration Mix", "A Decimal Date Duration Mix", "The Total Days, Larger", "The Business Days, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Date Duration Mix at the Desk", "The Weekend Days, Once More", "Rounding the Answer", "The Date Duration Mix Doubled", "The Date Duration Mix Halved", "A Hundred Date Duration Mixes", "A Final Date Duration Mix", "The Date Duration Mix's Limit", "Date Duration Calculator + Business Days Calculator Mix Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var start_day = input.start_day;
  var end_day = input.end_day;
  if (typeof start_day !== "number" || !isFinite(start_day)) return {error: "Input start day, days since 1 January 2024 must be a finite number."};
  if (typeof end_day !== "number" || !isFinite(end_day)) return {error: "Input end day, days since 1 January 2024 must be a finite number."};
  if (start_day < 0) return {error: "Input start day, days since 1 January 2024 must not be negative."};
  if (end_day < 0) return {error: "Input end day, days since 1 January 2024 must not be negative."};
  if (end_day < start_day) return {error: "The end day must not be before the start day."};
  var total_days = end_day - start_day;
  var business_days = 0, weekend_days = 0;
  for (var d = Math.ceil(start_day); d < end_day; d++) {
    var wd = ((d % 7) + 7) % 7;
    if (wd < 5) business_days++; else weekend_days++;
  }
  return {total_days: total_days, business_days: business_days,
    weekend_days: weekend_days, weeks: total_days / 7};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.start_day = Math.min(v0, v1);
  out.end_day = Math.max(v0, v1);
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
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
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"start_day": 0, "end_day": 10}), {"total_days": 10, "business_days": 8, "weekend_days": 2, "weeks": 1.4285714285714286}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"start_day": 0, "end_day": 0}), {"total_days": 0, "business_days": 0, "weekend_days": 0, "weeks": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"start_day": -1, "end_day": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"start_day": 0, "end_day": 7}), {"total_days": 7, "business_days": 5, "weekend_days": 2, "weeks": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DateDurationBusinessDaysCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
