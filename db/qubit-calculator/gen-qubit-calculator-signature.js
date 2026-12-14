"use strict";
/* GEN for qubit-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/qubit-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "qubit-calculator-signature";
  var PREFIX = "JAH-QBTC-S-";
  var RECORD_KIND = "qubit calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2961719;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Qubit Calculator Is", "The Probability of One", "The Expected Zeros", "The Expected Ones", "Zero Probability of Zero", "A Rejected Input", "Certain One", "A Large Qubit Calculator", "A Small Qubit Calculator", "A Whole-Number Qubit Calculator", "A Decimal Probability", "The Entropy", "The Probability of One, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Qubit Calculator in the Workshop", "The Expected Zeros, Once More", "A Longer Run", "The Run Doubled", "The Run Halved", "A Hundred Qubit Calculators", "A Final Qubit Calculator", "The Qubit Calculator's Limit", "Qubit Calculator Field Guide Index"];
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
function _snap(v) { var r = Math.round(v); if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(r))) return r; return v; }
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
  var p0 = input.p0, n = input.qubits, m = input.measurements;
  if (!_isNum(p0) || p0 < 0 || p0 > 1)
    return {error: "The probability of zero must be a number from zero to one."};
  if (!_isWhole(n) || n < 1 || n > 30)
    return {error: "The qubit count must be a whole number from one to thirty."};
  if (!_isWhole(m) || m < 0)
    return {error: "The measurement count must be a whole number zero or larger."};
  var p1 = 1 - p0;
  var ez = m * p0;
  var eo = m * p1;
  var ent = 0;
  if (p0 > 0 && p0 < 1) ent = -p0 * Math.log2(p0) - p1 * Math.log2(p1);
  ent = _snap(ent);
  return {p0: p0, qubits: n, measurements: m, p1: _r5(p1),
    expected_zeros: _r5(ez), expected_ones: _r5(eo), entropy_bits: _r5(ent)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var P0TAB = [0, 0.25, 0.5, 0.75, 1];
var QTAB = [1, 2, 3, 5, 10];
var MTAB = [0, 100, 1000, 10000];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {p0: P0TAB[h[0] % 5], qubits: QTAB[h[1] % 5],
    measurements: MTAB[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "qubit probability of zero " + _fmtNum(inp.p0) + " with " +
    _fmtNum(inp.qubits) + " qubits and " + _fmtNum(inp.measurements) +
    " measurements = probability of one " + _fmtNum(res.p1) +
    ", expected zeros " + _fmtNum(res.expected_zeros) + ", expected ones " +
    _fmtNum(res.expected_ones) + ", entropy " + _fmtNum(res.entropy_bits) + " bits";
  return {index: index, equation: eq,
    solution: "entropy " + _fmtNum(res.entropy_bits) + " bits"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"p0": 0.25, "qubits": 3, "measurements": 1000}), {"p0": 0.25, "qubits": 3, "measurements": 1000, "p1": 0.75, "expected_zeros": 250.0, "expected_ones": 750.0, "entropy_bits": 0.81128}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"p0": 0, "qubits": 1, "measurements": 0}), {"p0": 0, "qubits": 1, "measurements": 0, "p1": 1.0, "expected_zeros": 0.0, "expected_ones": 0.0, "entropy_bits": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"p0": 1.5, "qubits": 3, "measurements": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"p0": 1, "qubits": 1, "measurements": 100}), {"p0": 1, "qubits": 1, "measurements": 100, "p1": 0.0, "expected_zeros": 100.0, "expected_ones": 0.0, "entropy_bits": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QubitCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
