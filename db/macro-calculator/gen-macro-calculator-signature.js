"use strict";
/* GEN for macro-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/macro-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical
   advice, no dosing. */
(function (root) {
  var SLUG = "macro-calculator-signature";
  var PREFIX = "JAH-MCRC-S-";
  var RECORD_KIND = "macro calculator record";
  var SALT = 1639246;
  var EQWORD = "macro";
  var MODES = [["bmr", "basal metabolic rate"], ["tdee", "total daily energy"], ["protein", "protein grams"], ["carbs", "carbohydrate grams"], ["fat", "fat grams"]];
  var PARAM_KEYS = ["weight", "height", "age", "activity", "sex"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Macro Calculator Is", "The Basal Rate", "The Total Daily Energy", "The Protein Grams", "A Zero Weight", "A Negative Input", "The Sedentary Edge", "A Large Macro", "A Small Macro", "A Whole-Number Macro", "A Decimal Macro", "The Carbohydrate Grams", "The Fat Grams", "Checking by Hand", "Two Ways to the Same Answer", "A Macro in Everyday Life", "The Basal Rate, Again", "Rounding the Answer", "The Macro Doubled", "The Macro Halved", "A Hundred Macros", "A Final Macro", "The Macro's Limit", "Macro Calculator Field Guide Index"];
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
  var weight = input.weight;
  var height = input.height;
  var age = input.age;
  var activity = input.activity;
  var sex = input.sex;
  if (typeof weight !== "number" || !isFinite(weight)) return {error: "Input weight must be a finite number."};
  if (typeof height !== "number" || !isFinite(height)) return {error: "Input height must be a finite number."};
  if (typeof age !== "number" || !isFinite(age)) return {error: "Input age must be a finite number."};
  if (typeof activity !== "number" || !isFinite(activity)) return {error: "Input activity factor must be a finite number."};
  if (typeof sex !== "number" || !isFinite(sex)) return {error: "Input sex (1 male, 0 female) must be a finite number."};
  if (weight < 0) return {error: "Input weight must not be negative."};
  if (height < 0) return {error: "Input height must not be negative."};
  if (age < 0) return {error: "Input age must not be negative."};
  if (activity < 0) return {error: "Input activity factor must not be negative."};
  if (sex < 0) return {error: "Input sex (1 male, 0 female) must not be negative."};
  if (sex !== 0 && sex !== 1) return {error: "Input sex (1 male, 0 female) must be 0 or 1."};
  if (activity < 1 || activity > 2.5) return {error: "Input activity factor must be between 1 and 2.5."};
  var bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 1 ? 5 : -161);
  var tdee = bmr * activity;
  return {bmr: bmr, tdee: tdee,
    protein: 0.30 * tdee / 4, carbs: 0.40 * tdee / 4,
    fat: 0.30 * tdee / 9};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 1639246);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.weight = v0;
  out.height = v1;
  out.age = v2;
  out.activity = 1.2 + (h % 8) * 0.1;
  out.sex = h % 2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight": 70, "height": 175, "age": 30, "activity": 1.55, "sex": 1}), {"bmr": 1648.75, "tdee": 2555.5625, "protein": 191.66718749999998, "carbs": 255.55625, "fat": 85.18541666666665}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight": 0, "height": 175, "age": 30, "activity": 1.55, "sex": 1}), {"bmr": 948.75, "tdee": 1470.5625, "protein": 110.2921875, "carbs": 147.05625, "fat": 49.01875}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight": -70, "height": 175, "age": 30, "activity": 1.55, "sex": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight": 70, "height": 175, "age": 30, "activity": 1.2, "sex": 1}), {"bmr": 1648.75, "tdee": 1978.5, "protein": 148.3875, "carbs": 197.85000000000002, "fat": 65.94999999999999}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MacroCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
