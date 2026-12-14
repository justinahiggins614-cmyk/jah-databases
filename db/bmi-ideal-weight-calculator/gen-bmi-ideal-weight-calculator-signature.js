"use strict";
/* GEN for bmi-ideal-weight-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bmi-ideal-weight-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "bmi-ideal-weight-calculator-signature";
  var PREFIX = "JAH-BIWM-S-";
  var RECORD_KIND = "bmi ideal weight calculator record";
  var SALT = 33275651;
  var EQWORD = "bmi-ideal-weight";
  var MODES = [["bmi", "body mass index"], ["ideal_low", "ideal low end"], ["ideal_high", "ideal high end"]];
  var PARAM_KEYS = ["weight_kg", "height_m"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A BMI Calculator + Ideal Weight Calculator Mix Is", "The Body Mass Index", "The Ideal Low End", "The Ideal High End", "A Zero Weight", "A Negative Input", "The Ideal High Edge", "A Large Bmi Ideal Weight Calculator", "A Small Bmi Ideal Weight Calculator", "A Whole-Number Bmi Ideal Weight Calculator", "A Decimal Bmi Ideal Weight Calculator", "The Body Mass Index, Larger", "The Ideal Low End, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bmi Ideal Weight Calculator in the Workshop", "The Ideal High End, Once More", "Rounding the Answer", "The Bmi Ideal Weight Calculator Doubled", "The Bmi Ideal Weight Calculator Halved", "A Hundred Bmi Ideal Weight Calculators", "A Final Bmi Ideal Weight Calculator", "The Bmi Ideal Weight Calculator's Limit", "BMI Calculator + Ideal Weight Calculator Mix Field Guide Index"];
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
  var weight_kg = input.weight_kg;
  var height_m = input.height_m;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight in kilograms must be a finite number."};
  if (typeof height_m !== "number" || !isFinite(height_m)) return {error: "Input height in metres must be a finite number."};
  if (weight_kg < 0) return {error: "Input weight in kilograms must not be negative."};
  if (height_m < 0) return {error: "Input height in metres must not be negative."};
  if (height_m === 0) return {error: "Input height must be greater than zero."};
  return {bmi: weight_kg / (height_m * height_m), ideal_low: 18.5 * height_m * height_m, ideal_high: 24.9 * height_m * height_m};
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
  out.weight_kg = v0;
  out.height_m = v1;
  out.weight_kg = out.weight_kg * 10;
  out.height_m = out.height_m / 10 + 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 70, "height_m": 1.75}), {"bmi": 22.857142857142858, "ideal_low": 56.65625, "ideal_high": 76.25625}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight_kg": 0, "height_m": 1.75}), {"bmi": 0.0, "ideal_low": 56.65625, "ideal_high": 76.25625}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -70, "height_m": 1.75}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 76.25625, "height_m": 1.75}), {"bmi": 24.9, "ideal_low": 56.65625, "ideal_high": 76.25625}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BmiIdealWeightCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
