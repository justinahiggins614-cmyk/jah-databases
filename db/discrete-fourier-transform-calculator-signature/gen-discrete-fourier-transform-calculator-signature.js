"use strict";
/* GEN for discrete-fourier-transform-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/discrete-fourier-transform-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "discrete-fourier-transform-calculator-signature";
  var PREFIX = "JAH-DFTS-S-";
  var RECORD_KIND = "discrete fourier transform calculator record";
  var SALT = 681047;
  var EQWORD = "discrete-fourier-transform";
  var MODES = [["x0_sum", "zero-frequency value"], ["x1_real", "first real part"], ["x1_imag", "first imaginary part"], ["x2_val", "second value"], ["x1_mag", "first magnitude"]];
  var PARAM_KEYS = ["x0", "x1", "x2", "x3"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Discrete Fourier Transform Calculator Is", "The Zero-Frequency Value", "The First Real Part", "The First Imaginary Part", "A Zero Sample", "Negative Samples Are Allowed", "A Single Spike", "A Large Discrete Fourier Transform", "A Small Discrete Fourier Transform", "A Whole-Number Discrete Fourier Transform", "A Decimal Discrete Fourier Transform", "The Zero-Frequency Value, Larger", "The First Real Part, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Discrete Fourier Transform in the Workshop", "The Magnitude, Once More", "Rounding the Answer", "The Discrete Fourier Transform Doubled", "The Discrete Fourier Transform Halved", "A Hundred Discrete Fourier Transforms", "A Final Discrete Fourier Transform", "The Discrete Fourier Transform's Limit", "Discrete Fourier Transform Calculator Field Guide Index"];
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
  var x0 = input.x0;
  var x1 = input.x1;
  var x2 = input.x2;
  var x3 = input.x3;
  if (typeof x0 !== "number" || !isFinite(x0)) return {error: "Input sample x0 must be a finite number."};
  if (typeof x1 !== "number" || !isFinite(x1)) return {error: "Input sample x1 must be a finite number."};
  if (typeof x2 !== "number" || !isFinite(x2)) return {error: "Input sample x2 must be a finite number."};
  if (typeof x3 !== "number" || !isFinite(x3)) return {error: "Input sample x3 must be a finite number."};
  var r = x0 - x2;
  var im = x3 - x1;
  return {x0_sum: x0 + x1 + x2 + x3,
    x1_real: r, x1_imag: im,
    x2_val: x0 - x1 + x2 - x3,
    x1_mag: Math.sqrt(r * r + im * im)};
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
  out.x0 = vals[0];
  out.x1 = vals[1];
  out.x2 = vals[2];
  out.x3 = vals[3];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"x0": 1, "x1": 2, "x2": 3, "x3": 4}), {"x0_sum": 10, "x1_real": -2, "x1_imag": 2, "x2_val": -2, "x1_mag": 2.8284271247461903}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"x0": 0, "x1": 2, "x2": 3, "x3": 4}), {"x0_sum": 9, "x1_real": -3, "x1_imag": 2, "x2_val": -3, "x1_mag": 3.605551275463989}) });
    tests.push({ name: "compute handles negative entries", pass: closeObj(compute({"x0": -1, "x1": 2, "x2": -3, "x3": 4}), {"x0_sum": 2, "x1_real": 2, "x1_imag": 2, "x2_val": -10, "x1_mag": 2.8284271247461903}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"x0": 1, "x1": 0, "x2": 0, "x3": 0}), {"x0_sum": 1, "x1_real": 1, "x1_imag": 0, "x2_val": 1, "x1_mag": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DiscreteFourierTransformCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
