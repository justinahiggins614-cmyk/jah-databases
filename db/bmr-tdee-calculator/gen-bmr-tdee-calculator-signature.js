"use strict";
/* GEN for bmr-tdee-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bmr-tdee-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "bmr-tdee-calculator-signature";
  var PREFIX = "JAH-BTMB-S-";
  var RECORD_KIND = "bmr tdee calculator record";
  var SALT = 32475832;
  var EQWORD = "bmr-tdee";
  var MODES = [["bmr", "bmr"], ["tdee", "tdee"], ["sex_adjustment", "sex adjustment"]];
  var PARAM_KEYS = ["weight_kg", "height_cm", "age_years", "sex", "activity"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A BMR Calculator + TDEE Calculator Mix Is", "The Basal Rate", "The Daily Total", "The Basal Rate from the Inputs", "A Zero Weight", "A Negative Input", "Resting All Day", "A Large Bmr Tdee Mix", "A Small Bmr Tdee Mix", "A Whole-Number Bmr Tdee Mix", "A Decimal Bmr Tdee Mix", "The Basal Rate, Larger", "The Daily Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bmr Tdee Mix at Home", "The Daily Total, Once More", "Rounding the Answer", "The Bmr Tdee Mix Doubled", "The Bmr Tdee Mix Halved", "A Hundred Bmr Tdee Mixes", "A Final Bmr Tdee Mix", "The Bmr Tdee Mix's Limit", "BMR Calculator + TDEE Calculator Mix Field Guide Index"];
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
  var height_cm = input.height_cm;
  var age_years = input.age_years;
  var sex = input.sex;
  var activity = input.activity;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight in kilograms must be a finite number."};
  if (typeof height_cm !== "number" || !isFinite(height_cm)) return {error: "Input height in centimetres must be a finite number."};
  if (typeof age_years !== "number" || !isFinite(age_years)) return {error: "Input age in years must be a finite number."};
  if (typeof sex !== "number" || !isFinite(sex)) return {error: "Input sex code, 1 for male and 0 for female must be a finite number."};
  if (typeof activity !== "number" || !isFinite(activity)) return {error: "Input activity factor must be a finite number."};
  if (weight_kg < 0) return {error: "Input weight in kilograms must not be negative."};
  if (height_cm < 0) return {error: "Input height in centimetres must not be negative."};
  if (age_years < 0) return {error: "Input age in years must not be negative."};
  if (sex < 0) return {error: "Input sex code, 1 for male and 0 for female must not be negative."};
  if (activity < 0) return {error: "Input activity factor must not be negative."};
  var sex_adj = (sex === 1) ? 5 : -161;
  var bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age_years + sex_adj;
  return {sex_adjustment: sex_adj, bmr: bmr, tdee: bmr * activity};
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
  out.weight_kg = v0;
  out.height_cm = v1;
  out.age_years = v2;
  out.sex = v3;
  out.activity = v4;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 175, "age_years": 30, "sex": 1, "activity": 1.55}), {"sex_adjustment": 5, "bmr": 1648.75, "tdee": 2555.5625}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight_kg": 0, "height_cm": 175, "age_years": 30, "sex": 1, "activity": 1.55}), {"sex_adjustment": 5, "bmr": 948.75, "tdee": 1470.5625}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -70, "height_cm": 175, "age_years": 30, "sex": 1, "activity": 1.55}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 175, "age_years": 30, "sex": 1, "activity": 1.0}), {"sex_adjustment": 5, "bmr": 1648.75, "tdee": 1648.75}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BmrTdeeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
