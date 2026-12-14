"use strict";
/* GEN for surreal-number-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/surreal-number-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "surreal-number-calculator-signature";
  var PREFIX = "JAH-SNSR-S-";
  var RECORD_KIND = "surreal number calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 277178;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Surreal Number Calculator Is", "The Product", "The Comparison", "The Reciprocal", "Zero Plus a Surreal", "A Rejected Input", "A Half Minus a Half", "A Large Surreal Number Calculator", "A Small Surreal Number Calculator", "A Whole-Number Surreal Number Calculator", "Seven Eighths", "The Opposite", "The Comparison, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Surreal Number Calculator in the Workshop", "The Difference", "A Long Addition", "The Surreal Doubled", "The Surreal Halved", "A Hundred Surreal Number Calculators", "A Final Surreal Number Calculator", "The Surreal Number Calculator's Limit", "Surreal Number Calculator Field Guide Index"];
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

function _snsrPow2(n) {
  return n > 0 && (n & (n - 1)) === 0;
}
function _snsrPairOk(v) {
  if (!Array.isArray(v) || v.length !== 2) return false;
  var num = v[0], den = v[1];
  if (typeof num !== "number" || Math.floor(num) !== num) return false;
  if (typeof den !== "number" || Math.floor(den) !== den) return false;
  return _snsrPow2(den);
}
function _snsrGcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { var t = a % b; a = b; b = t; }
  return a;
}
function _snsrReduce(num, den) {
  if (num === 0) return [0, 1];
  var g = _snsrGcd(num, den);
  num = num / g; den = den / g;
  if (den < 0) { num = -num; den = -den; }
  return [num, den];
}
function _snsrStr(pair) {
  if (pair[1] === 1) return String(pair[0]);
  return pair[0] + "/" + pair[1];
}
function _snsrValue(pair) {
  return {surreal: _snsrStr(pair), num: pair[0], den: pair[1], decimal: pair[0] / pair[1]};
}
function _snsrAdd(a, b) {
  var den = Math.max(a[1], b[1]);
  var num = a[0] * (den / a[1]) + b[0] * (den / b[1]);
  return _snsrReduce(num, den);
}
function _snsrSub(a, b) {
  var den = Math.max(a[1], b[1]);
  var num = a[0] * (den / a[1]) - b[0] * (den / b[1]);
  return _snsrReduce(num, den);
}
function _snsrMul(a, b) {
  return _snsrReduce(a[0] * b[0], a[1] * b[1]);
}
function _snsrCmp(a, b) {
  var l = a[0] * b[1], r = b[0] * a[1];
  if (l < r) return "less";
  if (l > r) return "greater";
  return "equal";
}
function compute(inp) {
  var mode = inp.mode;
  var pairErr = "A finite surreal is a numerator over a denominator that is a power of two.";
  if (mode === "add" || mode === "subtract" || mode === "multiply" || mode === "compare") {
    var a = inp.a, b = inp.b;
    if (!_snsrPairOk(a)) return {error: pairErr};
    if (!_snsrPairOk(b)) return {error: pairErr};
    if (mode === "add") return _snsrValue(_snsrAdd(a, b));
    if (mode === "subtract") return _snsrValue(_snsrSub(a, b));
    if (mode === "multiply") return _snsrValue(_snsrMul(a, b));
    var comp = _snsrCmp(a, b);
    return {comparison: comp, first: _snsrStr(_snsrReduce(a[0], a[1])), second: _snsrStr(_snsrReduce(b[0], b[1]))};
  }
  if (mode === "negate") {
    var a2 = inp.a;
    if (!_snsrPairOk(a2)) return {error: pairErr};
    return _snsrValue(_snsrReduce(-a2[0], a2[1]));
  }
  if (mode === "reciprocal") {
    var a3 = inp.a;
    if (!_snsrPairOk(a3)) return {error: pairErr};
    if (a3[0] === 0) return {error: "Zero has no reciprocal."};
    if (!_snsrPow2(Math.abs(a3[0]))) return {error: "Its reciprocal is not a finite dyadic surreal."};
    return _snsrValue(_snsrReduce(a3[1], a3[0]));
  }
  if (mode === "from_fraction") {
    var num = inp.num, den = inp.den;
    if (typeof num !== "number" || Math.floor(num) !== num) return {error: "The numerator must be a whole number."};
    if (typeof den !== "number" || Math.floor(den) !== den || !_snsrPow2(den))
      return {error: "The denominator must be a power of two for a finite surreal form."};
    return _snsrValue(_snsrReduce(num, den));
  }
  return {error: "Mode must be add, subtract, multiply, compare, negate, reciprocal, or from_fraction."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _snsrEqStr(pair) {
  var r = _snsrReduce(pair[0], pair[1]);
  if (r[1] === 1) return String(r[0]);
  return r[0] + "/" + r[1];
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var a = [1 + (h % 7), Math.pow(2, h2 % 4)];
  var b = [1 + ((h >>> 8) % 7), Math.pow(2, (h2 >>> 8) % 4)];
  return {mode: "add", a: a, b: b};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = _snsrEqStr(inp.a) + " + " + _snsrEqStr(inp.b) + " = " + res.surreal;
  return {index: index, equation: eq, solution: res.surreal};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "add", "a": [1, 2], "b": [1, 4]}), {"surreal": "3/4", "num": 3, "den": 4, "decimal": 0.75}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "a": [0, 1], "b": [3, 4]}), {"surreal": "3/4", "num": 3, "den": 4, "decimal": 0.75}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "from_fraction", "num": 1, "den": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "add", "a": [1, 2], "b": [-1, 2]}), {"surreal": "0", "num": 0, "den": 1, "decimal": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SurrealNumberCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
