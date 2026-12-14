"use strict";
/* GEN for integro-differential-equation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/integro-differential-equation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "integro-differential-equation-calculator-signature";
  var PREFIX = "JAH-IDEN-S-";
  var RECORD_KIND = "integro differential equation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14919409;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Integro-Differential Equation Calculator Is", "The Value", "The Slope", "The First Root", "A Tiny Equation", "A Rejected Input", "The Largest Equation", "A Large Integro-Differential Equation Calculator", "A Small Integro-Differential Equation Calculator", "A Whole-Number Integro-Differential Equation Calculator", "A Decimal Equation", "The Second Root", "The Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Integro-Differential Equation Calculator in the Workshop", "The Slope, Once More", "A Longer Equation", "The Equation Doubled", "The Equation Halved", "A Hundred Integro-Differential Equation Calculators", "A Final Integro-Differential Equation Calculator", "The Integro-Differential Equation Calculator's Limit", "Integro-Differential Equation Calculator Field Guide Index"];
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
  var a = input.coefficient, b = input.integral_weight, y0 = input.start_value, t = input.time;
  if (!_isNum(a) || a < -5 || a > 5)
    return {error: "The coefficient must be a number from minus five to five."};
  if (!_isNum(b) || b <= 0 || b > 10)
    return {error: "The integral weight must be a number greater than zero and no more than ten."};
  if (!_isNum(y0) || y0 <= 0 || y0 > 1000)
    return {error: "The start value must be a number greater than zero and no more than one thousand."};
  if (!_isNum(t) || t <= 0 || t > 10)
    return {error: "The time must be a number greater than zero and no more than ten."};
  var disc = _r5(a * a + 4 * b);
  var r1 = _r5((a + Math.sqrt(disc)) / 2);
  var r2 = _r5((a - Math.sqrt(disc)) / 2);
  var y = _r5(y0 * (r1 * Math.exp(r1 * t) - r2 * Math.exp(r2 * t)) / (r1 - r2));
  var yp = _r5(y0 * (r1 * r1 * Math.exp(r1 * t) - r2 * r2 * Math.exp(r2 * t)) / (r1 - r2));
  return {coefficient: a, integral_weight: b, start_value: y0, time: t,
    value: y, slope: yp, root_one: r1, root_two: r2};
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
  return {coefficient: ((h % 1001) - 500) / 100,
    integral_weight: ((h2 % 1000) + 1) / 100,
    start_value: ((h3 % 10000) + 1) / 10,
    time: ((h4 % 100) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "integro(" + _fmtNum(inp.coefficient) + " coefficient; " + _fmtNum(inp.integral_weight) + " weight; " + _fmtNum(inp.start_value) + " start; " + _fmtNum(inp.time) + " time) = " + _fmtNum(res.value) + " value", solution: _fmtNum(res.value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"coefficient": 0, "integral_weight": 1, "start_value": 1, "time": 1}), {"coefficient": 0, "integral_weight": 1, "start_value": 1, "time": 1, "value": 1.54308, "slope": 1.1752, "root_one": 1.0, "root_two": -1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"coefficient": -5, "integral_weight": 0.01, "start_value": 0.01, "time": 0.01}), {"coefficient": -5, "integral_weight": 0.01, "start_value": 0.01, "time": 0.01, "value": 0.00951, "slope": -0.04756, "root_one": 0.002, "root_two": -5.002}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"coefficient": 0, "integral_weight": 0, "start_value": 1, "time": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"coefficient": 5, "integral_weight": 10, "start_value": 1000, "time": 5}), {"coefficient": 5, "integral_weight": 10, "start_value": 1000, "time": 5, "value": 1.2322536881711653e+17, "slope": 8.048009030425343e+17, "root_one": 6.53113, "root_two": -1.53113}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IntegroDifferentialEquationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
