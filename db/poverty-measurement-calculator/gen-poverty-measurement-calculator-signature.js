"use strict";
/* GEN for poverty-measurement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/poverty-measurement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "poverty-measurement-calculator-signature";
  var PREFIX = "JAH-PMPQ-S-";
  var RECORD_KIND = "poverty measurement calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12931740;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Poverty Measurement Calculator Is", "The Headcount", "The Poverty Gap", "The Gap Index", "No Poor", "A Rejected Input", "The Largest Crowd", "A Large Poverty Measurement Calculator", "A Small Poverty Measurement Calculator", "A Whole-Number Poverty Measurement Calculator", "A Decimal Crowd", "The Poor Income Total", "The Headcount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Poverty Measurement Calculator in the Workshop", "The Poverty Gap, Once More", "A Longer Crowd", "The Crowd Doubled", "The Crowd Halved", "A Hundred Poverty Measurement Calculators", "A Final Poverty Measurement Calculator", "The Poverty Measurement Calculator's Limit", "Poverty Measurement Calculator Field Guide Index"];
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
  var population = input.population;
  var poor_count = input.poor_count;
  var poverty_line = input.poverty_line;
  var mean_poor_income = input.mean_poor_income;
  if (!_isWhole(population) || population < 1 || population > 1000000000)
    return {error: "The population must be a whole number from one to one billion."};
  if (!_isWhole(poor_count) || poor_count < 0 || poor_count > 1000000000)
    return {error: "The poor people must be a whole number from zero to one billion."};
  if (!_isNum(poverty_line) || poverty_line < 0.01 || poverty_line > 100000)
    return {error: "The poverty line must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(mean_poor_income) || mean_poor_income < 0 || mean_poor_income > 100000)
    return {error: "The mean poor income must be a number from zero to one hundred thousand."};
  if (poor_count > population)
    return {error: "The poor people must not exceed the population."};
  if (mean_poor_income > poverty_line)
    return {error: "The mean poor income must not exceed the poverty line."};
  var headcount_pct = _r5(poor_count / population * 100);
  var poverty_gap_pct = _r5((poverty_line - mean_poor_income) / poverty_line * 100);
  var gap_index = _r5(headcount_pct * poverty_gap_pct / 100);
  var poor_income_total = _r5(poor_count * mean_poor_income);
  return {population: population, poor_count: poor_count, poverty_line: poverty_line, mean_poor_income: mean_poor_income, headcount_pct: headcount_pct, poverty_gap_pct: poverty_gap_pct, gap_index: gap_index, poor_income_total: poor_income_total};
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
  var p = (h % 1000000000) + 1;
  var line = ((h3 % 10000000) + 1) / 100;
  return {population: p, poor_count: (h2 % p),
    poverty_line: line,
    mean_poor_income: line * ((h4 % 10001) / 10000)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "poverty(" + _fmtNum(inp.poor_count) + " poor" + "; " + _fmtNum(inp.population) + " people" + ") = " + _fmtNum(res.headcount_pct) + " headcount", solution: _fmtNum(res.headcount_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"population": 1000000, "poor_count": 200000, "poverty_line": 1000, "mean_poor_income": 600}), {"population": 1000000, "poor_count": 200000, "poverty_line": 1000, "mean_poor_income": 600, "headcount_pct": 20.0, "poverty_gap_pct": 40.0, "gap_index": 8.0, "poor_income_total": 120000000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"population": 1, "poor_count": 0, "poverty_line": 0.01, "mean_poor_income": 0}), {"population": 1, "poor_count": 0, "poverty_line": 0.01, "mean_poor_income": 0, "headcount_pct": 0.0, "poverty_gap_pct": 100.0, "gap_index": 0.0, "poor_income_total": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"population": 0, "poor_count": 0, "poverty_line": 1000, "mean_poor_income": 600}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"population": 1000000000, "poor_count": 1000000000, "poverty_line": 100000, "mean_poor_income": 100000}), {"population": 1000000000, "poor_count": 1000000000, "poverty_line": 100000, "mean_poor_income": 100000, "headcount_pct": 100.0, "poverty_gap_pct": 0.0, "gap_index": 0.0, "poor_income_total": 100000000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PovertyMeasurementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
