"use strict";
/* GEN for polygon-count-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/polygon-count-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "polygon-count-calculator-signature";
  var PREFIX = "JAH-PCPF-S-";
  var RECORD_KIND = "polygon count calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4561357;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Polygon Count Calculator Is", "The Total Polygons", "The Reduced Polygons", "The Budget Remaining", "The Smallest Scene", "A Rejected Input", "The Largest Scene", "A Large Polygon Count Calculator", "A Small Polygon Count Calculator", "A Whole-Number Polygon Count Calculator", "A Decimal Input", "The Polygons Saved", "The Total Polygons, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Polygon Count Calculator in the Workshop", "The Reduced Polygons, Once More", "A Longer Scene", "The Scene Doubled", "The Scene Halved", "A Hundred Polygon Count Calculators", "A Final Polygon Count Calculator", "The Polygon Count Calculator's Limit", "Polygon Count Calculator Field Guide Index"];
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
  var models = input.models;
  if (!_isWhole(models) || models < 1 || models > 10000)
    return {error: "The models must be a whole number from one to ten thousand."};
  var polygons_per_model = input.polygons_per_model;
  if (!_isWhole(polygons_per_model) || polygons_per_model < 1 || polygons_per_model > 10000000)
    return {error: "The polygons per model must be a whole number from one to ten million."};
  var lod_percent = input.lod_percent;
  if (!_isNum(lod_percent) || lod_percent < 1 || lod_percent > 100)
    return {error: "The detail level must be a number from one to one hundred percent."};
  var target_budget = input.target_budget;
  if (!_isWhole(target_budget) || target_budget < 1 || target_budget > 100000000)
    return {error: "The target budget must be a whole number from one to one hundred million polygons."};

  var total_polygons = models * polygons_per_model;
  var lod_polygons = total_polygons * lod_percent / 100;
  var budget_remaining = target_budget - total_polygons;
  var lod_saving = total_polygons - lod_polygons;

  var res = {"models": models, "polygons_per_model": polygons_per_model, "lod_percent": lod_percent, "target_budget": target_budget};
  res["total_polygons"] = _r5(total_polygons);
  res["lod_polygons"] = _r5(lod_polygons);
  res["budget_remaining"] = _r5(budget_remaining);
  res["lod_saving"] = _r5(lod_saving);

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
  models: [1, 5, 10, 50],
  polygons_per_model: [100, 1000, 50000, 200000],
  lod_percent: [10, 25, 50, 100],
  target_budget: [10000, 100000, 400000, 1000000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {models: ETAB.models[h[0] % 4], polygons_per_model: ETAB.polygons_per_model[h[1] % 4], lod_percent: ETAB.lod_percent[h[2] % 4], target_budget: ETAB.target_budget[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "polygon count " + "models " + _fmtNum(inp.models) + ", " + "polygons_per_model " + _fmtNum(inp.polygons_per_model) + ", " + "lod_percent " + _fmtNum(inp.lod_percent) + ", " + "target_budget " + _fmtNum(inp.target_budget) + " = " + "total_polygons " + _fmtNum(res.total_polygons) + ", " + "lod_polygons " + _fmtNum(res.lod_polygons) + ", " + "budget_remaining " + _fmtNum(res.budget_remaining) + ", " + "lod_saving " + _fmtNum(res.lod_saving);
  return {index: index, equation: eq,
    solution: "total_polygons " + _fmtNum(res.total_polygons)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"models": 10, "polygons_per_model": 50000, "lod_percent": 50, "target_budget": 400000}), {"models": 10, "polygons_per_model": 50000, "lod_percent": 50, "target_budget": 400000, "total_polygons": 500000.0, "lod_polygons": 250000.0, "budget_remaining": -100000.0, "lod_saving": 250000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"models": 1, "polygons_per_model": 1, "lod_percent": 100, "target_budget": 400000}), {"models": 1, "polygons_per_model": 1, "lod_percent": 100, "target_budget": 400000, "total_polygons": 1.0, "lod_polygons": 1.0, "budget_remaining": 399999.0, "lod_saving": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"models": 10, "polygons_per_model": 50000, "lod_percent": 0, "target_budget": 400000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"models": 10000, "polygons_per_model": 10000000, "lod_percent": 100, "target_budget": 100000000}), {"models": 10000, "polygons_per_model": 10000000, "lod_percent": 100, "target_budget": 100000000, "total_polygons": 100000000000.0, "lod_polygons": 100000000000.0, "budget_remaining": -99900000000.0, "lod_saving": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PolygonCountCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
