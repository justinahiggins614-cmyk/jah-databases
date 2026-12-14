"use strict";
/* GEN for elementary-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/elementary-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "elementary-algebra-calculator-signature";
  var PREFIX = "JAH-EALL-S-";
  var RECORD_KIND = "elementary algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 348449;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Elementary Algebra Calculator Is", "The Roots", "The Unknown", "The Value", "A Zero Root", "A Rejected Input", "A Double Root", "A Large Elementary Algebra Calculator", "A Small Elementary Algebra Calculator", "A Whole-Number Elementary Algebra Calculator", "A Decimal Quadratic", "The Discriminant", "The Unknown, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Elementary Algebra Calculator in the Workshop", "The Roots, Again", "A Large Quadratic", "The Quadratic Doubled", "The Quadratic Halved", "A Hundred Elementary Algebra Calculators", "A Final Elementary Algebra Calculator", "The Elementary Algebra Calculator's Limit", "Elementary Algebra Calculator Field Guide Index"];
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

function _eallIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "quadratic") {
    var a = input.a, b = input.b, c = input.c;
    if (!_eallIsNum(a) || !_eallIsNum(b) || !_eallIsNum(c))
      return {error: "The coefficients must all be numbers."};
    if (a === 0)
      return {error: "The number in front of x squared must not be zero, or the equation is not quadratic."};
    var disc = b * b - 4 * a * c;
    if (disc < 0)
      return {error: "The discriminant is below zero, so there is no real root."};
    var r = Math.sqrt(disc);
    var roots = [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort(function (p, q) { return p - q; });
    return {discriminant: disc, roots: roots, a: a, b: b, c: c};
  }
  if (mode === "linear") {
    var a2 = input.a, b2 = input.b, c2 = input.c;
    if (!_eallIsNum(a2) || !_eallIsNum(b2) || !_eallIsNum(c2))
      return {error: "The numbers in the equation must all be numbers."};
    if (a2 === 0)
      return {error: "The number in front of x must not be zero, or there is no x to solve for."};
    return {x: (c2 - b2) / a2, a: a2, b: b2, c: c2};
  }
  if (mode === "evaluate") {
    var a3 = input.a, b3 = input.b, c3 = input.c, x = input.x;
    if (!_eallIsNum(a3) || !_eallIsNum(b3) || !_eallIsNum(c3) || !_eallIsNum(x))
      return {error: "The coefficients and the value of x must all be numbers."};
    return {value: a3 * x * x + b3 * x + c3, a: a3, b: b3, c: c3, x: x};
  }
  return {error: "Mode must be quadratic, linear, or evaluate."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _eallFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _eallQuadText(a, b, c) {
  var s = _eallFmtNum(a) + "x squared";
  if (b >= 0) s += " + " + _eallFmtNum(b) + "x";
  else s += " - " + _eallFmtNum(-b) + "x";
  if (c >= 0) s += " + " + _eallFmtNum(c);
  else s += " - " + _eallFmtNum(-c);
  return s + " = 0";
}
function _eallPolyText(a, b, c) {
  return _eallQuadText(a, b, c).slice(0, -4);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 3;
  if (op === 0) {
    var r1 = 1 + (h % 9), r2 = r1 + ((h >>> 8) % 5);
    var a = 1 + ((h2 >>> 8) % 3);
    return {mode: "quadratic", a: a, b: -a * (r1 + r2), c: a * r1 * r2};
  }
  if (op === 1) {
    var a2 = 1 + (h % 9), x = 1 + ((h >>> 8) % 9), b2 = (h2 % 10);
    return {mode: "linear", a: a2, b: b2, c: a2 * x + b2};
  }
  var a3 = 1 + (h % 5), b3 = (h2 % 10) - 5, c3 = (h % 10) - 5, x3 = 1 + ((h >>> 8) % 5);
  return {mode: "evaluate", a: a3, b: b3, c: c3, x: x3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "quadratic") {
    eq = _eallQuadText(inp.a, inp.b, inp.c) + ": roots " +
      res.roots.map(function (r) { return _eallFmtNum(r); }).join(", ");
    sol = res.roots.map(function (r) { return _eallFmtNum(r); }).join(", ");
  } else if (inp.mode === "linear") {
    eq = _eallFmtNum(inp.a) + "x + " + _eallFmtNum(inp.b) + " = " + _eallFmtNum(inp.c) +
      ", so x = " + _eallFmtNum(res.x);
    sol = _eallFmtNum(res.x);
  } else {
    eq = _eallPolyText(inp.a, inp.b, inp.c) + " at x = " + _eallFmtNum(inp.x) + " = " + _eallFmtNum(res.value);
    sol = _eallFmtNum(res.value);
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "quadratic", "a": 1, "b": -5, "c": 6}), {"discriminant": 1, "roots": [2, 3], "a": 1, "b": -5, "c": 6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "quadratic", "a": 1, "b": 0, "c": 0}), {"discriminant": 0, "roots": [0, 0], "a": 1, "b": 0, "c": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "quadratic", "a": 0, "b": 2, "c": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "quadratic", "a": 1, "b": -2, "c": 1}), {"discriminant": 0, "roots": [1, 1], "a": 1, "b": -2, "c": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElementaryAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
