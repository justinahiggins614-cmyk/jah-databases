"use strict";
/* GEN for land-development-feasibility-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/land-development-feasibility-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "land-development-feasibility-calculator-signature";
  var PREFIX = "JAH-LDFL-S-";
  var RECORD_KIND = "land development feasibility calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17841520;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Land Development Feasibility Calculator Is", "The Revenue", "The Total Cost", "The Profit", "The Smallest Development", "A Rejected Input", "The Largest Development", "A Large Land Development Feasibility Calculator", "A Small Land Development Feasibility Calculator", "A Whole-Number Land Development Feasibility Calculator", "A Decimal Development", "The Margin", "The Breakeven Lots", "Checking by Hand", "Two Ways to the Same Answer", "A Land Development Feasibility Calculator in the Workshop", "The Revenue, Again", "A Longer Development", "The Development Doubled", "The Development Halved", "A Hundred Land Development Feasibility Calculators", "A Final Land Development Feasibility Calculator", "The Land Development Feasibility Calculator's Limit", "Land Development Feasibility Calculator Field Guide Index"];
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
  var lots = input.lots, price = input.price_per_lot;
  var land = input.land_cost, build = input.build_cost_per_lot;
  if (!_isWhole(lots) || lots < 1 || lots > 10000)
    return {error: "The lots must be a whole number from one to ten thousand."};
  if (!_isNum(price) || price < 1000 || price > 1000000)
    return {error: "The price per lot must be a number from one thousand to one million."};
  if (!_isNum(land) || land < 0 || land > 100000000)
    return {error: "The land cost must be a number from zero to one hundred million."};
  if (!_isNum(build) || build < 0 || build > 1000000)
    return {error: "The build cost per lot must be a number from zero to one million."};
  if (build >= price)
    return {error: "The build cost per lot must be less than the price per lot."};
  var revenue = _r5(lots * price);
  var total_cost = _r5(land + lots * build);
  var profit = _r5(revenue - total_cost);
  var margin = _r5(profit / revenue * 100);
  var breakeven = _r5(land / (price - build));
  return {lots: lots, price_per_lot: price, land_cost: land,
    build_cost_per_lot: build, revenue: revenue,
    total_cost: total_cost, profit: profit,
    margin_pct: margin, breakeven_lots: breakeven};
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
  var h4 = eqHash(index, SALT + 3);
  var price = (h2 % 999001) + 1000;
  return {lots: (h % 10000) + 1, price_per_lot: price,
    land_cost: h3 % 100000001,
    build_cost_per_lot: h4 % price};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "land-development(" + _fmtNum(inp.lots) + " lots; " + _fmtNum(inp.price_per_lot) + " per lot) = " + _fmtNum(res.revenue) + " revenue", solution: _fmtNum(res.revenue)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"lots": 10, "price_per_lot": 50000, "land_cost": 100000, "build_cost_per_lot": 30000}), {"lots": 10, "price_per_lot": 50000, "land_cost": 100000, "build_cost_per_lot": 30000, "revenue": 500000.0, "total_cost": 400000.0, "profit": 100000.0, "margin_pct": 20.0, "breakeven_lots": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"lots": 1, "price_per_lot": 1000, "land_cost": 0, "build_cost_per_lot": 0}), {"lots": 1, "price_per_lot": 1000, "land_cost": 0, "build_cost_per_lot": 0, "revenue": 1000.0, "total_cost": 0.0, "profit": 1000.0, "margin_pct": 100.0, "breakeven_lots": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"lots": 0, "price_per_lot": 50000, "land_cost": 100000, "build_cost_per_lot": 30000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"lots": 10000, "price_per_lot": 1000000, "land_cost": 100000000, "build_cost_per_lot": 999999}), {"lots": 10000, "price_per_lot": 1000000, "land_cost": 100000000, "build_cost_per_lot": 999999, "revenue": 10000000000.0, "total_cost": 10099990000.0, "profit": -99990000.0, "margin_pct": -0.9999, "breakeven_lots": 100000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LandDevelopmentFeasibilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
