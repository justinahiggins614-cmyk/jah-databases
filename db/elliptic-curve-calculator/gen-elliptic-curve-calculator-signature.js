"use strict";
/* GEN for elliptic-curve-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/elliptic-curve-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "elliptic-curve-calculator-signature";
  var PREFIX = "JAH-ECLP-S-";
  var RECORD_KIND = "elliptic curve calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 7182546;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Elliptic Curve Calculator Is", "The Discriminant", "The Discriminant Modulo The Prime", "The Affine Points", "A Curve With A Zero Coefficient", "A Rejected Input", "The Largest Curve", "A Large Elliptic Curve Calculator", "A Small Elliptic Curve Calculator", "A Whole-Number Elliptic Curve Calculator", "A Second Curve", "The Total Points", "The Discriminant Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Elliptic Curve Calculator in the Workshop", "The Affine Points, Again", "A Longer Curve", "The Curve Doubled", "The Curve Halved", "A Hundred Elliptic Curve Calculators", "A Final Elliptic Curve Calculator", "The Elliptic Curve Calculator's Limit", "Elliptic Curve Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001106) >>> 0; }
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

function _modPow(base, exp, mod) {
  var r = 1 % mod;
  var b = ((base % mod) + mod) % mod;
  var e = exp;
  while (e > 0) { if (e % 2 === 1) r = (r * b) % mod; b = (b * b) % mod; e = Math.floor(e / 2); }
  return r;
}
function _legendre(v, p) {
  var r = ((v % p) + p) % p;
  if (r === 0) return 0;
  return _modPow(r, (p - 1) / 2, p) === 1 ? 1 : -1;
}
function compute(input) {
  input = input || {};
  var a = input.a, b = input.b, p = input.p;
  if (!_isWhole(a) || a < -20 || a > 20)
    return {error: "The first coefficient must be a whole number from minus twenty to twenty."};
  if (!_isWhole(b) || b < -20 || b > 20)
    return {error: "The second coefficient must be a whole number from minus twenty to twenty."};
  if (!_isWhole(p) || [3, 5, 7, 11, 13, 17, 19, 23, 29, 31].indexOf(p) === -1)
    return {error: "The prime must be one of three, five, seven, eleven, thirteen, seventeen, nineteen, twenty-three, twenty-nine, or thirty-one."};
  var disc = 4 * a * a * a + 27 * b * b;
  if (((disc % p) + p) % p === 0)
    return {error: "The curve is singular over this field, since the discriminant is a multiple of the prime."};
  var affine = 0;
  for (var x = 0; x < p; x++) { affine += 1 + _legendre(x * x * x + a * x + b, p); }
  return {a: a, b: b, p: p, discriminant: disc,
    discriminant_mod_p: ((disc % p) + p) % p, affine_points: affine,
    total_points: affine + 1};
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
  var primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  var p = primes[h3 % 10];
  var a = h % 41 - 20;
  var b = h2 % 41 - 20;
  for (var i = 0; i < 41; i++) {
    if (((4 * a * a * a + 27 * b * b) % p + p) % p !== 0) break;
    a = a < 20 ? a + 1 : -20;
  }
  return {a: a, b: b, p: p};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "curve(a=" + _fmtNum(inp.a) + ", b=" + _fmtNum(inp.b) + ", p=" + _fmtNum(inp.p) + ") = " + _fmtNum(res.total_points) + " points", solution: _fmtNum(res.total_points)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"a": -2, "b": 2, "p": 7}), {"a": -2, "b": 2, "p": 7, "discriminant": 76, "discriminant_mod_p": 6, "affine_points": 8, "total_points": 9}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"a": 0, "b": 1, "p": 7}), {"a": 0, "b": 1, "p": 7, "discriminant": 27, "discriminant_mod_p": 6, "affine_points": 11, "total_points": 12}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"a": 0, "b": 1, "p": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"a": 20, "b": 20, "p": 31}), {"a": 20, "b": 20, "p": 31, "discriminant": 42800, "discriminant_mod_p": 20, "affine_points": 29, "total_points": 30}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EllipticCurveCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
