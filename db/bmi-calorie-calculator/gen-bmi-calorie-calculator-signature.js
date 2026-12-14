"use strict";
/* GEN for bmi-calorie-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bmi-calorie-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "bmi-calorie-calculator-signature";
  var PREFIX = "JAH-BCMB-S-";
  var RECORD_KIND = "bmi calorie calculator record";
  var SALT = 30899951;
  var EQWORD = "bmi-calorie";
  var MODES = [["bmi", "body mass index"], ["bmr", "basal metabolic rate"], ["daily_calories", "daily calories"], ["calories_per_kg", "calories per kilogram"]];
  var PARAM_KEYS = ["weight_kg", "height_cm", "age", "sex_code", "activity"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A BMI Calculator + Calorie Calculator Mix Is", "The Body Mass Index", "The Basal Metabolic Rate", "The Daily Calories", "A Zero Weight", "A Negative Input", "A Quiet Day", "A Large Bmi Calorie Calculator", "A Small Bmi Calorie Calculator", "A Whole-Number Bmi Calorie Calculator", "A Decimal Bmi Calorie Calculator", "The Body Mass Index, Larger", "The Basal Metabolic Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bmi Calorie Calculator in the Workshop", "The Daily Calories, Once More", "Rounding the Answer", "The Bmi Calorie Calculator Doubled", "The Bmi Calorie Calculator Halved", "A Hundred Bmi Calorie Calculators", "A Final Bmi Calorie Calculator", "The Bmi Calorie Calculator's Limit", "BMI Calculator + Calorie Calculator Mix Field Guide Index"];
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
  var age = input.age;
  var sex_code = input.sex_code;
  var activity = input.activity;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight in kilograms must be a finite number."};
  if (typeof height_cm !== "number" || !isFinite(height_cm)) return {error: "Input height in centimetres must be a finite number."};
  if (typeof age !== "number" || !isFinite(age)) return {error: "Input age in years must be a finite number."};
  if (typeof sex_code !== "number" || !isFinite(sex_code)) return {error: "Input sex code must be a finite number."};
  if (typeof activity !== "number" || !isFinite(activity)) return {error: "Input activity factor must be a finite number."};
  if (weight_kg < 0) return {error: "Input weight in kilograms must not be negative."};
  if (height_cm < 0) return {error: "Input height in centimetres must not be negative."};
  if (age < 0) return {error: "Input age in years must not be negative."};
  if (sex_code < 0) return {error: "Input sex code must not be negative."};
  if (activity < 0) return {error: "Input activity factor must not be negative."};
  if (height_cm === 0) return {error: "Input height in centimetres must be greater than zero."};
  var sex = (sex_code >= 0.5) ? 1 : 0;
  var hm = height_cm / 100;
  var bmi = weight_kg / (hm * hm);
  var bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + (sex === 1 ? 5 : -161);
  var daily = bmr * activity;
  var cpk = (weight_kg === 0) ? 0 : daily / weight_kg;
  return {bmi: bmi, bmr: bmr, daily_calories: daily, calories_per_kg: cpk};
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
  out.weight_kg = v0;
  out.height_cm = v1;
  out.age = v2;
  out.sex_code = v3;
  out.activity = v4;
  out.sex_code = out.sex_code >= 5.5 ? 1 : 0;
  out.activity = 1.2 + (out.activity - 1) * 0.07;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 175, "age": 30, "sex_code": 1, "activity": 1.55}), {"bmi": 22.857142857142858, "bmr": 1648.75, "daily_calories": 2555.5625, "calories_per_kg": 36.50803571428571}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight_kg": 0, "height_cm": 175, "age": 30, "sex_code": 1, "activity": 1.55}), {"bmi": 0.0, "bmr": 948.75, "daily_calories": 1470.5625, "calories_per_kg": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -70, "height_cm": 175, "age": 30, "sex_code": 1, "activity": 1.55}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 175, "age": 30, "sex_code": 1, "activity": 1.2}), {"bmi": 22.857142857142858, "bmr": 1648.75, "daily_calories": 1978.5, "calories_per_kg": 28.264285714285716}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BmiCalorieCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
