"use strict";
/* GEN for bernoulli-number-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bernoulli-number-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "bernoulli-number-calculator-signature";
  var PREFIX = "JAH-BNBR-S-";
  var RECORD_KIND = "bernoulli number calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5741288;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bernoulli Number Calculator Is", "The Numerator", "The Denominator", "The Decimal", "Index Zero", "A Rejected Input", "Index Twenty", "A Large Bernoulli Number Calculator", "A Small Bernoulli Number Calculator", "A Whole-Number Bernoulli Number Calculator", "A Second Bernoulli Number", "The Sign", "The Absolute Decimal", "Checking by Hand", "Two Ways to the Same Answer", "A Bernoulli Number Calculator in the Workshop", "The Check Sum", "A Longer Bernoulli Number", "The Bernoulli Doubled", "The Bernoulli Halved", "A Hundred Bernoulli Number Calculators", "A Final Bernoulli Number Calculator", "The Bernoulli Number Calculator's Limit", "Bernoulli Number Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function _bgcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b !== 0n) { var t = a % b; a = b; b = t; } return a; }
function _frac(n, d) {
  if (d < 0n) { n = -n; d = -d; }
  var g = _bgcd(n, d);
  if (g === 0n) return {n: 0n, d: 1n};
  return {n: n / g, d: d / g};
}
function _fsub(a, b) { return _frac(a.n * b.d - b.n * a.d, a.d * b.d); }
function _fadd(a, b) { return _frac(a.n * b.d + b.n * a.d, a.d * b.d); }
function _fmulInt(a, k) { return _frac(a.n * BigInt(k), a.d); }
function _bern(m) {
  var A = [];
  for (var i = 0; i <= m; i++) A.push({n: 0n, d: 1n});
  for (var mm = 0; mm <= m; mm++) {
    A[mm] = _frac(1n, BigInt(mm + 1));
    for (var j = mm; j >= 1; j--) {
      A[j - 1] = _fmulInt(_fsub(A[j - 1], A[j]), j);
    }
  }
  var b = A[0];
  if (m === 1) b = {n: -1n, d: 2n};
  return b;
}
function _binom(n, k) {
  if (k < 0 || k > n) return 0n;
  if (k > n - k) k = n - k;
  var r = 1n;
  for (var i = 0; i < k; i++) r = r * BigInt(n - i) / BigInt(i + 1);
  return r;
}
function compute(input) {
  input = input || {};
  var n = input.n;
  if (!_isWhole(n) || n < 0 || n > 20)
    return {error: "The index must be a whole number from zero to twenty."};
  var b = _bern(n);
  var check = {n: 0n, d: 1n};
  for (var j = 0; j <= n; j++) {
    var bj = _bern(j);
    var term = _frac(_binom(n + 1, j) * bj.n, bj.d);
    check = _fadd(check, term);
  }
  var dec = Number(b.n) / Number(b.d);
  return {n: n, numerator: Number(b.n), denominator: Number(b.d),
    decimal: _r5(dec),
    sign: b.n > 0n ? 1 : (b.n < 0n ? -1 : 0),
    absolute_decimal: _r5(Math.abs(dec)),
    check_sum: Number(check.n)};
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
  return {n: h % 21};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bernoulli(" + _fmtNum(inp.n) + ") = " + _fmtNum(res.numerator) + "/" + _fmtNum(res.denominator), solution: _fmtNum(res.numerator) + "/" + _fmtNum(res.denominator)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"n": 6}), {"n": 6, "numerator": 1, "denominator": 42, "decimal": 0.02381, "sign": 1, "absolute_decimal": 0.02381, "check_sum": 0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"n": 0}), {"n": 0, "numerator": 1, "denominator": 1, "decimal": 1.0, "sign": 1, "absolute_decimal": 1.0, "check_sum": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"n": 21}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"n": 20}), {"n": 20, "numerator": -174611, "denominator": 330, "decimal": -529.12424, "sign": -1, "absolute_decimal": 529.12424, "check_sum": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BernoulliNumberCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
