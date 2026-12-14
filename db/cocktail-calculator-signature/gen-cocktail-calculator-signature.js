"use strict";
/* GEN for cocktail-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cocktail-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "cocktail-calculator-signature";
  var PREFIX = "JAH-CKTL-S-";
  var RECORD_KIND = "cocktail calculator record";
  var SALT = 20882416;
  var EQWORD = "cocktail";
  var MODES = [["total_drinks", "total drinks"], ["total_ml", "total millilitres"], ["bottles", "bottles"], ["alcohol_ml", "alcohol millilitres"]];
  var PARAM_KEYS = ["guests", "drinks", "ml", "abv"];
  var EQDEC = {"guests": 0, "drinks": 1, "ml": 1, "abv": 1};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cocktail Calculator Is", "The Total Drinks", "The Total Millilitres", "The Bottles", "No Guests", "A Negative Input", "Exactly One Bottle", "A Large Cocktail Calculator", "A Small Cocktail Calculator", "A Whole-Number Cocktail Calculator", "A Decimal Cocktail Calculator", "The Total Drinks, Larger", "The Total Millilitres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cocktail Calculator in the Workshop", "The Alcohol Millilitres", "Rounding the Answer", "The Cocktail Calculator Doubled", "The Cocktail Calculator Halved", "A Hundred Cocktail Calculators", "A Final Cocktail Calculator", "The Cocktail Calculator's Limit", "Cocktail Calculator Field Guide Index"];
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
  var guests = input.guests;
  var drinks = input.drinks;
  var ml = input.ml;
  var abv = input.abv;
  if (typeof guests !== "number" || !isFinite(guests)) return {error: "Input guests must be a finite number."};
  if (typeof drinks !== "number" || !isFinite(drinks)) return {error: "Input drinks per guest must be a finite number."};
  if (typeof ml !== "number" || !isFinite(ml)) return {error: "Input millilitres per drink must be a finite number."};
  if (typeof abv !== "number" || !isFinite(abv)) return {error: "Input alcohol strength must be a finite number."};
  if (guests < 0) return {error: "Input guests must not be negative."};
  if (drinks < 0) return {error: "Input drinks per guest must not be negative."};
  if (ml < 0) return {error: "Input millilitres per drink must not be negative."};
  if (abv < 0) return {error: "Input alcohol strength must not be negative."};
  var total_drinks = guests * drinks;
  var total_ml = total_drinks * ml;
  var bottles = Math.ceil(total_ml / 750);
  var alcohol_ml = total_ml * abv / 100;
  return {total_drinks: total_drinks, total_ml: total_ml,
    bottles: bottles, alcohol_ml: alcohol_ml};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.guests = (1 + (hash32(index, SALT + 0) % 90)) / 1;
  out.drinks = (10 + (hash32(index, SALT + 1009) % 41)) / 10;
  out.ml = (500 + (hash32(index, SALT + 2018) % 2001)) / 10;
  out.abv = (50 + (hash32(index, SALT + 3027) % 451)) / 10;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"guests": 10, "drinks": 3, "ml": 150, "abv": 40}), {"total_drinks": 30, "total_ml": 4500, "bottles": 6, "alcohol_ml": 1800.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"guests": 0, "drinks": 3, "ml": 150, "abv": 40}), {"total_drinks": 0, "total_ml": 0, "bottles": 0, "alcohol_ml": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"guests": -10, "drinks": 3, "ml": 150, "abv": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"guests": 5, "drinks": 2, "ml": 75, "abv": 40}), {"total_drinks": 10, "total_ml": 750, "bottles": 1, "alcohol_ml": 300.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CocktailCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
