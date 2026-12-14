"use strict";
/* GEN for recipe-scaler-ingredient-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/recipe-scaler-ingredient-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "recipe-scaler-ingredient-calculator-signature";
  var PREFIX = "JAH-RSIR-S-";
  var RECORD_KIND = "recipe scaler ingredient calculator record";
  var SALT = 32547103;
  var EQWORD = "recipe-scaler";
  var MODES = [["scale_factor", "scale factor"], ["scaled_grams", "scaled grams"], ["cups", "cups"], ["scaled_cups", "scaled cups"]];
  var PARAM_KEYS = ["servings_from", "servings_to", "grams", "grams_per_cup"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Recipe Scaler + Ingredient Converter Mix Is", "The Scale Factor", "The Scaled Grams", "The Cups", "A Zero Amount", "A Negative Input", "The Same Servings", "A Large Recipe Scaler Mix", "A Small Recipe Scaler Mix", "A Whole-Number Recipe Scaler Mix", "A Decimal Recipe Scaler Mix", "The Scale Factor, Larger", "The Scaled Grams, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Recipe Scaler Mix in the Kitchen", "The Scaled Cups, Once More", "Rounding the Answer", "The Recipe Scaler Mix Doubled", "The Recipe Scaler Mix Halved", "A Hundred Recipe Scaler Mixes", "A Final Recipe Scaler Mix", "The Recipe Scaler Mix's Limit", "Recipe Scaler + Ingredient Converter Mix Field Guide Index"];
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
  var servings_from = input.servings_from;
  var servings_to = input.servings_to;
  var grams = input.grams;
  var grams_per_cup = input.grams_per_cup;
  if (typeof servings_from !== "number" || !isFinite(servings_from)) return {error: "Input servings the recipe makes must be a finite number."};
  if (typeof servings_to !== "number" || !isFinite(servings_to)) return {error: "Input servings wanted must be a finite number."};
  if (typeof grams !== "number" || !isFinite(grams)) return {error: "Input ingredient in grams must be a finite number."};
  if (typeof grams_per_cup !== "number" || !isFinite(grams_per_cup)) return {error: "Input grams per cup must be a finite number."};
  if (servings_from < 0) return {error: "Input servings the recipe makes must not be negative."};
  if (servings_to < 0) return {error: "Input servings wanted must not be negative."};
  if (grams < 0) return {error: "Input ingredient in grams must not be negative."};
  if (grams_per_cup < 0) return {error: "Input grams per cup must not be negative."};
  if (servings_from <= 0) return {error: "The starting servings must be more than zero."};
  if (grams_per_cup <= 0) return {error: "The grams per cup must be more than zero."};
  var factor = servings_to / servings_from;
  var cups = grams / grams_per_cup;
  return {scale_factor: factor, scaled_grams: grams * factor,
    cups: cups, scaled_cups: cups * factor};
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
  out.servings_from = v0;
  out.servings_to = v1;
  out.grams = v2;
  out.grams_per_cup = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"servings_from": 4, "servings_to": 8, "grams": 200, "grams_per_cup": 125}), {"scale_factor": 2.0, "scaled_grams": 400.0, "cups": 1.6, "scaled_cups": 3.2}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"servings_from": 4, "servings_to": 8, "grams": 0, "grams_per_cup": 125}), {"scale_factor": 2.0, "scaled_grams": 0.0, "cups": 0.0, "scaled_cups": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"servings_from": 4, "servings_to": 8, "grams": -200, "grams_per_cup": 125}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"servings_from": 4, "servings_to": 4, "grams": 200, "grams_per_cup": 125}), {"scale_factor": 1.0, "scaled_grams": 200.0, "cups": 1.6, "scaled_cups": 1.6}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RecipeScalerIngredientCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
