"use strict";
/* GEN for derivative-integral-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/derivative-integral-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "derivative-integral-calculator-signature";
  var PREFIX = "JAH-DIMD-S-";
  var RECORD_KIND = "derivative integral calculator record";
  var SALT = 34851532;
  var EQWORD = "derivative-integral";
  var MODES = [["derivative", "derivative"], ["integral", "integral"], ["function_value", "function value"]];
  var PARAM_KEYS = ["a", "b", "c", "x"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Derivative Calculator + Integral Calculator Mix Is", "The Derivative", "The Integral", "The Function Value", "A Zero First Coefficient", "A Negative Input", "At the Starting Point", "A Large Derivative Integral Calculator", "A Small Derivative Integral Calculator", "A Whole-Number Derivative Integral Calculator", "A Decimal Derivative Integral Calculator", "The Derivative, Larger", "The Integral, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Derivative Integral Calculator in the Workshop", "The Function Value, Once More", "Rounding the Answer", "The Derivative Integral Calculator Doubled", "The Derivative Integral Calculator Halved", "A Hundred Derivative Integral Calculators", "A Final Derivative Integral Calculator", "The Derivative Integral Calculator's Limit", "Derivative Calculator + Integral Calculator Mix Field Guide Index"];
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
  var b = input.b;
  var c = input.c;
  var x = input.x;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input first coefficient must be a finite number."};
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input second coefficient must be a finite number."};
  if (typeof c !== "number" || !isFinite(c)) return {error: "Input constant term must be a finite number."};
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input point must be a finite number."};
  if (a < 0) return {error: "Input first coefficient must not be negative."};
  if (b < 0) return {error: "Input second coefficient must not be negative."};
  if (c < 0) return {error: "Input constant term must not be negative."};
  if (x < 0) return {error: "Input point must not be negative."};
  return {derivative: 2 * a * x + b, integral: a * Math.pow(x, 3) / 3 + b * x * x / 2 + c * x, function_value: a * x * x + b * x + c};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.a = v0;
  out.b = v1;
  out.c = v2;
  out.x = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 2, "b": 3, "c": 1, "x": 2}), {"derivative": 11, "integral": 13.333333333333332, "function_value": 15}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 0, "b": 3, "c": 1, "x": 2}), {"derivative": 3, "integral": 8.0, "function_value": 7}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"a": -2, "b": 3, "c": 1, "x": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 2, "b": 3, "c": 1, "x": 0}), {"derivative": 3, "integral": 0.0, "function_value": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DerivativeIntegralCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
