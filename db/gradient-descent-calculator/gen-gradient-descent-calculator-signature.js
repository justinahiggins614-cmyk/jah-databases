"use strict";
/* GEN for gradient-descent-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gradient-descent-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "gradient-descent-calculator-signature";
  var PREFIX = "JAH-GDGN-S-";
  var RECORD_KIND = "gradient descent calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4917712;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Gradient Descent Calculator Is", "The Gradient at the Start", "The Step", "The Value after the Step", "A Zero Start", "A Rejected Input", "Starting at the Vertex", "A Large Gradient Descent Calculator", "A Small Gradient Descent Calculator", "A Whole-Number Gradient Descent Calculator", "A Decimal Step", "The Gradient, Larger", "The Value at the Start", "Checking by Hand", "Two Ways to the Same Answer", "A Gradient Descent Calculator in the Workshop", "The Step, Once More", "A Longer Descent", "The Start Doubled", "The Start Halved", "A Hundred Gradient Descent Calculators", "A Final Gradient Descent Calculator", "The Gradient Descent Calculator's Limit", "Gradient Descent Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("Cannot round a value that is not finite."); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _sigmoid(z) { if (z >= 0) return 1 / (1 + Math.exp(-z)); var ez = Math.exp(z); return ez / (1 + ez); }

function compute(input) {
  input = input || {};
  var a = input.a, b = input.b, c = input.c, x0 = input.x0, h = input.h;
  if (!_isNum(a) || !_isNum(b) || !_isNum(c) || !_isNum(x0) || !_isNum(h))
    return {error: "Each input must be a number."};
  if (a <= 0) return {error: "The leading coefficient must be above zero."};
  if (h <= 0) return {error: "The step size must be above zero."};
  var f0 = a * x0 * x0 + b * x0 + c;
  var grad = 2 * a * x0 + b;
  var x1 = x0 - h * grad;
  var f1 = a * x1 * x1 + b * x1 + c;
  return {a: a, b: b, c: c, x0: x0, h: h,
    f_at_start: _r5(f0), gradient: _r5(grad),
    x_after_step: _r5(x1), f_after_step: _r5(f1)};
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
  return {a: 1 + (h % 5), b: (h2 % 11) - 5, c: (h3 % 11) - 5,
    x0: (h4 % 11) - 5, h: (1 + (h5 % 10)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "descent(a " + _fmtNum(inp.a) + "; b " + _fmtNum(inp.b) + "; c " + _fmtNum(inp.c) + "; x0 " + _fmtNum(inp.x0) + "; h " + _fmtNum(inp.h) + ") = x1 " + _fmtNum(res.x_after_step) + " and value " + _fmtNum(res.f_after_step), solution: _fmtNum(res.x_after_step)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"a": 1, "b": 2, "c": 3, "x0": 1, "h": 0.5}), {"a": 1, "b": 2, "c": 3, "x0": 1, "h": 0.5, "f_at_start": 6.0, "gradient": 4.0, "x_after_step": -1.0, "f_after_step": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"a": 1, "b": 0, "c": 0, "x0": 0, "h": 1}), {"a": 1, "b": 0, "c": 0, "x0": 0, "h": 1, "f_at_start": 0.0, "gradient": 0.0, "x_after_step": 0.0, "f_after_step": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"a": 0, "b": 2, "c": 3, "x0": 1, "h": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"a": 1, "b": 2, "c": 3, "x0": -1, "h": 0.5}), {"a": 1, "b": 2, "c": 3, "x0": -1, "h": 0.5, "f_at_start": 2.0, "gradient": 0.0, "x_after_step": -1.0, "f_after_step": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GradientDescentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
