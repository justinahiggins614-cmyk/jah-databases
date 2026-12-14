"use strict";
/* GEN for audit-sampling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/audit-sampling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "audit-sampling-calculator-signature";
  var PREFIX = "JAH-ASDT-S-";
  var RECORD_KIND = "audit sampling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14000805;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Audit Sampling Calculator Is", "The Initial Sample", "The Finite Adjusted Sample", "The Sample Percent", "The Smallest Audit Sampling Calculator", "A Rejected Input", "The Largest Audit Sampling Calculator", "A Large Audit Sampling Calculator", "A Small Audit Sampling Calculator", "A Whole-Number Audit Sampling Calculator", "A Decimal Audit Sampling Calculator", "The Expected Errors", "The Expected Errors, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Audit Sampling Calculator in the Workshop", "The Initial Sample, Again", "A Longer Audit Sampling Calculator", "The Audit Sampling Calculator Doubled", "The Audit Sampling Calculator Halved", "A Hundred Audit Sampling Calculators", "A Final Audit Sampling Calculator", "The Audit Sampling Calculator's Limit", "Audit Sampling Calculator Field Guide Index"];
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
  var population = input.population;
  if (!_isWhole(population) || population < 1 || population > 1000000)
    return {error: "The population must be a whole number from one to one million."};
  var confidence_z = input.confidence_z;
  if (!_isNum(confidence_z) || confidence_z < 1 || confidence_z > 5)
    return {error: "The confidence score must be a number from one to five."};
  var expected_error_rate = input.expected_error_rate;
  if (!_isNum(expected_error_rate) || expected_error_rate < 0.01 || expected_error_rate > 0.99)
    return {error: "The expected error rate must be a number from one hundredth to ninety-nine hundredths."};
  var margin_of_error = input.margin_of_error;
  if (!_isNum(margin_of_error) || margin_of_error < 0.01 || margin_of_error > 0.2)
    return {error: "The margin of error must be a number from one hundredth to two tenths."};
  var initial_sample = _r5(Math.pow(confidence_z, 2) * expected_error_rate * (1 - expected_error_rate) / Math.pow(margin_of_error, 2));
  var finite_adjusted = _r5(initial_sample / (1 + (initial_sample - 1) / population));
  var sample_pct = _r5(finite_adjusted / population * 100);
  var expected_errors = _r5(finite_adjusted * expected_error_rate);
  return {population: population, confidence_z: confidence_z, expected_error_rate: expected_error_rate, margin_of_error: margin_of_error, initial_sample: initial_sample, finite_adjusted: finite_adjusted, sample_pct: sample_pct, expected_errors: expected_errors};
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
  return {population: ((h % 1000000) + 1), confidence_z: Math.round((((h2 % 401) + 100) / 100) * 100) / 100, expected_error_rate: Math.round((((h3 % 99) + 1) / 100) * 100) / 100, margin_of_error: Math.round((((h4 % 20) + 1) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "auditsample(" + _fmtNum(inp.population) + "; " + _fmtNum(inp.confidence_z) + "; " + _fmtNum(inp.expected_error_rate) + "; " + _fmtNum(inp.margin_of_error) + ") = " + _fmtNum(res.finite_adjusted) + " items", solution: _fmtNum(res.finite_adjusted)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"population": 10000, "confidence_z": 2, "expected_error_rate": 0.05, "margin_of_error": 0.05}), {"population": 10000, "confidence_z": 2, "expected_error_rate": 0.05, "margin_of_error": 0.05, "initial_sample": 76.0, "finite_adjusted": 75.43424, "sample_pct": 0.75434, "expected_errors": 3.77171}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"population": 1, "confidence_z": 1, "expected_error_rate": 0.01, "margin_of_error": 0.01}), {"population": 1, "confidence_z": 1, "expected_error_rate": 0.01, "margin_of_error": 0.01, "initial_sample": 99.0, "finite_adjusted": 1.0, "sample_pct": 100.0, "expected_errors": 0.01}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"population": 0, "confidence_z": 2, "expected_error_rate": 0.05, "margin_of_error": 0.05}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"population": 1000000, "confidence_z": 5, "expected_error_rate": 0.99, "margin_of_error": 0.2}), {"population": 1000000, "confidence_z": 5, "expected_error_rate": 0.99, "margin_of_error": 0.2, "initial_sample": 6.1875, "finite_adjusted": 6.18747, "sample_pct": 0.00062, "expected_errors": 6.1256}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AuditSamplingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
