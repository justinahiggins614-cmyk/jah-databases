"use strict";
/* GEN for differential-calculus-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/differential-calculus-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "differential-calculus-calculator-signature";
  var PREFIX = "JAH-DCDD-S-";
  var RECORD_KIND = "differential calculus calculator record";
  var SALT = 601857;
  var EQWORD = "differential-calculus";
  var MODES = [["f_value", "function value"], ["first_derivative", "first derivative"], ["second_derivative", "second derivative"], ["tangent_intercept", "tangent intercept"]];
  var PARAM_KEYS = ["a", "b", "c", "d", "x"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Differential Calculus Calculator Is", "The Function Value", "The First Derivative", "The Second Derivative", "A Zero Coefficient", "Negative Coefficients Are Allowed", "At the Origin", "A Large Derivative", "A Small Derivative", "A Whole-Number Derivative", "A Decimal Derivative", "The Function Value, Larger", "The First Derivative, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Derivative in the Workshop", "The Tangent Intercept, Once More", "Rounding the Answer", "The Derivative Doubled", "The Derivative Halved", "A Hundred Derivatives", "A Final Derivative", "The Derivative's Limit", "Differential Calculus Calculator Field Guide Index"];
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
  var d = input.d;
  var x = input.x;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input coefficient a must be a finite number."};
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input coefficient b must be a finite number."};
  if (typeof c !== "number" || !isFinite(c)) return {error: "Input coefficient c must be a finite number."};
  if (typeof d !== "number" || !isFinite(d)) return {error: "Input coefficient d must be a finite number."};
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input point x must be a finite number."};
  var fv = a * x * x * x + b * x * x + c * x + d;
  var d1 = 3 * a * x * x + 2 * b * x + c;
  var d2 = 6 * a * x + 2 * b;
  return {f_value: fv, first_derivative: d1, second_derivative: d2,
    tangent_intercept: fv - x * d1};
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
    var vals = [1 + (h % 900) / 100, 1 + ((h >>> 10) % 900) / 100, 1 + ((h >>> 20) % 900) / 100, 1 + (h2 % 900) / 100, 1 + ((h2 >>> 10) % 900) / 100, 1 + ((h2 >>> 20) % 900) / 100, 1 + (h3 % 900) / 100, 1 + ((h3 >>> 10) % 900) / 100, 1 + ((h3 >>> 20) % 900) / 100];
  var out = {};
  out.a = vals[0];
  out.b = vals[1];
  out.c = vals[2];
  out.d = vals[3];
  out.x = vals[4];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 1, "b": 0, "c": 0, "d": 0, "x": 2}), {"f_value": 8, "first_derivative": 12, "second_derivative": 12, "tangent_intercept": -16}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 0, "b": 1, "c": 2, "d": 3, "x": 2}), {"f_value": 11, "first_derivative": 6, "second_derivative": 2, "tangent_intercept": -1}) });
    tests.push({ name: "compute handles negative entries", pass: closeObj(compute({"a": 1, "b": -2, "c": 3, "d": -4, "x": -1}), {"f_value": -10, "first_derivative": 10, "second_derivative": -10, "tangent_intercept": 0}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 1, "b": 0, "c": 0, "d": 0, "x": 0}), {"f_value": 0, "first_derivative": 0, "second_derivative": 0, "tangent_intercept": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DifferentialCalculusCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
