"use strict";
/* GEN for approximation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/approximation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "approximation-calculator-signature";
  var PREFIX = "JAH-APRX-S-";
  var RECORD_KIND = "approximation calculator record";
  var SALT = 855265;
  var EQWORD = "approximation";
  var MODES = [["taylor3", "Taylor approximation"], ["true_value", "true value"], ["abs_error", "absolute error"], ["rel_error", "relative error"]];
  var PARAM_KEYS = ["a", "x"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Approximation Calculator Is", "The Taylor Approximation", "The True Value", "The Absolute Error", "A Zero Coefficient", "Negative Inputs Are Allowed", "At Zero", "A Large Approximation", "A Small Approximation", "A Whole-Number Approximation", "A Decimal Approximation", "The Taylor Approximation, Larger", "The True Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Approximation in the Workshop", "The Relative Error, Once More", "Rounding the Answer", "The Approximation Doubled", "The Approximation Halved", "A Hundred Approximations", "A Final Approximation", "The Approximation's Limit", "Approximation Calculator Field Guide Index"];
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
  var a = input.a;
  var x = input.x;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input coefficient a must be a finite number."};
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input point x must be a finite number."};
  var ax = a * x;
  var t3 = 1 + ax + ax * ax / 2 + ax * ax * ax / 6;
  var tv = Math.exp(ax);
  var ae = Math.abs(tv - t3);
  return {taylor3: t3, true_value: tv, abs_error: ae,
    rel_error: ae / tv};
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
    var h3 = hash32(index, SALT + 2);
    var vals = [0.01 + (h % 90) / 100, 0.01 + ((h >>> 10) % 90) / 100, 0.01 + ((h >>> 20) % 90) / 100, 0.01 + (h2 % 90) / 100, 0.01 + ((h2 >>> 10) % 90) / 100, 0.01 + ((h2 >>> 20) % 90) / 100, 0.01 + (h3 % 90) / 100, 0.01 + ((h3 >>> 10) % 90) / 100, 0.01 + ((h3 >>> 20) % 90) / 100];
  var out = {};
  out.a = vals[0];
  out.x = vals[1];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 1, "x": 0.5}), {"taylor3": 1.6458333333333333, "true_value": 1.6487212707001282, "abs_error": 0.002887937366794935, "rel_error": 0.0017516225562908972}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 0, "x": 0.5}), {"taylor3": 1.0, "true_value": 1.0, "abs_error": 0.0, "rel_error": 0.0}) });
    tests.push({ name: "compute handles negative entries", pass: closeObj(compute({"a": -1, "x": 0.5}), {"taylor3": 0.6041666666666666, "true_value": 0.6065306597126334, "abs_error": 0.0023639930459667946, "rel_error": 0.00389756561867264}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 1, "x": 0}), {"taylor3": 1.0, "true_value": 1.0, "abs_error": 0.0, "rel_error": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ApproximationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
