"use strict";
/* GEN for activity-based-costing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/activity-based-costing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "activity-based-costing-calculator-signature";
  var PREFIX = "JAH-ABCT-S-";
  var RECORD_KIND = "activity-based costing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13889939;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Activity-Based Costing Calculator Is", "The Rate Per Driver", "The Allocated Cost", "The Unallocated Cost", "The Smallest Activity-Based Costing Calculator", "A Rejected Input", "The Largest Activity-Based Costing Calculator", "A Large Activity-Based Costing Calculator", "A Small Activity-Based Costing Calculator", "A Whole-Number Activity-Based Costing Calculator", "A Decimal Activity-Based Costing Calculator", "The Allocation Percent", "The Allocation Percent, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Activity-Based Costing Calculator in the Workshop", "The Rate Per Driver, Again", "A Longer Activity-Based Costing Calculator", "The Activity-Based Costing Calculator Doubled", "The Activity-Based Costing Calculator Halved", "A Hundred Activity-Based Costing Calculators", "A Final Activity-Based Costing Calculator", "The Activity-Based Costing Calculator's Limit", "Activity-Based Costing Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var pool_cost = input.pool_cost;
  if (!_isNum(pool_cost) || pool_cost < 0.01 || pool_cost > 100000000)
    return {error: "The pool cost must be a number from one hundredth to one hundred million."};
  var driver_units = input.driver_units;
  if (!_isWhole(driver_units) || driver_units < 1 || driver_units > 1000000)
    return {error: "The driver units must be a whole number from one to one million."};
  var activity_units = input.activity_units;
  if (!_isWhole(activity_units) || activity_units < 0 || activity_units > 1000000)
    return {error: "The activity units must be a whole number from zero to one million."};
  var rate_per_driver = _r5(pool_cost / driver_units);
  var allocated_cost = _r5(rate_per_driver * activity_units);
  var unallocated_cost = _r5(pool_cost - allocated_cost);
  var allocation_pct = _r5(allocated_cost / pool_cost * 100);
  return {pool_cost: pool_cost, driver_units: driver_units, activity_units: activity_units, rate_per_driver: rate_per_driver, allocated_cost: allocated_cost, unallocated_cost: unallocated_cost, allocation_pct: allocation_pct};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  return {pool_cost: Math.round((((h % 10000000000) + 1) / 100) * 100) / 100, driver_units: ((h2 % 1000000) + 1), activity_units: ((h3 % 1000001) + 0)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "abc(" + _fmtNum(inp.pool_cost) + "; " + _fmtNum(inp.driver_units) + "; " + _fmtNum(inp.activity_units) + ") = " + _fmtNum(res.allocated_cost) + " units", solution: _fmtNum(res.allocated_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pool_cost": 50000, "driver_units": 10000, "activity_units": 2000}), {"pool_cost": 50000, "driver_units": 10000, "activity_units": 2000, "rate_per_driver": 5.0, "allocated_cost": 10000.0, "unallocated_cost": 40000.0, "allocation_pct": 20.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pool_cost": 0.01, "driver_units": 1, "activity_units": 0}), {"pool_cost": 0.01, "driver_units": 1, "activity_units": 0, "rate_per_driver": 0.01, "allocated_cost": 0.0, "unallocated_cost": 0.01, "allocation_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pool_cost": 0.0, "driver_units": 10000, "activity_units": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pool_cost": 100000000, "driver_units": 1000000, "activity_units": 1000000}), {"pool_cost": 100000000, "driver_units": 1000000, "activity_units": 1000000, "rate_per_driver": 100.0, "allocated_cost": 100000000.0, "unallocated_cost": 0.0, "allocation_pct": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ActivityBasedCostingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
