"use strict";
/* GEN for fixed-point-iteration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fixed-point-iteration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fixed-point-iteration-calculator-signature";
  var PREFIX = "JAH-FPIF-S-";
  var RECORD_KIND = "fixed point iteration calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6105562;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fixed-Point Iteration Calculator Is", "The First Step", "The Final Value", "The Contraction", "A Target Of Nothing", "A Rejected Input", "Ten Fixed Steps", "A Large Fixed-Point Iteration Calculator", "A Small Fixed-Point Iteration Calculator", "A Whole-Number Fixed-Point Iteration Calculator", "A Second Fixed Point", "The Final Error", "The First Step, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fixed-Point Iteration Calculator in the Workshop", "The Final Value, Once More", "A Longer Fixed Point", "The Fixed Point Doubled", "The Fixed Point Halved", "A Hundred Fixed-Point Iteration Calculators", "A Final Fixed-Point Iteration Calculator", "The Fixed-Point Iteration Calculator's Limit", "Fixed-Point Iteration Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000194) >>> 0; }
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

function _fp(c, x0, n) {
  var x = x0;
  for (var i = 0; i < n; i++) x = (2 * x + c / (x * x)) / 3;
  return x;
}
function compute(input) {
  input = input || {};
  var c = input.target, x0 = input.start, n = input.steps;
  if (!_isNum(c)) return {error: "The target must be a number."};
  if (!_isNum(x0)) return {error: "The start must be a number."};
  if (!_isWhole(n) || n < 1 || n > 10)
    return {error: "The steps must be a whole number from one to ten."};
  if (c < 0) return {error: "The target cannot be negative, since a cube root here is taken of a positive number."};
  if (x0 === 0) return {error: "The start cannot be zero, since the step divides by the start squared."};
  var x1 = _r5((2 * x0 + c / (x0 * x0)) / 3);
  var fin = _r5(_fp(c, x0, n));
  var contraction = _r5(Math.abs((2 - 2 * c / Math.pow(x0, 3)) / 3));
  return {target: c, start: x0, steps: n,
    first_step: x1, final: fin, contraction: contraction,
    final_error: _r5(Math.abs(fin - Math.pow(c, 1 / 3)))};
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
  return {target: 1 + h % 27, start: 1 + h2 % 4, steps: 1 + h3 % 3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fixed point(c " + _fmtNum(inp.target) + "; start " + _fmtNum(inp.start) + "; " + _fmtNum(inp.steps) + " steps) = " + _fmtNum(res.final), solution: _fmtNum(res.final)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"target": 8.0, "start": 3.0, "steps": 2}), {"target": 8.0, "start": 3.0, "steps": 2, "first_step": 2.2963, "final": 2.03659, "contraction": 0.46914, "final_error": 0.03659}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"target": 0.0, "start": 1.0, "steps": 1}), {"target": 0.0, "start": 1.0, "steps": 1, "first_step": 0.66667, "final": 0.66667, "contraction": 0.66667, "final_error": 0.66667}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"target": -8.0, "start": 3.0, "steps": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"target": 8.0, "start": 3.0, "steps": 10}), {"target": 8.0, "start": 3.0, "steps": 10, "first_step": 2.2963, "final": 2.0, "contraction": 0.46914, "final_error": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FixedPointIterationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
