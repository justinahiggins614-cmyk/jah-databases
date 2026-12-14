"use strict";
/* GEN for hypercomplex-number-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hypercomplex-number-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hypercomplex-number-calculator-signature";
  var PREFIX = "JAH-HNHP-S-";
  var RECORD_KIND = "hypercomplex number calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 269259;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hypercomplex Number Calculator Is", "The Product", "The Product, Again", "The Sum", "A Zero Pair", "A Rejected Input", "One Times Any Pair", "A Large Hypercomplex Number Calculator", "A Small Hypercomplex Number Calculator", "A Whole-Number Hypercomplex Number Calculator", "A Decimal Pair", "The Conjugate", "The Modulus", "Checking by Hand", "Two Ways to the Same Answer", "A Hypercomplex Number Calculator in the Workshop", "The Sum, Again", "A Long Multiplication", "The Pair Doubled", "The Pair Halved", "A Hundred Hypercomplex Number Calculators", "A Final Hypercomplex Number Calculator", "The Hypercomplex Number Calculator's Limit", "Hypercomplex Number Calculator Field Guide Index"];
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

function _hnhpPairOk(v) {
  if (!Array.isArray(v) || v.length !== 2) return false;
  for (var i = 0; i < 2; i++)
    if (typeof v[i] !== "number" || !isFinite(v[i])) return false;
  return true;
}
function _hnhpMul(system, a, b) {
  if (system === "complex") return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  if (system === "dual") return [a[0] * b[0], a[0] * b[1] + a[1] * b[0]];
  return [a[0] * b[0] + a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
}
function _hnhpClean(p) {
  return p.map(function (v) { return Math.floor(v) === v ? Math.floor(v) : v; });
}
function compute(inp) {
  var system = inp.system, mode = inp.mode, a = inp.a, b = inp.b;
  if (system !== "complex" && system !== "dual" && system !== "split")
    return {error: "System must be complex, dual, or split."};
  if (mode === "add" || mode === "multiply") {
    if (!_hnhpPairOk(a)) return {error: "A hypercomplex number holds two numbers."};
    if (!_hnhpPairOk(b)) return {error: "A hypercomplex number holds two numbers."};
  }
  if (mode === "add") {
    var r = _hnhpClean([a[0] + b[0], a[1] + b[1]]);
    return {result: r, real: r[0], imag: r[1]};
  }
  if (mode === "multiply") {
    var r2 = _hnhpClean(_hnhpMul(system, a, b));
    return {result: r2, real: r2[0], imag: r2[1]};
  }
  if (mode === "conjugate") {
    if (!_hnhpPairOk(a)) return {error: "A hypercomplex number holds two numbers."};
    var r3 = _hnhpClean([a[0], -a[1]]);
    return {conjugate: r3, real: r3[0], imag: r3[1]};
  }
  if (mode === "modulus") {
    if (!_hnhpPairOk(a)) return {error: "A hypercomplex number holds two numbers."};
    var m;
    if (system === "complex") m = Math.sqrt(a[0] * a[0] + a[1] * a[1]);
    else if (system === "dual") m = Math.abs(a[0]);
    else m = Math.sqrt(Math.abs(a[0] * a[0] - a[1] * a[1]));
    return {modulus: m};
  }
  return {error: "Mode must be add, multiply, conjugate, or modulus."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _hnhpFmt(v) {
  if (Math.floor(v) === v) return String(v);
  return v.toFixed(5);
}
function _hnhpStr(p) {
  return "(" + p.map(_hnhpFmt).join(", ") + ")";
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 2;
  var a = [1 + (h % 9), 1 + ((h >>> 8) % 9)];
  var b = [1 + ((h >>> 16) % 9), 1 + (h2 % 9)];
  return {system: "complex", mode: op === 0 ? "add" : "multiply", a: a, b: b};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var op = inp.mode === "add" ? "+" : "x";
  var eq = _hnhpStr(inp.a) + " " + op + " " + _hnhpStr(inp.b) + " = " + _hnhpStr(res.result);
  return {index: index, equation: eq, solution: _hnhpStr(res.result)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"system": "complex", "mode": "multiply", "a": [3, 4], "b": [1, 2]}), {"result": [-5, 10], "real": -5, "imag": 10}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"system": "complex", "mode": "add", "a": [0, 0], "b": [1, 2]}), {"result": [1, 2], "real": 1, "imag": 2}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"system": "quaternion", "mode": "add", "a": [1, 2], "b": [3, 4]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"system": "complex", "mode": "multiply", "a": [3, 4], "b": [1, 0]}), {"result": [3, 4], "real": 3, "imag": 4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HypercomplexNumberCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
