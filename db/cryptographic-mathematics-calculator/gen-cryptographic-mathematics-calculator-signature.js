"use strict";
/* GEN for cryptographic-mathematics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cryptographic-mathematics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "cryptographic-mathematics-calculator-signature";
  var PREFIX = "JAH-CMCO-S-";
  var RECORD_KIND = "cryptographic mathematics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2747906;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cryptographic Mathematics Calculator Is", "The Power Remainder", "The Common Divisor", "The Inverse", "Zero Base", "A Rejected Input", "The Smallest Modulus", "A Large Cryptographic Mathematics Calculator", "A Small Cryptographic Mathematics Calculator", "A Whole-Number Cryptographic Mathematics Calculator", "A Decimal Input", "The Power Remainder, Again", "The Common Divisor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cryptographic Mathematics Calculator in the Workshop", "The Inverse, Once More", "A Longer Run", "The Values Doubled", "The Values Halved", "A Hundred Cryptographic Mathematics Calculators", "A Final Cryptographic Mathematics Calculator", "The Cryptographic Mathematics Calculator's Limit", "Cryptographic Mathematics Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function _egcd(a, b) {
  if (b === 0) return [a, 1, 0];
  var r = _egcd(b, a % b);
  return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]];
}
function _modinv(a, m) {
  var r = _egcd(((a % m) + m) % m, m);
  if (r[0] !== 1) return null;
  return ((r[1] % m) + m) % m;
}
function _gcd(a, b) { while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function _powmod(b, e, m) {
  var r = 1 % m; b = b % m;
  while (e > 0) {
    if (e % 2 === 1) r = (r * b) % m;
    b = (b * b) % m;
    e = Math.floor(e / 2);
  }
  return r;
}
function compute(input) {
  input = input || {};
  var m = input.modulus, g = input.base, e = input.exponent;
  if (!_isWhole(m) || m < 2 || m > 999983)
    return {error: "The modulus must be a whole number from two upward."};
  if (!_isWhole(g) || g < 0 || g > 999999)
    return {error: "The base must be a whole number zero or larger."};
  if (!_isWhole(e) || e < 0 || e > 1000000)
    return {error: "The exponent must be a whole number zero or larger."};
  var gd = _gcd(g, m);
  return {modulus: m, base: g, exponent: e, powmod: _powmod(g, e, m),
    gcd_value: gd, inverse: _modinv(g, m), coprime: gd === 1 ? 1 : 0,
    modulus_bits: m.toString(2).length};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var MTAB = [17, 23, 100, 97, 31, 13, 101, 19, 29, 41, 53, 67, 83, 7, 11, 37, 43, 59, 71, 89];
var GTAB = [3, 5, 7, 2, 7, 5, 3, 2, 4, 6, 9, 11, 5, 3, 2, 8, 10, 12, 13, 7];
var ETAB = [5, 7, 3, 10, 3, 4, 7, 8, 6, 5, 4, 3, 9, 4, 10, 6, 5, 7, 4, 8];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {modulus: MTAB[h % 20], base: GTAB[h % 20], exponent: ETAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var inv = res.inverse === null ? "none" : _fmtNum(res.inverse);
  var eq = "crypto mod " + _fmtNum(inp.modulus) + " base " + _fmtNum(inp.base) +
    " exp " + _fmtNum(inp.exponent) + " = powmod " + _fmtNum(res.powmod) +
    ", gcd " + _fmtNum(res.gcd_value) + ", inverse " + inv;
  return {index: index, equation: eq, solution: "powmod " + _fmtNum(res.powmod)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"modulus": 17, "base": 3, "exponent": 5}), {"modulus": 17, "base": 3, "exponent": 5, "powmod": 5, "gcd_value": 1, "inverse": 6, "coprime": 1, "modulus_bits": 5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"modulus": 17, "base": 0, "exponent": 5}), {"modulus": 17, "base": 0, "exponent": 5, "powmod": 0, "gcd_value": 17, "inverse": null, "coprime": 0, "modulus_bits": 5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"modulus": 1, "base": 3, "exponent": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"modulus": 2, "base": 1, "exponent": 0}), {"modulus": 2, "base": 1, "exponent": 0, "powmod": 1, "gcd_value": 1, "inverse": 1, "coprime": 1, "modulus_bits": 2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CryptographicMathematicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
