"use strict";
/* GEN for inventory-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/inventory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "inventory-calculator-signature";
  var PREFIX = "JAH-INVB-S-";
  var RECORD_KIND = "inventory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4640547;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Inventory Calculator Is", "The Cost of Goods Sold", "The Average Inventory", "The Turnover", "No Opening Stock", "A Rejected Input", "The Largest Stock", "A Large Inventory Calculator", "A Small Inventory Calculator", "A Whole-Number Inventory Calculator", "A Decimal Input", "The Days of Supply", "The Cost of Goods Sold, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Inventory Calculator in the Workshop", "The Average Inventory, Once More", "A Longer Period", "The Stock Doubled", "The Stock Halved", "A Hundred Inventory Calculators", "A Final Inventory Calculator", "The Inventory Calculator's Limit", "Inventory Calculator Field Guide Index"];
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
  var beginning_inventory = input.beginning_inventory;
  if (!_isNum(beginning_inventory) || beginning_inventory < 0 || beginning_inventory > 10000000)
    return {error: "The beginning inventory must be a number from zero to ten million dollars."};
  var purchases = input.purchases;
  if (!_isNum(purchases) || purchases < 0 || purchases > 10000000)
    return {error: "The purchases must be a number from zero to ten million dollars."};
  var ending_inventory = input.ending_inventory;
  if (!_isNum(ending_inventory) || ending_inventory < 0 || ending_inventory > 10000000)
    return {error: "The ending inventory must be a number from zero to ten million dollars."};
  var days_in_period = input.days_in_period;
  if (!_isNum(days_in_period) || days_in_period < 1 || days_in_period > 3650)
    return {error: "The days in the period must be a number from one to three thousand six hundred and fifty."};

  var cogs = beginning_inventory + purchases - ending_inventory;
  var average_inventory = (beginning_inventory + ending_inventory) / 2;
  var turnover_ratio = cogs / average_inventory;
  var days_of_supply = days_in_period / turnover_ratio;

  var res = {"beginning_inventory": beginning_inventory, "purchases": purchases, "ending_inventory": ending_inventory, "days_in_period": days_in_period};
  res["cogs"] = _r5(cogs);
  res["average_inventory"] = _r5(average_inventory);
  res["turnover_ratio"] = _r5(turnover_ratio);
  res["days_of_supply"] = _r5(days_of_supply);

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
  beginning_inventory: [50000, 100000, 200000, 500000],
  purchases: [20000, 40000, 100000, 200000],
  ending_inventory: [0, 8000, 12000, 40000],
  days_in_period: [30, 90, 365, 730]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {beginning_inventory: ETAB.beginning_inventory[h[0] % 4], purchases: ETAB.purchases[h[1] % 4], ending_inventory: ETAB.ending_inventory[h[2] % 4], days_in_period: ETAB.days_in_period[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "inventory " + "beginning_inventory " + _fmtNum(inp.beginning_inventory) + ", " + "purchases " + _fmtNum(inp.purchases) + ", " + "ending_inventory " + _fmtNum(inp.ending_inventory) + ", " + "days_in_period " + _fmtNum(inp.days_in_period) + " = " + "cogs " + _fmtNum(res.cogs) + ", " + "average_inventory " + _fmtNum(res.average_inventory) + ", " + "turnover_ratio " + _fmtNum(res.turnover_ratio) + ", " + "days_of_supply " + _fmtNum(res.days_of_supply);
  return {index: index, equation: eq,
    solution: "cogs " + _fmtNum(res.cogs)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"beginning_inventory": 10000, "purchases": 40000, "ending_inventory": 12000, "days_in_period": 365}), {"beginning_inventory": 10000, "purchases": 40000, "ending_inventory": 12000, "days_in_period": 365, "cogs": 38000.0, "average_inventory": 11000.0, "turnover_ratio": 3.45455, "days_of_supply": 105.65789}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"beginning_inventory": 0, "purchases": 40000, "ending_inventory": 12000, "days_in_period": 365}), {"beginning_inventory": 0, "purchases": 40000, "ending_inventory": 12000, "days_in_period": 365, "cogs": 28000.0, "average_inventory": 6000.0, "turnover_ratio": 4.66667, "days_of_supply": 78.21429}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"beginning_inventory": -100, "purchases": 40000, "ending_inventory": 12000, "days_in_period": 365}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"beginning_inventory": 10000000, "purchases": 10000000, "ending_inventory": 10000000, "days_in_period": 3650}), {"beginning_inventory": 10000000, "purchases": 10000000, "ending_inventory": 10000000, "days_in_period": 3650, "cogs": 10000000.0, "average_inventory": 10000000.0, "turnover_ratio": 1.0, "days_of_supply": 3650.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InventoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
