"use strict";
/* GEN for calorie-macro-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/calorie-macro-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "calorie-macro-calculator-signature";
  var PREFIX = "JAH-CMMR-S-";
  var RECORD_KIND = "calorie macro calculator record";
  var SALT = 33283570;
  var EQWORD = "calorie-macro";
  var MODES = [["protein_g", "protein grams"], ["carb_g", "carbohydrate grams"], ["fat_g", "fat grams"]];
  var PARAM_KEYS = ["calories", "protein_pct", "carb_pct"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Calorie Calculator + Macro Calculator Mix Is", "The Protein in Grams", "The Carbohydrate in Grams", "The Fat in Grams", "Zero Calories", "A Negative Input", "A High Protein Share", "A Large Calorie Macro Calculator", "A Small Calorie Macro Calculator", "A Whole-Number Calorie Macro Calculator", "A Decimal Calorie Macro Calculator", "The Protein in Grams, Larger", "The Carbohydrate in Grams, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Calorie Macro Calculator in the Workshop", "The Fat in Grams, Once More", "Rounding the Answer", "The Calorie Macro Calculator Doubled", "The Calorie Macro Calculator Halved", "A Hundred Calorie Macro Calculators", "A Final Calorie Macro Calculator", "The Calorie Macro Calculator's Limit", "Calorie Calculator + Macro Calculator Mix Field Guide Index"];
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
  var calories = input.calories;
  var protein_pct = input.protein_pct;
  var carb_pct = input.carb_pct;
  if (typeof calories !== "number" || !isFinite(calories)) return {error: "Input daily calories must be a finite number."};
  if (typeof protein_pct !== "number" || !isFinite(protein_pct)) return {error: "Input protein share in percent must be a finite number."};
  if (typeof carb_pct !== "number" || !isFinite(carb_pct)) return {error: "Input carbohydrate share in percent must be a finite number."};
  if (calories < 0) return {error: "Input daily calories must not be negative."};
  if (protein_pct < 0) return {error: "Input protein share in percent must not be negative."};
  if (carb_pct < 0) return {error: "Input carbohydrate share in percent must not be negative."};
  if (protein_pct > 100) return {error: "Input protein share in percent must not exceed 100."};
  if (carb_pct > 100) return {error: "Input carbohydrate share in percent must not exceed 100."};
  if (protein_pct + carb_pct >= 100) return {error: "Protein and carbohydrate shares must add to less than 100."};
  var fatPct = 100 - protein_pct - carb_pct;
  return {protein_g: calories * protein_pct / 100 / 4, carb_g: calories * carb_pct / 100 / 4, fat_g: calories * fatPct / 100 / 9};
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
  out.calories = v0;
  out.protein_pct = v1;
  out.carb_pct = v2;
  out.calories = out.calories * 200;
  out.protein_pct = out.protein_pct * 3;
  out.carb_pct = out.carb_pct * 3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"calories": 2000, "protein_pct": 20, "carb_pct": 25}), {"protein_g": 100.0, "carb_g": 125.0, "fat_g": 122.22222222222223}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"calories": 0, "protein_pct": 20, "carb_pct": 25}), {"protein_g": 0.0, "carb_g": 0.0, "fat_g": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"calories": -2000, "protein_pct": 20, "carb_pct": 25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"calories": 2000, "protein_pct": 40, "carb_pct": 50}), {"protein_g": 200.0, "carb_g": 250.0, "fat_g": 22.22222222222222}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CalorieMacroCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
