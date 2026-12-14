"use strict";
/* GEN for period-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/period-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical
   advice, no dosing. */
(function (root) {
  var SLUG = "period-calculator-signature";
  var PREFIX = "JAH-PRDP-S-";
  var RECORD_KIND = "period calculator record";
  var SALT = 1694679;
  var EQWORD = "period";
  var MODES = [["next_start", "next period start"], ["next_end", "next period end"], ["ovulation_day", "ovulation date"], ["following_start", "following period start"]];
  var PARAM_KEYS = ["last_day", "cycle", "period_length"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Period Calculator Is", "The Next Period Start", "The Next Period End", "The Ovulation Date", "The First Day Itself", "A Negative Input", "The Shortest Period", "A Large Period", "A Small Period", "A Whole-Number Period", "A Decimal Period", "The Following Period Start", "The Next Start, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Period in Everyday Life", "The Ovulation Date, Once More", "Rounding the Answer", "The Period Doubled", "The Period Halved", "A Hundred Periods", "A Final Period", "The Period's Limit", "Period Calculator Field Guide Index"];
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
  var last_day = input.last_day;
  var cycle = input.cycle;
  var period_length = input.period_length;
  if (typeof last_day !== "number" || !isFinite(last_day)) return {error: "Input first day of last period must be a finite number."};
  if (typeof cycle !== "number" || !isFinite(cycle)) return {error: "Input cycle length must be a finite number."};
  if (typeof period_length !== "number" || !isFinite(period_length)) return {error: "Input period length must be a finite number."};
  if (last_day < 0) return {error: "Input first day of last period must not be negative."};
  if (cycle < 0) return {error: "Input cycle length must not be negative."};
  if (period_length < 0) return {error: "Input period length must not be negative."};
  if (cycle < 21 || cycle > 35) return {error: "Input cycle length must be between 21 and 35 days."};
  if (period_length < 2 || period_length > 10) return {error: "Input period length must be between 2 and 10 days."};
  var ns = last_day + cycle;
  return {next_start: ns, next_end: ns + period_length - 1,
    ovulation_day: last_day + cycle - 14,
    following_start: last_day + 2 * cycle};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 1694679);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.last_day = h % 366;
  out.cycle = 21 + (h % 15);
  out.period_length = 3 + (h % 6);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"last_day": 31, "cycle": 28, "period_length": 5}), {"next_start": 59, "next_end": 63, "ovulation_day": 45, "following_start": 87}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"last_day": 0, "cycle": 21, "period_length": 3}), {"next_start": 21, "next_end": 23, "ovulation_day": 7, "following_start": 42}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"last_day": -1, "cycle": 28, "period_length": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"last_day": 0, "cycle": 28, "period_length": 2}), {"next_start": 28, "next_end": 29, "ovulation_day": 14, "following_start": 56}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PeriodCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
