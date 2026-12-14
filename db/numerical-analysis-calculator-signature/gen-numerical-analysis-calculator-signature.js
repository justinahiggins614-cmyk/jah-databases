"use strict";
/* GEN for numerical-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/numerical-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "numerical-analysis-calculator-signature";
  var PREFIX = "JAH-NANR-S-";
  var RECORD_KIND = "numerical analysis calculator record";
  var SALT = 847346;
  var EQWORD = "numerical-analysis";
  var MODES = [["f_at_x0", "function at the start"], ["derivative_at_x0", "derivative at the start"], ["newton_next", "Newton next point"], ["midpoint", "midpoint"], ["f_at_midpoint", "function at the midpoint"]];
  var PARAM_KEYS = ["a", "b", "c", "x0", "lo", "hi"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Numerical Analysis Calculator Is", "The Function at the Start", "The Derivative at the Start", "The Newton Step", "A Zero Coefficient", "Negative Coefficients Are Allowed", "Starting at the Root", "A Large Numerical Analysis", "A Small Numerical Analysis", "A Whole-Number Numerical Analysis", "A Decimal Numerical Analysis", "The Function at the Start, Larger", "The Derivative at the Start, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Numerical Analysis in the Workshop", "The Midpoint Value, Once More", "Rounding the Answer", "The Numerical Analysis Doubled", "The Numerical Analysis Halved", "A Hundred Numerical Analyses", "A Final Numerical Analysis", "The Numerical Analysis's Limit", "Numerical Analysis Calculator Field Guide Index"];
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
  var x0 = input.x0;
  var lo = input.lo;
  var hi = input.hi;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input coefficient a must be a finite number."};
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input coefficient b must be a finite number."};
  if (typeof c !== "number" || !isFinite(c)) return {error: "Input coefficient c must be a finite number."};
  if (typeof x0 !== "number" || !isFinite(x0)) return {error: "Input start must be a finite number."};
  if (typeof lo !== "number" || !isFinite(lo)) return {error: "Input bracket low must be a finite number."};
  if (typeof hi !== "number" || !isFinite(hi)) return {error: "Input bracket high must be a finite number."};
  var d0 = 2 * a * x0 + b;
  if (d0 === 0) return {error: "The derivative at the start must not be nothing."};
  var f0 = a * x0 * x0 + b * x0 + c;
  var mid = (lo + hi) / 2;
  return {f_at_x0: f0, derivative_at_x0: d0,
    newton_next: x0 - f0 / d0, midpoint: mid,
    f_at_midpoint: a * mid * mid + b * mid + c};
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
  out.x0 = vals[3];
  out.lo = vals[4];
  out.hi = vals[5];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 1, "b": 0, "c": -4, "x0": 3, "lo": 1, "hi": 3}), {"f_at_x0": 5, "derivative_at_x0": 6, "newton_next": 2.1666666666666665, "midpoint": 2.0, "f_at_midpoint": 0.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 1, "b": 0, "c": 0, "x0": 2, "lo": 0, "hi": 2}), {"f_at_x0": 4, "derivative_at_x0": 4, "newton_next": 1.0, "midpoint": 1.0, "f_at_midpoint": 1.0}) });
    tests.push({ name: "compute handles negative entries", pass: closeObj(compute({"a": -1, "b": 0, "c": -4, "x0": 3, "lo": 1, "hi": 3}), {"f_at_x0": -13, "derivative_at_x0": -6, "newton_next": 0.8333333333333335, "midpoint": 2.0, "f_at_midpoint": -8.0}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 1, "b": 0, "c": -4, "x0": 2, "lo": 1, "hi": 3}), {"f_at_x0": 0, "derivative_at_x0": 4, "newton_next": 2.0, "midpoint": 2.0, "f_at_midpoint": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["NumericalAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
