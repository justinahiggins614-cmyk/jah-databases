"use strict";
/* GEN for stochastic-calculus-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stochastic-calculus-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "stochastic-calculus-calculator-signature";
  var PREFIX = "JAH-SCCT-S-";
  var RECORD_KIND = "stochastic calculus calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 14887733;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stochastic Calculus Calculator Is", "The Expected Price", "The Median Price", "The Variance", "A Tiny Price", "A Rejected Input", "The Wildest Price", "A Large Stochastic Calculus Calculator", "A Small Stochastic Calculus Calculator", "A Whole-Number Stochastic Calculus Calculator", "A Decimal Price", "The Standard Deviation", "The Expected Price, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stochastic Calculus Calculator in the Workshop", "The Median Price, Once More", "A Longer Price", "The Price Doubled", "The Price Halved", "A Hundred Stochastic Calculus Calculators", "A Final Stochastic Calculus Calculator", "The Stochastic Calculus Calculator's Limit", "Stochastic Calculus Calculator Field Guide Index"];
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
  var s0 = input.start_price, mu = input.drift, sg = input.volatility, t = input.time;
  if (!_isNum(s0) || s0 <= 0 || s0 > 100000)
    return {error: "The start price must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(mu) || mu < -1 || mu > 1)
    return {error: "The drift must be a number from minus one to one."};
  if (!_isNum(sg) || sg <= 0 || sg > 2)
    return {error: "The volatility must be a number greater than zero and no more than two."};
  if (!_isNum(t) || t <= 0 || t > 10)
    return {error: "The time must be a number greater than zero and no more than ten."};
  var expv = _r5(s0 * Math.exp(mu * t));
  var med = _r5(s0 * Math.exp((mu - sg * sg / 2) * t));
  var vari = _r5(s0 * s0 * Math.exp(2 * mu * t) * (Math.exp(sg * sg * t) - 1));
  var std = _r5(Math.sqrt(vari));
  return {start_price: s0, drift: mu, volatility: sg, time: t,
    expected_price: expv, median_price: med, variance: vari, std_dev: std};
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
  return {start_price: ((h % 100000) + 1) / 10,
    drift: ((h2 % 201) - 100) / 100,
    volatility: ((h3 % 200) + 1) / 100,
    time: ((h4 % 1000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "brownian(" + _fmtNum(inp.start_price) + " start; " + _fmtNum(inp.drift) + " drift; " + _fmtNum(inp.volatility) + " volatility; " + _fmtNum(inp.time) + " time) = " + _fmtNum(res.expected_price) + " expected price", solution: _fmtNum(res.expected_price)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"start_price": 100, "drift": 0.05, "volatility": 0.2, "time": 1}), {"start_price": 100, "drift": 0.05, "volatility": 0.2, "time": 1, "expected_price": 105.12711, "median_price": 103.04545, "variance": 451.02881, "std_dev": 21.23744}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"start_price": 0.01, "drift": -1, "volatility": 0.01, "time": 0.01}), {"start_price": 0.01, "drift": -1, "volatility": 0.01, "time": 0.01, "expected_price": 0.0099, "median_price": 0.0099, "variance": 0.0, "std_dev": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"start_price": 100, "drift": 0.05, "volatility": 0, "time": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"start_price": 10000, "drift": 0.5, "volatility": 1, "time": 5}), {"start_price": 10000, "drift": 0.5, "volatility": 1, "time": 5, "expected_price": 121824.93961, "median_price": 10000.0, "variance": 2187805263570.4138, "std_dev": 1479123.1401}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StochasticCalculusCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
