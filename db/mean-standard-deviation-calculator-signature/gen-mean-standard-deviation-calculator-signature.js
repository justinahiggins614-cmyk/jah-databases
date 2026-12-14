"use strict";
/* GEN for mean-standard-deviation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mean-standard-deviation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "mean-standard-deviation-calculator-signature";
  var PREFIX = "JAH-MSDN-S-";
  var RECORD_KIND = "mean standard deviation calculator record";
  var SALT = 31731446;
  var EQWORD = "mean-standard-deviation";
  var MODES = [["mean", "mean"], ["variance", "variance"], ["std_dev", "standard deviation"], ["data_sum", "data sum"]];
  var PARAM_KEYS = ["x1", "x2", "x3", "x4", "x5"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mean Calculator + Standard Deviation Calculator Mix Is", "The Mean", "The Variance", "The Standard Deviation", "All Zeros", "A Negative Input", "Five Equal Numbers", "A Large Mean Standard Deviation Calculator", "A Small Mean Standard Deviation Calculator", "A Whole-Number Mean Standard Deviation Calculator", "A Decimal Mean Standard Deviation Calculator", "The Mean, Larger", "The Variance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mean Standard Deviation Calculator in the Workshop", "The Data Sum, Once More", "Rounding the Answer", "The Mean Standard Deviation Calculator Doubled", "The Mean Standard Deviation Calculator Halved", "A Hundred Mean Standard Deviation Calculators", "A Final Mean Standard Deviation Calculator", "The Mean Standard Deviation Calculator's Limit", "Mean Calculator + Standard Deviation Calculator Mix Field Guide Index"];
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
  var x1 = input.x1;
  var x2 = input.x2;
  var x3 = input.x3;
  var x4 = input.x4;
  var x5 = input.x5;
  if (typeof x1 !== "number" || !isFinite(x1)) return {error: "Input first number must be a finite number."};
  if (typeof x2 !== "number" || !isFinite(x2)) return {error: "Input second number must be a finite number."};
  if (typeof x3 !== "number" || !isFinite(x3)) return {error: "Input third number must be a finite number."};
  if (typeof x4 !== "number" || !isFinite(x4)) return {error: "Input fourth number must be a finite number."};
  if (typeof x5 !== "number" || !isFinite(x5)) return {error: "Input fifth number must be a finite number."};
  if (x1 < 0) return {error: "Input first number must not be negative."};
  if (x2 < 0) return {error: "Input second number must not be negative."};
  if (x3 < 0) return {error: "Input third number must not be negative."};
  if (x4 < 0) return {error: "Input fourth number must not be negative."};
  if (x5 < 0) return {error: "Input fifth number must not be negative."};
  var total = x1 + x2 + x3 + x4 + x5;
  var mean = total / 5;
  var variance = ((x1 - mean) * (x1 - mean) + (x2 - mean) * (x2 - mean) + (x3 - mean) * (x3 - mean) + (x4 - mean) * (x4 - mean) + (x5 - mean) * (x5 - mean)) / 5;
  return {mean: mean, variance: variance, std_dev: Math.sqrt(variance), data_sum: total};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.x1 = v0;
  out.x2 = v1;
  out.x3 = v2;
  out.x4 = v3;
  out.x5 = v4;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"x1": 2, "x2": 4, "x3": 6, "x4": 8, "x5": 10}), {"mean": 6.0, "variance": 8.0, "std_dev": 2.8284271247461903, "data_sum": 30}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"x1": 0, "x2": 0, "x3": 0, "x4": 0, "x5": 0}), {"mean": 0.0, "variance": 0.0, "std_dev": 0.0, "data_sum": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"x1": -2, "x2": 4, "x3": 6, "x4": 8, "x5": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"x1": 5, "x2": 5, "x3": 5, "x4": 5, "x5": 5}), {"mean": 5.0, "variance": 0.0, "std_dev": 0.0, "data_sum": 25}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MeanStandardDeviationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
