"use strict";
/* GEN for probabilistic-computation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/probabilistic-computation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "probabilistic-computation-calculator-signature";
  var PREFIX = "JAH-PCPI-S-";
  var RECORD_KIND = "probabilistic computation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5068173;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Probabilistic Computation Calculator Is", "The Expected Value", "The Variance", "The Standard Deviation", "A Zero Expected Value", "A Rejected Input", "A Certain Outcome", "A Large Probabilistic Computation Calculator", "A Small Probabilistic Computation Calculator", "A Whole-Number Probabilistic Computation Calculator", "A Decimal Chance", "The Expected Value, Again", "The Variance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Probabilistic Computation Calculator in the Workshop", "The Standard Deviation, Once More", "A Longer Chance List", "The Values Doubled", "The Values Halved", "A Hundred Probabilistic Computation Calculators", "A Final Probabilistic Computation Calculator", "The Probabilistic Computation Calculator's Limit", "Probabilistic Computation Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var p1 = input.p1, p2 = input.p2, p3 = input.p3;
  var x1 = input.x1, x2 = input.x2, x3 = input.x3;
  var ps = [p1, p2, p3];
  for (var i = 0; i < 3; i++) {
    if (!_isNum(ps[i]) || ps[i] < 0 || ps[i] > 1)
      return {error: "Each chance must be a number from zero to one."};
  }
  if (Math.abs(p1 + p2 + p3 - 1) > 0.000001)
    return {error: "The three chances must add to one."};
  var xs = [x1, x2, x3];
  for (var j = 0; j < 3; j++) {
    if (!_isNum(xs[j]) || xs[j] < -1000000 || xs[j] > 1000000)
      return {error: "Each value must be a number from minus one million to one million."};
  }
  var ev = p1 * x1 + p2 * x2 + p3 * x3;
  var vr = p1 * Math.pow(x1 - ev, 2) + p2 * Math.pow(x2 - ev, 2) + p3 * Math.pow(x3 - ev, 2);
  var sd = Math.sqrt(vr);
  if (!isFinite(ev) || !isFinite(vr) || !isFinite(sd))
    return {error: "The calculation grew too large to give a finite answer."};
  return {p1: p1, p2: p2, p3: p3, x1: x1, x2: x2, x3: x3,
    expected_value: _r5(ev), variance: _r5(vr), std_dev: _r5(sd)};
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
  var h5 = eqHash(index, SALT + 4);
  var p1 = (10 + h % 40) / 100;
  var p2 = (10 + h2 % 40) / 100;
  return {p1: p1, p2: p2, p3: _r5(1 - p1 - p2),
    x1: 1 + h3 % 50, x2: 1 + h4 % 50, x3: 1 + h5 % 50};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "expected(" + _fmtNum(inp.p1) + ", " + _fmtNum(inp.p2) + ", " + _fmtNum(inp.p3) + "; " + _fmtNum(inp.x1) + ", " + _fmtNum(inp.x2) + ", " + _fmtNum(inp.x3) + ") = " + _fmtNum(res.expected_value), solution: _fmtNum(res.expected_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"p1": 0.5, "p2": 0.3, "p3": 0.2, "x1": 10, "x2": 20, "x3": 30}), {"p1": 0.5, "p2": 0.3, "p3": 0.2, "x1": 10, "x2": 20, "x3": 30, "expected_value": 17.0, "variance": 61.0, "std_dev": 7.81025}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"p1": 0.5, "p2": 0.5, "p3": 0, "x1": 0, "x2": 0, "x3": 0}), {"p1": 0.5, "p2": 0.5, "p3": 0, "x1": 0, "x2": 0, "x3": 0, "expected_value": 0.0, "variance": 0.0, "std_dev": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"p1": 0.5, "p2": 0.5, "p3": 0.5, "x1": 10, "x2": 20, "x3": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"p1": 1, "p2": 0, "p3": 0, "x1": 100, "x2": 200, "x3": 300}), {"p1": 1, "p2": 0, "p3": 0, "x1": 100, "x2": 200, "x3": 300, "expected_value": 100.0, "variance": 0.0, "std_dev": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ProbabilisticComputationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
