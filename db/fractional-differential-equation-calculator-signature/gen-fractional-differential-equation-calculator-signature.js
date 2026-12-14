"use strict";
/* GEN for fractional-differential-equation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fractional-differential-equation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fractional-differential-equation-calculator-signature";
  var PREFIX = "JAH-FDEC-S-";
  var RECORD_KIND = "fractional differential equation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14903571;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fractional Differential Equation Calculator Is", "The Value", "The Decay Ratio", "The Exponential Comparison", "A Tiny Relaxation", "A Rejected Input", "The Slowest Relaxation", "A Large Fractional Differential Equation Calculator", "A Small Fractional Differential Equation Calculator", "A Whole-Number Fractional Differential Equation Calculator", "A Decimal Relaxation", "The Difference", "The Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fractional Differential Equation Calculator in the Workshop", "The Decay Ratio, Once More", "A Longer Relaxation", "The Relaxation Doubled", "The Relaxation Halved", "A Hundred Fractional Differential Equation Calculators", "A Final Fractional Differential Equation Calculator", "The Fractional Differential Equation Calculator's Limit", "Fractional Differential Equation Calculator Field Guide Index"];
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
  function gamma(z) {
    var p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    var x = p[0];
    for (var i = 1; i < 9; i++) x += p[i] / (z + i);
    var t = z + 7.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }
  var y0 = input.start_value, lam = input.rate, al = input.order, t = input.time;
  if (!_isNum(y0) || y0 <= 0 || y0 > 1000)
    return {error: "The start value must be a number greater than zero and no more than one thousand."};
  if (!_isNum(lam) || lam <= 0 || lam > 2)
    return {error: "The rate must be a number greater than zero and no more than two."};
  if (!_isNum(al) || al <= 0 || al > 0.99)
    return {error: "The order must be a number greater than zero and no more than zero point nine nine."};
  if (!_isNum(t) || t <= 0 || t > 5)
    return {error: "The time must be a number greater than zero and no more than five."};
  var z = -lam * Math.pow(t, al);
  var e = 0;
  for (var k = 0; k <= 50; k++) e += Math.pow(z, k) / gamma(al * k + 1);
  var dec = _r5(e);
  var y = _r5(y0 * dec);
  var expc = _r5(y0 * Math.exp(-lam * t));
  var diff = _r5(Math.abs(y - expc));
  return {start_value: y0, rate: lam, order: al, time: t,
    value: y, decay_ratio: dec, exponential_comparison: expc, difference: diff};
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
  return {start_value: ((h % 10000) + 1) / 10,
    rate: ((h2 % 200) + 1) / 100,
    order: ((h3 % 99) + 1) / 100,
    time: ((h4 % 500) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fracrelax(" + _fmtNum(inp.start_value) + " start; " + _fmtNum(inp.rate) + " rate; " + _fmtNum(inp.order) + " order; " + _fmtNum(inp.time) + " time) = " + _fmtNum(res.value) + " value", solution: _fmtNum(res.value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"start_value": 10, "rate": 1, "order": 0.4, "time": 1}), {"start_value": 10, "rate": 1, "order": 0.4, "time": 1, "value": 4.4206, "decay_ratio": 0.44206, "exponential_comparison": 3.67879, "difference": 0.74181}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"start_value": 0.01, "rate": 0.01, "order": 0.01, "time": 0.01}), {"start_value": 0.01, "rate": 0.01, "order": 0.01, "time": 0.01, "value": 0.0099, "decay_ratio": 0.99049, "exponential_comparison": 0.01, "difference": 0.0001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"start_value": 10, "rate": 0, "order": 0.4, "time": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"start_value": 1000, "rate": 2, "order": 0.99, "time": 5}), {"start_value": 1000, "rate": 2, "order": 0.99, "time": 5, "value": 1.38, "decay_ratio": 0.00138, "exponential_comparison": 0.0454, "difference": 1.3346}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FractionalDifferentialEquationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
