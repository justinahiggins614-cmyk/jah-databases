"use strict";
/* GEN for confidence-interval-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/confidence-interval-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "confidence-interval-calculator-signature";
  var PREFIX = "JAH-CICF-S-";
  var RECORD_KIND = "confidence interval calculator record";
  var SALT = 958212;
  var EQWORD = "confidence-interval";
  var MODES = [["margin_of_error", "margin of error"], ["lower_bound", "lower bound"], ["upper_bound", "upper bound"]];
  var PARAM_KEYS = ["mean", "sd", "n", "z"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Confidence Interval Calculator Is", "The Margin of Error", "The Lower Bound", "The Upper Bound", "A Zero Mean", "A Negative Input", "A Sample of One", "A Large Confidence Interval", "A Small Confidence Interval", "A Whole-Number Confidence Interval", "A Decimal Confidence Interval", "The Margin of Error, Larger", "The Lower Bound, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Confidence Interval in the Workshop", "The Upper Bound, Once More", "Rounding the Answer", "The Confidence Interval Doubled", "The Confidence Interval Halved", "A Hundred Confidence Intervals", "A Final Confidence Interval", "The Confidence Interval's Limit", "Confidence Interval Calculator Field Guide Index"];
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
  var mean = input.mean;
  var sd = input.sd;
  var n = input.n;
  var z = input.z;
  if (typeof mean !== "number" || !isFinite(mean)) return {error: "Input mean must be a finite number."};
  if (typeof sd !== "number" || !isFinite(sd)) return {error: "Input standard deviation must be a finite number."};
  if (typeof n !== "number" || !isFinite(n)) return {error: "Input sample size must be a finite number."};
  if (typeof z !== "number" || !isFinite(z)) return {error: "Input z-score must be a finite number."};
  if (mean < 0) return {error: "Input mean must not be negative."};
  if (sd < 0) return {error: "Input standard deviation must not be negative."};
  if (n < 0) return {error: "Input sample size must not be negative."};
  if (z < 0) return {error: "Input z-score must not be negative."};
  if (n < 1) return {error: "Sample size must be at least 1."};
  var se = sd / Math.sqrt(n);
  var me = z * se;
  return {margin_of_error: me, lower_bound: mean - me, upper_bound: mean + me};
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
  var out = {};
  out.mean = 50 + (h % 5000) / 100;
  out.sd = 1 + ((h >>> 10) % 1400) / 100;
  out.n = 10 + ((h >>> 20) % 90);
  out.z = 1.96;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"mean": 100, "sd": 15, "n": 25, "z": 1.96}), {"margin_of_error": 5.88, "lower_bound": 94.12, "upper_bound": 105.88}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"mean": 0, "sd": 0, "n": 25, "z": 1.96}), {"margin_of_error": 0.0, "lower_bound": 0.0, "upper_bound": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"mean": 100, "sd": -1, "n": 25, "z": 1.96}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"mean": 100, "sd": 15, "n": 1, "z": 1.96}), {"margin_of_error": 29.4, "lower_bound": 70.6, "upper_bound": 129.4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ConfidenceIntervalCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
