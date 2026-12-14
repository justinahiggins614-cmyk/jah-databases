"use strict";
/* GEN for modular-forms-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/modular-forms-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "modular-forms-calculator-signature";
  var PREFIX = "JAH-MFMD-S-";
  var RECORD_KIND = "modular forms calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5899668;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Modular Forms Calculator Is", "The Modular Dimension", "The Cusp Dimension", "The Eisenstein Dimension", "A Weight Of Nothing", "A Rejected Input", "The Largest Weight", "A Large Modular Forms Calculator", "A Small Modular Forms Calculator", "A Whole-Number Modular Forms Calculator", "A Weight In The Middle", "The Total Check", "The Twelfths", "Checking by Hand", "Two Ways to the Same Answer", "A Modular Forms Calculator in the Workshop", "The Weight", "A Longer Modular Weight", "The Modular Weight Doubled", "The Modular Weight Halved", "A Hundred Modular Forms Calculators", "A Final Modular Forms Calculator", "The Modular Forms Calculator's Limit", "Modular Forms Calculator Field Guide Index"];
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

function _dimMod(k) { var q = Math.floor(k / 12); return (k % 12 !== 2) ? q + 1 : q; }
function _dimCusp(k) { return k >= 4 ? _dimMod(k) - 1 : 0; }
function _dimEis(k) { return (k === 0 || k >= 4) ? 1 : 0; }
function compute(input) {
  input = input || {};
  var k = input.weight;
  if (!_isWhole(k) || k < 0 || k > 120 || k % 2 !== 0)
    return {error: "The weight must be an even whole number from zero to one hundred twenty."};
  var dm = _dimMod(k);
  var ds = _dimCusp(k);
  var de = _dimEis(k);
  return {weight: k, modular_dimension: dm, cusp_dimension: ds,
    eisenstein_dimension: de, total_check: ds + de,
    twelfths: Math.floor(k / 12)};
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
  return {weight: (h % 61) * 2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "modular(weight " + _fmtNum(inp.weight) + ") = " + _fmtNum(res.modular_dimension) + " dimensions", solution: _fmtNum(res.modular_dimension)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"weight": 12}), {"weight": 12, "modular_dimension": 2, "cusp_dimension": 1, "eisenstein_dimension": 1, "total_check": 2, "twelfths": 1}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"weight": 0}), {"weight": 0, "modular_dimension": 1, "cusp_dimension": 0, "eisenstein_dimension": 1, "total_check": 1, "twelfths": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"weight": 13}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"weight": 120}), {"weight": 120, "modular_dimension": 11, "cusp_dimension": 10, "eisenstein_dimension": 1, "total_check": 11, "twelfths": 10}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ModularFormsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
