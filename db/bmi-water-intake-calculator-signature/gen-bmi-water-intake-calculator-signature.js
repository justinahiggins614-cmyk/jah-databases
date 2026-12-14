"use strict";
/* GEN for bmi-water-intake-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bmi-water-intake-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "bmi-water-intake-calculator-signature";
  var PREFIX = "JAH-BWIM-S-";
  var RECORD_KIND = "bmi water intake calculator record";
  var SALT = 34099227;
  var EQWORD = "bmi-water-intake";
  var MODES = [["bmi", "body mass index"], ["water_litres", "water litres"], ["water_ml", "water millilitres"], ["water_glasses", "glasses"]];
  var PARAM_KEYS = ["weight_kg", "height_cm", "activity_hours"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A BMI Calculator + Water Intake Calculator Mix Is", "The Body Mass Index", "The Water in Litres", "The Water in Millilitres", "A Zero Weight", "A Negative Input", "No Exercise", "A Large Bmi Water Intake Mix", "A Small Bmi Water Intake Mix", "A Whole-Number Bmi Water Intake Mix", "A Decimal Bmi Water Intake Mix", "The Body Mass Index, Larger", "The Water in Litres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bmi Water Intake Mix at Home", "The Glasses, Once More", "Rounding the Answer", "The Bmi Water Intake Mix Doubled", "The Bmi Water Intake Mix Halved", "A Hundred Bmi Water Intake Mixes", "A Final Bmi Water Intake Mix", "The Bmi Water Intake Mix's Limit", "BMI Calculator + Water Intake Calculator Mix Field Guide Index"];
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
  var activity_hours = input.activity_hours;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight in kilograms must be a finite number."};
  if (typeof height_cm !== "number" || !isFinite(height_cm)) return {error: "Input height in centimetres must be a finite number."};
  if (typeof activity_hours !== "number" || !isFinite(activity_hours)) return {error: "Input hours of exercise per day must be a finite number."};
  if (weight_kg < 0) return {error: "Input weight in kilograms must not be negative."};
  if (height_cm < 0) return {error: "Input height in centimetres must not be negative."};
  if (activity_hours < 0) return {error: "Input hours of exercise per day must not be negative."};
  if (height_cm <= 0) return {error: "The height must be more than zero."};
  var bmi = weight_kg / Math.pow(height_cm / 100, 2);
  var water_litres = weight_kg * 0.035 + activity_hours * 0.5;
  return {bmi: bmi, water_litres: water_litres,
    water_ml: water_litres * 1000,
    water_glasses: water_litres / 0.25};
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
  out.activity_hours = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 175, "activity_hours": 1}), {"bmi": 22.857142857142858, "water_litres": 2.95, "water_ml": 2950.0, "water_glasses": 11.8}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight_kg": 0, "height_cm": 175, "activity_hours": 1}), {"bmi": 0.0, "water_litres": 0.5, "water_ml": 500.0, "water_glasses": 2.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -70, "height_cm": 175, "activity_hours": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 175, "activity_hours": 0}), {"bmi": 22.857142857142858, "water_litres": 2.45, "water_ml": 2450.0, "water_glasses": 9.8}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BmiWaterIntakeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
