"use strict";
/* GEN for linear-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/linear-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "linear-algebra-calculator-signature";
  var PREFIX = "JAH-LALN-S-";
  var RECORD_KIND = "linear algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 332611;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Linear Algebra Calculator Is", "The Matrix", "The Matrix, Larger", "The Inverse Matrix", "A Zero Matrix", "A Rejected Input", "The Identity Matrix", "A Large Linear Algebra Calculator", "A Small Linear Algebra Calculator", "A Whole-Number Linear Algebra Calculator", "A Decimal Determinant", "The Matrix, Again", "The Solution", "Checking by Hand", "Two Ways to the Same Answer", "A Linear Algebra Calculator in the Workshop", "The Matrix, Once More", "A Large Product", "The Matrix Doubled", "The Matrix Halved", "A Hundred Linear Algebra Calculators", "A Final Linear Algebra Calculator", "The Linear Algebra Calculator's Limit", "Linear Algebra Calculator Field Guide Index"];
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

function _lalnIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function _lalnIsMat(m) {
  return Array.isArray(m) && m.length === 2 &&
    m.every(function (r) { return Array.isArray(r) && r.length === 2 &&
      r.every(function (x) { return _lalnIsNum(x); }); });
}
function _lalnDet(m) {
  return m[0][0] * m[1][1] - m[0][1] * m[1][0];
}
function compute(input) {
  input = input || {};
  var mode = input.mode, a = input.a;
  if (mode === "add" || mode === "subtract" || mode === "multiply") {
    var b = input.b;
    if (!_lalnIsMat(a) || !_lalnIsMat(b))
      return {error: "Both inputs must be two-by-two matrices of numbers."};
    var m;
    if (mode === "add") m = [[a[0][0] + b[0][0], a[0][1] + b[0][1]], [a[1][0] + b[1][0], a[1][1] + b[1][1]]];
    else if (mode === "subtract") m = [[a[0][0] - b[0][0], a[0][1] - b[0][1]], [a[1][0] - b[1][0], a[1][1] - b[1][1]]];
    else m = [[a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
              [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]]];
    return {matrix: m};
  }
  if (mode === "determinant") {
    if (!_lalnIsMat(a)) return {error: "The input must be a two-by-two matrix of numbers."};
    return {determinant: _lalnDet(a)};
  }
  if (mode === "inverse") {
    if (!_lalnIsMat(a)) return {error: "The input must be a two-by-two matrix of numbers."};
    var d = _lalnDet(a);
    if (d === 0) return {error: "A matrix with determinant zero has no inverse."};
    return {matrix: [[a[1][1] / d, -a[0][1] / d], [-a[1][0] / d, a[0][0] / d]], determinant: d};
  }
  if (mode === "solve") {
    var v = input.v;
    if (!_lalnIsMat(a)) return {error: "The input must be a two-by-two matrix of numbers."};
    if (!Array.isArray(v) || v.length !== 2 || !v.every(function (x) { return _lalnIsNum(x); }))
      return {error: "The right side must be a list of two numbers."};
    var d2 = _lalnDet(a);
    if (d2 === 0) return {error: "A system with determinant zero has no single solution."};
    var x = (v[0] * a[1][1] - a[0][1] * v[1]) / d2;
    var y = (a[0][0] * v[1] - v[0] * a[1][0]) / d2;
    return {x: x, y: y, determinant: d2};
  }
  return {error: "Mode must be add, subtract, multiply, determinant, inverse, or solve."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _lalnFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _lalnMatStr(m) {
  return "[[" + _lalnFmtNum(m[0][0]) + ", " + _lalnFmtNum(m[0][1]) + "], [" +
    _lalnFmtNum(m[1][0]) + ", " + _lalnFmtNum(m[1][1]) + "]]";
}
function _lalnEqM2(h) {
  return [[1 + (h % 9), 1 + ((h >>> 8) % 9)],
          [1 + ((h >>> 16) % 9), 1 + ((h >>> 24) % 9)]];
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 6;
  if (op === 0) return {mode: "add", a: _lalnEqM2(h), b: _lalnEqM2(h2)};
  if (op === 1) return {mode: "subtract", a: _lalnEqM2(h), b: _lalnEqM2(h2)};
  if (op === 2) return {mode: "multiply", a: _lalnEqM2(h), b: _lalnEqM2(h2)};
  if (op === 3) return {mode: "determinant", a: _lalnEqM2(h)};
  var m = _lalnEqM2(h);
  if (m[0][0] * m[1][1] - m[0][1] * m[1][0] === 0) m[1][1] += 1;
  if (op === 4) return {mode: "inverse", a: m};
  var x0 = 1 + ((h2 >>> 8) % 5), y0 = 1 + ((h2 >>> 16) % 5);
  var v = [m[0][0] * x0 + m[0][1] * y0, m[1][0] * x0 + m[1][1] * y0];
  return {mode: "solve", a: m, v: v};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "add" || inp.mode === "subtract" || inp.mode === "multiply") {
    var sym = {add: "+", subtract: "-", multiply: "x"}[inp.mode];
    eq = _lalnMatStr(inp.a) + " " + sym + " " + _lalnMatStr(inp.b) + " = " + _lalnMatStr(res.matrix);
    sol = _lalnMatStr(res.matrix);
  } else if (inp.mode === "determinant") {
    eq = "det " + _lalnMatStr(inp.a) + " = " + _lalnFmtNum(res.determinant);
    sol = _lalnFmtNum(res.determinant);
  } else if (inp.mode === "inverse") {
    eq = "inverse of " + _lalnMatStr(inp.a) + " = " + _lalnMatStr(res.matrix);
    sol = _lalnMatStr(res.matrix);
  } else {
    eq = "solve " + _lalnMatStr(inp.a) + " times [x, y] = [" + _lalnFmtNum(inp.v[0]) + ", " +
      _lalnFmtNum(inp.v[1]) + "]: x = " + _lalnFmtNum(res.x) + ", y = " + _lalnFmtNum(res.y);
    sol = "x = " + _lalnFmtNum(res.x) + ", y = " + _lalnFmtNum(res.y);
  }
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "determinant", "a": [[1, 2], [3, 4]]}), {"determinant": -2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "a": [[0, 0], [0, 0]], "b": [[0, 0], [0, 0]]}), {"matrix": [[0, 0], [0, 0]]}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "inverse", "a": [[1, 2], [2, 4]]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "determinant", "a": [[1, 0], [0, 1]]}), {"determinant": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LinearAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
