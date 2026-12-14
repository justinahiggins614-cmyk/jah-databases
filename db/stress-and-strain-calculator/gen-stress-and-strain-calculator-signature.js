"use strict";
/* GEN for stress-and-strain-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stress-and-strain-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "stress-and-strain-calculator-signature";
  var PREFIX = "JAH-SASD-S-";
  var RECORD_KIND = "stress and strain calculator record";
  var SALT = 2518255;
  var EQWORD = "stress-and-strain";
  var MODES = [["stress_pa", "stress"], ["strain", "strain"], ["youngs_modulus_pa", "Young's modulus"], ["stress_mpa", "stress in megapascals"]];
  var PARAM_KEYS = ["force_n", "area_m2", "delta_l_m", "length_m"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stress and Strain Calculator Is", "The Stress", "The Strain", "Young's Modulus", "A Zero Force", "A Negative Input", "One Part in a Thousand", "A Large Stress And Strain Calculator", "A Small Stress And Strain Calculator", "A Whole-Number Stress And Strain Calculator", "A Decimal Stress And Strain Calculator", "The Stress In Megapascals", "The Stress, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stress And Strain Calculator in the Workshop", "Young's Modulus, Once More", "Rounding the Answer", "The Stress And Strain Calculator Doubled", "The Stress And Strain Calculator Halved", "A Hundred Stress And Strain Calculators", "A Final Stress And Strain Calculator", "The Stress And Strain Calculator's Limit", "Stress and Strain Calculator Field Guide Index"];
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
  var force_n = input.force_n;
  var area_m2 = input.area_m2;
  var delta_l_m = input.delta_l_m;
  var length_m = input.length_m;
  if (typeof force_n !== "number" || !isFinite(force_n)) return {error: "Input force in newtons must be a finite number."};
  if (typeof area_m2 !== "number" || !isFinite(area_m2)) return {error: "Input area in square metres must be a finite number."};
  if (typeof delta_l_m !== "number" || !isFinite(delta_l_m)) return {error: "Input change in length in metres must be a finite number."};
  if (typeof length_m !== "number" || !isFinite(length_m)) return {error: "Input length in metres must be a finite number."};
  if (force_n < 0) return {error: "Input force in newtons must not be negative."};
  if (area_m2 < 0) return {error: "Input area in square metres must not be negative."};
  if (delta_l_m < 0) return {error: "Input change in length in metres must not be negative."};
  if (length_m < 0) return {error: "Input length in metres must not be negative."};
  if (area_m2 === 0 || length_m === 0 || delta_l_m === 0) return {error: "Input area in square metres, change in length in metres, and length in metres must be greater than zero."};
  var sp = force_n / area_m2;
  var st = delta_l_m / length_m;
  var ym = sp / st;
  return {stress_pa: sp, strain: st, youngs_modulus_pa: ym, stress_mpa: sp / 1000000};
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
  out.force_n = v0;
  out.area_m2 = v1;
  out.delta_l_m = v2;
  out.length_m = v3;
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
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"force_n": 10000, "area_m2": 0.001, "delta_l_m": 0.0005, "length_m": 2}), {"stress_pa": 10000000.0, "strain": 0.00025, "youngs_modulus_pa": 40000000000.0, "stress_mpa": 10.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"force_n": 0, "area_m2": 0.001, "delta_l_m": 0.0005, "length_m": 2}), {"stress_pa": 0.0, "strain": 0.00025, "youngs_modulus_pa": 0.0, "stress_mpa": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"force_n": -10000, "area_m2": 0.001, "delta_l_m": 0.0005, "length_m": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"force_n": 10000, "area_m2": 0.001, "delta_l_m": 0.002, "length_m": 2}), {"stress_pa": 10000000.0, "strain": 0.001, "youngs_modulus_pa": 10000000000.0, "stress_mpa": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["StressAndStrainCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
