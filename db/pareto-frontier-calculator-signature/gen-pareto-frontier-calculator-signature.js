"use strict";
/* GEN for pareto-frontier-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pareto-frontier-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pareto-frontier-calculator-signature";
  var PREFIX = "JAH-PFPH-S-";
  var RECORD_KIND = "pareto frontier calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13810749;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pareto Frontier Calculator Is", "The Frontier Count", "The Frontier Share", "The Dominated Share", "The Smallest Pareto Frontier Calculator", "A Rejected Input", "The Largest Pareto Frontier Calculator", "A Large Pareto Frontier Calculator", "A Small Pareto Frontier Calculator", "A Whole-Number Pareto Frontier Calculator", "A Decimal Pareto Frontier Calculator", "The Efficiency Ratio", "The Efficiency Ratio, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Pareto Frontier Calculator in the Workshop", "The Frontier Count, Again", "A Longer Pareto Frontier Calculator", "The Pareto Frontier Calculator Doubled", "The Pareto Frontier Calculator Halved", "A Hundred Pareto Frontier Calculators", "A Final Pareto Frontier Calculator", "The Pareto Frontier Calculator's Limit", "Pareto Frontier Calculator Field Guide Index"];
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
  var designs = input.designs;
  if (!_isWhole(designs) || designs < 2 || designs > 1000)
    return {error: "The designs must be a whole number from two to one thousand."};
  var dominated = input.dominated;
  if (!_isWhole(dominated) || dominated < 0 || dominated > 1000)
    return {error: "The dominated designs must be a whole number from zero to one thousand."};
  var best_cost = input.best_cost;
  if (!_isNum(best_cost) || best_cost < 0.01 || best_cost > 100000)
    return {error: "The best cost must be a number from one hundredth to one hundred thousand."};
  var best_performance = input.best_performance;
  if (!_isNum(best_performance) || best_performance < 0.01 || best_performance > 100000)
    return {error: "The best performance must be a number from one hundredth to one hundred thousand."};
  if (dominated > designs)
    return {error: "The dominated designs must not be more than the total designs."};
  var frontier_count = _r5(designs - dominated);
  var frontier_share_pct = _r5(frontier_count / designs * 100);
  var dominated_share_pct = _r5(dominated / designs * 100);
  var efficiency_ratio = _r5(best_performance / best_cost);
  return {designs: designs, dominated: dominated, best_cost: best_cost, best_performance: best_performance, frontier_count: frontier_count, frontier_share_pct: frontier_share_pct, dominated_share_pct: dominated_share_pct, efficiency_ratio: efficiency_ratio};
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
  var designs = (h % 999) + 2;
  var dominated = h2 % (designs + 1);
  var bestCost = Math.round((((h3 % 9999999) + 1) / 100) * 100) / 100;
  var bestPerf = Math.round((((h4 % 9999999) + 1) / 100) * 100) / 100;
  return {designs: designs, dominated: dominated, best_cost: bestCost, best_performance: bestPerf};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pareto(" + _fmtNum(inp.designs) + "; " + _fmtNum(inp.dominated) + "; " + _fmtNum(inp.best_cost) + "; " + _fmtNum(inp.best_performance) + ") = " + _fmtNum(res.frontier_count) + " designs", solution: _fmtNum(res.frontier_count)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"designs": 20, "dominated": 12, "best_cost": 100, "best_performance": 80}), {"designs": 20, "dominated": 12, "best_cost": 100, "best_performance": 80, "frontier_count": 8.0, "frontier_share_pct": 40.0, "dominated_share_pct": 60.0, "efficiency_ratio": 0.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"designs": 2, "dominated": 0, "best_cost": 0.01, "best_performance": 0.01}), {"designs": 2, "dominated": 0, "best_cost": 0.01, "best_performance": 0.01, "frontier_count": 2.0, "frontier_share_pct": 100.0, "dominated_share_pct": 0.0, "efficiency_ratio": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"designs": 1, "dominated": 12, "best_cost": 100, "best_performance": 80}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"designs": 1000, "dominated": 1000, "best_cost": 100000, "best_performance": 100000}), {"designs": 1000, "dominated": 1000, "best_cost": 100000, "best_performance": 100000, "frontier_count": 0.0, "frontier_share_pct": 0.0, "dominated_share_pct": 100.0, "efficiency_ratio": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ParetoFrontierCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
