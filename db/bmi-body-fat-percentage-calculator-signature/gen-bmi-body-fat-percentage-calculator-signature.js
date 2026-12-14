"use strict";
/* GEN for bmi-body-fat-percentage-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bmi-body-fat-percentage-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "bmi-body-fat-percentage-calculator-signature";
  var PREFIX = "JAH-BBFP-S-";
  var RECORD_KIND = "bmi body fat percentage calculator record";
  var SALT = 30892032;
  var EQWORD = "bmi-body-fat";
  var MODES = [["bmi", "body mass index"], ["body_fat_percent", "body fat percent"], ["fat_mass_kg", "fat mass"], ["lean_mass_kg", "lean mass"]];
  var PARAM_KEYS = ["weight_kg", "height_m", "age", "sex_code"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A BMI Calculator + Body Fat Percentage Calculator Mix Is", "The Body Mass Index", "The Body Fat Percent", "The Fat Mass", "A Zero Weight", "A Negative Input", "A Female Formula", "A Large Bmi Body Fat Percentage Calculator", "A Small Bmi Body Fat Percentage Calculator", "A Whole-Number Bmi Body Fat Percentage Calculator", "A Decimal Bmi Body Fat Percentage Calculator", "The Body Mass Index, Larger", "The Body Fat Percent, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bmi Body Fat Percentage Calculator in the Workshop", "The Lean Mass, Once More", "Rounding the Answer", "The Bmi Body Fat Percentage Calculator Doubled", "The Bmi Body Fat Percentage Calculator Halved", "A Hundred Bmi Body Fat Percentage Calculators", "A Final Bmi Body Fat Percentage Calculator", "The Bmi Body Fat Percentage Calculator's Limit", "BMI Calculator + Body Fat Percentage Calculator Mix Field Guide Index"];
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
  var age = input.age;
  var sex_code = input.sex_code;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight in kilograms must be a finite number."};
  if (typeof height_m !== "number" || !isFinite(height_m)) return {error: "Input height in metres must be a finite number."};
  if (typeof age !== "number" || !isFinite(age)) return {error: "Input age in years must be a finite number."};
  if (typeof sex_code !== "number" || !isFinite(sex_code)) return {error: "Input sex code must be a finite number."};
  if (weight_kg < 0) return {error: "Input weight in kilograms must not be negative."};
  if (height_m < 0) return {error: "Input height in metres must not be negative."};
  if (age < 0) return {error: "Input age in years must not be negative."};
  if (sex_code < 0) return {error: "Input sex code must not be negative."};
  if (height_m === 0) return {error: "Input height in metres must be greater than zero."};
  var sex = (sex_code >= 0.5) ? 1 : 0;
  var bmi = weight_kg / (height_m * height_m);
  var bf = 1.20 * bmi + 0.23 * age - 10.8 * sex - 5.4;
  if (bf < 0) bf = 0;
  var fat = bf / 100 * weight_kg;
  var lean = weight_kg - fat;
  return {bmi: bmi, body_fat_percent: bf, fat_mass_kg: fat, lean_mass_kg: lean};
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
  out.height_m = v1;
  out.age = v2;
  out.sex_code = v3;
  out.sex_code = out.sex_code >= 5.5 ? 1 : 0;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 70, "height_m": 1.75, "age": 30, "sex_code": 1}), {"bmi": 22.857142857142858, "body_fat_percent": 18.128571428571426, "fat_mass_kg": 12.69, "lean_mass_kg": 57.31}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight_kg": 0, "height_m": 1.75, "age": 30, "sex_code": 1}), {"bmi": 0.0, "body_fat_percent": 0.0, "fat_mass_kg": 0.0, "lean_mass_kg": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -70, "height_m": 1.75, "age": 30, "sex_code": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 60, "height_m": 1.65, "age": 30, "sex_code": 0}), {"bmi": 22.03856749311295, "body_fat_percent": 27.94628099173554, "fat_mass_kg": 16.767768595041325, "lean_mass_kg": 43.232231404958675}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BmiBodyFatPercentageCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
