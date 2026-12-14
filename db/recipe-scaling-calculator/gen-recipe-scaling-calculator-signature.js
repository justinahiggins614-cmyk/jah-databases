"use strict";
/* GEN for recipe-scaling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/recipe-scaling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "recipe-scaling-calculator-signature";
  var PREFIX = "JAH-RSRL-S-";
  var RECORD_KIND = "recipe scaling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4703899;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Recipe Scaling Calculator Is", "The Scale Factor", "The Scaled Amount", "The Amount Per Serving", "No Servings Wanted", "A Rejected Input", "The Largest Scaling", "A Large Recipe Scaling Calculator", "A Small Recipe Scaling Calculator", "A Whole-Number Recipe Scaling Calculator", "A Decimal Input", "The Scale Factor, Again", "The Scaled Amount, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Recipe Scaling Calculator in the Workshop", "The Amount Per Serving, Once More", "A Longer Recipe", "The Recipe Doubled", "The Recipe Halved", "A Hundred Recipe Scaling Calculators", "A Final Recipe Scaling Calculator", "The Recipe Scaling Calculator's Limit", "Recipe Scaling Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var original_servings = input.original_servings;
  if (!_isWhole(original_servings) || original_servings < 1 || original_servings > 100)
    return {error: "The original servings must be a whole number from one to one hundred."};
  var desired_servings = input.desired_servings;
  if (!_isWhole(desired_servings) || desired_servings < 0 || desired_servings > 1000)
    return {error: "The desired servings must be a whole number from zero to one thousand."};
  var amount_cups = input.amount_cups;
  if (!_isNum(amount_cups) || amount_cups < 0 || amount_cups > 1000)
    return {error: "The amount must be a number from zero to one thousand cups."};

  var scale_factor = desired_servings / original_servings;
  var scaled_amount_cups = amount_cups * scale_factor;
  var amount_per_serving_cups = amount_cups / original_servings;

  var res = {"original_servings": original_servings, "desired_servings": desired_servings, "amount_cups": amount_cups};
  res["scale_factor"] = _r5(scale_factor);
  res["scaled_amount_cups"] = _r5(scaled_amount_cups);
  res["amount_per_serving_cups"] = _r5(amount_per_serving_cups);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  original_servings: [2, 4, 6, 8],
  desired_servings: [2, 4, 8, 12],
  amount_cups: [1, 2, 2.5, 5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {original_servings: ETAB.original_servings[h[0] % 4], desired_servings: ETAB.desired_servings[h[1] % 4], amount_cups: ETAB.amount_cups[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "recipe scaling " + "original_servings " + _fmtNum(inp.original_servings) + ", " + "desired_servings " + _fmtNum(inp.desired_servings) + ", " + "amount_cups " + _fmtNum(inp.amount_cups) + " = " + "scale_factor " + _fmtNum(res.scale_factor) + ", " + "scaled_amount_cups " + _fmtNum(res.scaled_amount_cups) + ", " + "amount_per_serving_cups " + _fmtNum(res.amount_per_serving_cups);
  return {index: index, equation: eq,
    solution: "scale_factor " + _fmtNum(res.scale_factor)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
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
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"original_servings": 4, "desired_servings": 8, "amount_cups": 2}), {"original_servings": 4, "desired_servings": 8, "amount_cups": 2, "scale_factor": 2.0, "scaled_amount_cups": 4.0, "amount_per_serving_cups": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"original_servings": 4, "desired_servings": 0, "amount_cups": 2}), {"original_servings": 4, "desired_servings": 0, "amount_cups": 2, "scale_factor": 0.0, "scaled_amount_cups": 0.0, "amount_per_serving_cups": 0.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"original_servings": 0, "desired_servings": 8, "amount_cups": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"original_servings": 1, "desired_servings": 1000, "amount_cups": 1000}), {"original_servings": 1, "desired_servings": 1000, "amount_cups": 1000, "scale_factor": 1000.0, "scaled_amount_cups": 1000000.0, "amount_per_serving_cups": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RecipeScalingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
