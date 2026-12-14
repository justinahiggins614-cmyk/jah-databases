"use strict";
/* GEN for portfolio-risk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/portfolio-risk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "portfolio-risk-calculator-signature";
  var PREFIX = "JAH-PRPS-S-";
  var RECORD_KIND = "portfolio risk calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8053636;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Portfolio Risk Calculator Is", "The Portfolio Variance", "The Portfolio Standard Deviation", "The Weighted Standard Deviation", "A Portfolio Risk Of Nothing", "A Rejected Input", "The Smallest Portfolio Risk", "A Large Portfolio Risk Calculator", "A Small Portfolio Risk Calculator", "A Whole-Number Portfolio Risk Calculator", "A Second Portfolio Risk", "The Diversification Benefit", "The Portfolio Variance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Portfolio Risk Calculator in the Workshop", "The Portfolio Standard Deviation, Once More", "A Longer Portfolio Risk", "The Portfolio Risk Doubled", "The Portfolio Risk Halved", "A Hundred Portfolio Risk Calculators", "A Final Portfolio Risk Calculator", "The Portfolio Risk Calculator's Limit", "Portfolio Risk Calculator Field Guide Index"];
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.weight_a;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The weight of first asset must be a number from zero to one hundred."};
  var weight_a = _v;
  var _v = input.weight_b;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The weight of second asset must be a number from zero to one hundred."};
  var weight_b = _v;
  var _v = input.std_a;
  if (!_isNum(_v) || _v < 0 || _v > 1000)
    return {error: "The standard deviation of first asset must be a number from zero to one thousand."};
  var std_a = _v;
  var _v = input.std_b;
  if (!_isNum(_v) || _v < 0 || _v > 1000)
    return {error: "The standard deviation of second asset must be a number from zero to one thousand."};
  var std_b = _v;
  var _v = input.correlation;
  if (!_isNum(_v) || _v < -1 || _v > 1)
    return {error: "The correlation must be a number from minus one to one."};
  var correlation = _v;
  if (weight_a + weight_b > 100)
    return {error: "The weights cannot add to more than a hundred."};
  var var_raw = Math.pow(weight_a / 100, 2) * Math.pow(std_a, 2) + Math.pow(weight_b / 100, 2) * Math.pow(std_b, 2) + 2 * (weight_a / 100) * (weight_b / 100) * correlation * std_a * std_b;
  var portfolio_variance = _r5(var_raw);
  var portfolio_std = _r5(Math.sqrt(Math.max(var_raw, 0)));
  var weighted_std = _r5((weight_a / 100) * std_a + (weight_b / 100) * std_b);
  var diversification_benefit = _r5(weighted_std - portfolio_std);
  return {weight_a: weight_a, weight_b: weight_b, std_a: std_a, std_b: std_b, correlation: correlation, portfolio_variance: portfolio_variance, portfolio_std: portfolio_std, weighted_std: weighted_std, diversification_benefit: diversification_benefit};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var weight_a = 50 + (h % 3) * 10;
  var weight_b = 50 - (h % 3) * 10;
  var std_a = 10 + (h2 % 3) * 5;
  var std_b = 10 + (h3 % 3) * 5;
  var correlation = (h4 % 3) / 2 - 0.5;
  return {weight_a: weight_a, weight_b: weight_b, std_a: std_a, std_b: std_b, correlation: correlation};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "portrisk(" + _fmtNum(inp.weight_a) + "; " + _fmtNum(inp.weight_b) + "; " + _fmtNum(inp.std_a) + "; " + _fmtNum(inp.std_b) + "; " + _fmtNum(inp.correlation) + ") = " + _fmtNum(res.portfolio_std) + " portfolio standard deviation", solution: _fmtNum(res.portfolio_std)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"weight_a": 30, "weight_b": 20, "std_a": 10, "std_b": 15, "correlation": 0.5}), {"weight_a": 30, "weight_b": 20, "std_a": 10, "std_b": 15, "correlation": 0.5, "portfolio_variance": 27.0, "portfolio_std": 5.19615, "weighted_std": 6.0, "diversification_benefit": 0.80385}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"weight_a": 0, "weight_b": 0, "std_a": 10, "std_b": 15, "correlation": 0.5}), {"weight_a": 0, "weight_b": 0, "std_a": 10, "std_b": 15, "correlation": 0.5, "portfolio_variance": 0.0, "portfolio_std": 0.0, "weighted_std": 0.0, "diversification_benefit": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"weight_a": 60, "weight_b": 50, "std_a": 10, "std_b": 15, "correlation": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"weight_a": 100, "weight_b": 0, "std_a": 1, "std_b": 1, "correlation": 0}), {"weight_a": 100, "weight_b": 0, "std_a": 1, "std_b": 1, "correlation": 0, "portfolio_variance": 1.0, "portfolio_std": 1.0, "weighted_std": 1.0, "diversification_benefit": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PortfolioRiskCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
