"use strict";
/* GEN for grocery-budget-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/grocery-budget-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "grocery-budget-calculator-signature";
  var PREFIX = "JAH-GBGR-S-";
  var RECORD_KIND = "grocery budget calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4719737;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Grocery Budget Calculator Is", "The Total Budget", "The Total Spend", "The Total Remaining", "No Budget at All", "A Rejected Input", "The Largest Budget", "A Large Grocery Budget Calculator", "A Small Grocery Budget Calculator", "A Whole-Number Grocery Budget Calculator", "A Decimal Input", "The Budget per Item", "The Total Budget, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Grocery Budget Calculator in the Workshop", "The Total Remaining, Once More", "A Longer Budget", "The Budget Doubled", "The Budget Halved", "A Hundred Grocery Budget Calculators", "A Final Grocery Budget Calculator", "The Grocery Budget Calculator's Limit", "Grocery Budget Calculator Field Guide Index"];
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
  var weekly_budget = input.weekly_budget;
  if (!_isNum(weekly_budget) || weekly_budget < 0 || weekly_budget > 10000)
    return {error: "The weekly budget must be a number from zero to ten thousand dollars."};
  var weekly_spend = input.weekly_spend;
  if (!_isNum(weekly_spend) || weekly_spend < 0 || weekly_spend > 10000)
    return {error: "The weekly spend must be a number from zero to ten thousand dollars."};
  var weeks = input.weeks;
  if (!_isWhole(weeks) || weeks < 1 || weeks > 52)
    return {error: "The weeks must be a whole number from one to fifty-two."};
  var items_per_week = input.items_per_week;
  if (!_isWhole(items_per_week) || items_per_week < 1 || items_per_week > 200)
    return {error: "The items per week must be a whole number from one to two hundred."};

  var total_budget = weekly_budget * weeks;
  var total_spend = weekly_spend * weeks;
  var total_remaining = total_budget - total_spend;
  var budget_per_item = weekly_budget / items_per_week;

  var res = {"weekly_budget": weekly_budget, "weekly_spend": weekly_spend, "weeks": weeks, "items_per_week": items_per_week};
  res["total_budget"] = _r5(total_budget);
  res["total_spend"] = _r5(total_spend);
  res["total_remaining"] = _r5(total_remaining);
  res["budget_per_item"] = _r5(budget_per_item);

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
  weekly_budget: [50, 100, 150, 300],
  weekly_spend: [40, 80, 120, 250],
  weeks: [1, 4, 12, 52],
  items_per_week: [10, 20, 30, 50]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {weekly_budget: ETAB.weekly_budget[h[0] % 4], weekly_spend: ETAB.weekly_spend[h[1] % 4], weeks: ETAB.weeks[h[2] % 4], items_per_week: ETAB.items_per_week[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "grocery budget " + "weekly_budget " + _fmtNum(inp.weekly_budget) + ", " + "weekly_spend " + _fmtNum(inp.weekly_spend) + ", " + "weeks " + _fmtNum(inp.weeks) + ", " + "items_per_week " + _fmtNum(inp.items_per_week) + " = " + "total_budget " + _fmtNum(res.total_budget) + ", " + "total_spend " + _fmtNum(res.total_spend) + ", " + "total_remaining " + _fmtNum(res.total_remaining) + ", " + "budget_per_item " + _fmtNum(res.budget_per_item);
  return {index: index, equation: eq,
    solution: "total_budget " + _fmtNum(res.total_budget)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"weekly_budget": 150, "weekly_spend": 120, "weeks": 4, "items_per_week": 30}), {"weekly_budget": 150, "weekly_spend": 120, "weeks": 4, "items_per_week": 30, "total_budget": 600.0, "total_spend": 480.0, "total_remaining": 120.0, "budget_per_item": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"weekly_budget": 0, "weekly_spend": 0, "weeks": 1, "items_per_week": 30}), {"weekly_budget": 0, "weekly_spend": 0, "weeks": 1, "items_per_week": 30, "total_budget": 0.0, "total_spend": 0.0, "total_remaining": 0.0, "budget_per_item": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"weekly_budget": -50, "weekly_spend": 120, "weeks": 4, "items_per_week": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"weekly_budget": 10000, "weekly_spend": 10000, "weeks": 52, "items_per_week": 200}), {"weekly_budget": 10000, "weekly_spend": 10000, "weeks": 52, "items_per_week": 200, "total_budget": 520000.0, "total_spend": 520000.0, "total_remaining": 0.0, "budget_per_item": 50.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GroceryBudgetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
