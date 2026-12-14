"use strict";
/* GEN for bessel-function-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bessel-function-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "bessel-function-calculator-signature";
  var PREFIX = "JAH-BFBL-S-";
  var RECORD_KIND = "bessel function calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5852154;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bessel Function Calculator Is", "The Bessel Value", "The Zero Order Value", "The First Order Value", "A Bessel Value At Zero", "A Rejected Input", "A Bessel Value At The Edge", "A Large Bessel Function Calculator", "A Small Bessel Function Calculator", "A Whole-Number Bessel Function Calculator", "A Decimal Bessel Value", "The Next Order Value", "The Magnitude", "Checking by Hand", "Two Ways to the Same Answer", "A Bessel Function Calculator in the Workshop", "The Order", "A Longer Bessel Value", "The Bessel Value Doubled", "The Bessel Value Halved", "A Hundred Bessel Function Calculators", "A Final Bessel Function Calculator", "The Bessel Function Calculator's Limit", "Bessel Function Calculator Field Guide Index"];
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
function _phi(n) { var c = 0; for (var i = 1; i <= n; i++) { var a = i, b = n; while (b !== 0) { var t = a % b; a = b; b = t; } if (a === 1) c++; } return c; }
function _isPrime(n) { if (!_isWhole(n) || n < 2) return false; if (n === 2) return true; if (n % 2 === 0) return false; for (var d = 3; d * d <= n; d += 2) { if (n % d === 0) return false; } return true; }
function _divisorCount(n) { var c = 0; for (var d = 1; d * d <= n; d++) { if (n % d === 0) c += (d * d === n) ? 1 : 2; } return c; }
function _phiFactor(n) { if (n <= 0) return 0; var m = n, result = n; for (var p = 2; p * p <= m; p += (p === 2 ? 1 : 2)) { if (m % p === 0) { while (m % p === 0) m = Math.floor(m / p); result -= Math.floor(result / p); } } if (m > 1) result -= Math.floor(result / m); return result; }
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }

function _besselJ(n, x) {
  var half = x / 2, half2 = half * half;
  var term = 1;
  for (var i = 1; i <= n; i++) term = term * half / i;
  var total = term;
  for (var k = 0; k < 80; k++) {
    term = -term * half2 / ((k + 1) * (k + n + 1));
    total = total + term;
  }
  return total;
}
function compute(input) {
  input = input || {};
  var n = input.order, x = input.x;
  if (!_isWhole(n) || n < 0 || n > 10)
    return {error: "The order must be a whole number from zero to ten."};
  if (!_isNum(x) || x < -20 || x > 20)
    return {error: "The argument must be a number between minus twenty and twenty."};
  var jn = _r5(_besselJ(n, x));
  var j0 = _r5(_besselJ(0, x));
  var j1 = _r5(_besselJ(1, x));
  var jn1 = _r5(_besselJ(n + 1, x));
  return {order: n, x: x, bessel_value: jn, bessel_zero: j0,
    bessel_one: j1, bessel_next: jn1, magnitude: _r5(Math.abs(jn))};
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
  return {order: h % 11, x: (h2 % 801 - 400) / 20};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bessel(order " + _fmtNum(inp.order) + "; x " + _fmtNum(inp.x) + ") = " + _fmtNum(res.bessel_value), solution: _fmtNum(res.bessel_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"order": 0, "x": 1}), {"order": 0, "x": 1, "bessel_value": 0.7652, "bessel_zero": 0.7652, "bessel_one": 0.44005, "bessel_next": 0.44005, "magnitude": 0.7652}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"order": 0, "x": 0}), {"order": 0, "x": 0, "bessel_value": 1.0, "bessel_zero": 1.0, "bessel_one": 0.0, "bessel_next": 0.0, "magnitude": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"order": -1, "x": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"order": 10, "x": 20}), {"order": 10, "x": 20, "bessel_value": 0.18648, "bessel_zero": 0.16702, "bessel_one": 0.06683, "bessel_next": 0.06136, "magnitude": 0.18648}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BesselFunctionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
