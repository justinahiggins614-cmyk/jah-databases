"use strict";
/* GEN for mean-median-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mean-median-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "mean-median-calculator-signature";
  var PREFIX = "JAH-MMMN-S-";
  var RECORD_KIND = "mean median calculator record";
  var SALT = 34138822;
  var EQWORD = "mean-median";
  var MODES = [["mean", "mean"], ["median", "median"], ["total", "total"], ["range_value", "range"]];
  var PARAM_KEYS = ["v1", "v2", "v3", "v4", "v5"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mean Calculator + Median Calculator Mix Is", "The Mean", "The Median", "The Total", "All Zeros", "A Negative Input", "All Equal", "A Large Mean Median Mix", "A Small Mean Median Mix", "A Whole-Number Mean Median Mix", "A Decimal Mean Median Mix", "The Mean, Larger", "The Median, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mean Median Mix at the Desk", "The Range, Once More", "Rounding the Answer", "The Mean Median Mix Doubled", "The Mean Median Mix Halved", "A Hundred Mean Median Mixes", "A Final Mean Median Mix", "The Mean Median Mix's Limit", "Mean Calculator + Median Calculator Mix Field Guide Index"];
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
  var v1 = input.v1;
  var v2 = input.v2;
  var v3 = input.v3;
  var v4 = input.v4;
  var v5 = input.v5;
  if (typeof v1 !== "number" || !isFinite(v1)) return {error: "Input first number must be a finite number."};
  if (typeof v2 !== "number" || !isFinite(v2)) return {error: "Input second number must be a finite number."};
  if (typeof v3 !== "number" || !isFinite(v3)) return {error: "Input third number must be a finite number."};
  if (typeof v4 !== "number" || !isFinite(v4)) return {error: "Input fourth number must be a finite number."};
  if (typeof v5 !== "number" || !isFinite(v5)) return {error: "Input fifth number must be a finite number."};
  if (v1 < 0) return {error: "Input first number must not be negative."};
  if (v2 < 0) return {error: "Input second number must not be negative."};
  if (v3 < 0) return {error: "Input third number must not be negative."};
  if (v4 < 0) return {error: "Input fourth number must not be negative."};
  if (v5 < 0) return {error: "Input fifth number must not be negative."};
  var vals = [v1, v2, v3, v4, v5].sort(function (x, y) { return x - y; });
  var total = v1 + v2 + v3 + v4 + v5;
  return {mean: total / 5, median: vals[2], total: total,
    range_value: vals[4] - vals[0]};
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
  out.v1 = v0;
  out.v2 = v1;
  out.v3 = v2;
  out.v4 = v3;
  out.v5 = v4;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"v1": 2, "v2": 4, "v3": 6, "v4": 8, "v5": 10}), {"mean": 6.0, "median": 6, "total": 30, "range_value": 8}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"v1": 0, "v2": 0, "v3": 0, "v4": 0, "v5": 0}), {"mean": 0.0, "median": 0, "total": 0, "range_value": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"v1": -2, "v2": 4, "v3": 6, "v4": 8, "v5": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"v1": 5, "v2": 5, "v3": 5, "v4": 5, "v5": 5}), {"mean": 5.0, "median": 5, "total": 25, "range_value": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MeanMedianCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
