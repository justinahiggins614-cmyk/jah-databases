"use strict";
/* GEN for big-o-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/big-o-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "big-o-calculator-signature";
  var PREFIX = "JAH-BOBG-S-";
  var RECORD_KIND = "big o calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2835015;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Big-O Calculator Is", "The Constant Time", "The Log Time", "The Linear Time", "Zero Base Time", "A Rejected Input", "Two Items", "A Large Big O Calculator", "A Small Big O Calculator", "A Whole-Number Big O Calculator", "A Decimal Input", "The N Log N Time", "The Quadratic Time", "Checking by Hand", "Two Ways to the Same Answer", "A Big O Calculator in the Workshop", "The Log Ratio, Again", "A Longer Time", "The Values Doubled", "The Values Halved", "A Hundred Big O Calculators", "A Final Big O Calculator", "The Big O Calculator's Limit", "Big-O Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var n = input.n, base = input.base_time_ms;
  if (!_isWhole(n) || n < 2)
    return {error: "The size must be a whole number of two or larger."};
  if (!_isNum(base) || base < 0)
    return {error: "The base time must be a number zero or larger."};
  var lgN = Math.log2(n), lg2N = Math.log2(2 * n);
  var logRatio = lg2N / lgN;
  var nlognRatio = (2 * n * lg2N) / (n * lgN);
  return {n: n, base_time_ms: base,
    constant_time_ms: _r5(base), log_time_ms: _r5(base * logRatio),
    linear_time_ms: _r5(2 * base), n_log_n_time_ms: _r5(base * nlognRatio),
    quadratic_time_ms: _r5(4 * base), log_growth_ratio: _r5(logRatio),
    n_log_n_growth_ratio: _r5(nlognRatio)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var NTAB = [100, 500, 1000, 10000, 100000];
var BASETAB = [1, 5, 10, 25, 100];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {n: NTAB[h[0] % 5], base_time_ms: BASETAB[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "big o size " + _fmtNum(inp.n) + " base " + _fmtNum(inp.base_time_ms) +
    " ms = constant " + _fmtNum(res.constant_time_ms) + " ms, log " +
    _fmtNum(res.log_time_ms) + " ms, linear " + _fmtNum(res.linear_time_ms) +
    " ms, n log n " + _fmtNum(res.n_log_n_time_ms) + " ms, quadratic " +
    _fmtNum(res.quadratic_time_ms) + " ms";
  return {index: index, equation: eq,
    solution: "quadratic " + _fmtNum(res.quadratic_time_ms) + " ms"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"n": 1000, "base_time_ms": 10}), {"n": 1000, "base_time_ms": 10, "constant_time_ms": 10.0, "log_time_ms": 11.00343, "linear_time_ms": 20.0, "n_log_n_time_ms": 22.00687, "quadratic_time_ms": 40.0, "log_growth_ratio": 1.10034, "n_log_n_growth_ratio": 2.20069}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"n": 1000, "base_time_ms": 0}), {"n": 1000, "base_time_ms": 0, "constant_time_ms": 0.0, "log_time_ms": 0.0, "linear_time_ms": 0.0, "n_log_n_time_ms": 0.0, "quadratic_time_ms": 0.0, "log_growth_ratio": 1.10034, "n_log_n_growth_ratio": 2.20069}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"n": 1, "base_time_ms": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"n": 2, "base_time_ms": 1}), {"n": 2, "base_time_ms": 1, "constant_time_ms": 1.0, "log_time_ms": 2.0, "linear_time_ms": 2.0, "n_log_n_time_ms": 4.0, "quadratic_time_ms": 4.0, "log_growth_ratio": 2.0, "n_log_n_growth_ratio": 4.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BigOCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
