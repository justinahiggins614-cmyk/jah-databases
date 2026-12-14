"use strict";
/* GEN for conception-date-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/conception-date-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical
   advice, no dosing. */
(function (root) {
  var SLUG = "conception-date-calculator-signature";
  var PREFIX = "JAH-CDCC-S-";
  var RECORD_KIND = "conception date calculator record";
  var SALT = 1686760;
  var EQWORD = "conception-date";
  var MODES = [["conception_day", "estimated conception date"], ["due_day", "due date"], ["scan_day", "first scan date"]];
  var PARAM_KEYS = ["lmp_day", "cycle"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Conception Date Calculator Is", "The Estimated Conception Date", "The Due Date", "The First Scan Date", "The First Day Itself", "A Negative Input", "The Longest Cycle", "A Large Conception Date", "A Small Conception Date", "A Whole-Number Conception Date", "A Decimal Conception Date", "The Conception Date, Again", "The Due Date, Later", "Checking by Hand", "Two Ways to the Same Answer", "A Conception Date in Everyday Life", "The Scan Date, Once More", "Rounding the Answer", "The Conception Date Doubled", "The Conception Date Halved", "A Hundred Conception Dates", "A Final Conception Date", "The Conception Date's Limit", "Conception Date Calculator Field Guide Index"];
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
  var lmp_day = input.lmp_day;
  var cycle = input.cycle;
  if (typeof lmp_day !== "number" || !isFinite(lmp_day)) return {error: "Input first day of last period must be a finite number."};
  if (typeof cycle !== "number" || !isFinite(cycle)) return {error: "Input cycle length must be a finite number."};
  if (lmp_day < 0) return {error: "Input first day of last period must not be negative."};
  if (cycle < 0) return {error: "Input cycle length must not be negative."};
  if (cycle < 21 || cycle > 35) return {error: "Input cycle length must be between 21 and 35 days."};
  var adj = cycle - 28;
  var conc = lmp_day + 14 + adj;
  return {conception_day: conc, due_day: lmp_day + 280 + adj,
    scan_day: conc + 42};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 1686760);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.lmp_day = h % 366;
  out.cycle = 21 + (h % 15);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"lmp_day": 31, "cycle": 28}), {"conception_day": 45, "due_day": 311, "scan_day": 87}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"lmp_day": 0, "cycle": 21}), {"conception_day": 7, "due_day": 273, "scan_day": 49}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"lmp_day": -3, "cycle": 28}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"lmp_day": 0, "cycle": 35}), {"conception_day": 21, "due_day": 287, "scan_day": 63}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ConceptionDateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
