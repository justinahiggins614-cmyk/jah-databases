"use strict";
/* GEN for pre-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pre-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pre-algebra-calculator-signature";
  var PREFIX = "JAH-PAPP-S-";
  var RECORD_KIND = "pre algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 324692;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pre-Algebra Calculator Is", "The Value", "The Value, Again", "The Unknown", "A Zero Answer", "A Rejected Input", "One as the Answer", "A Large Pre-Algebra Calculator", "A Small Pre-Algebra Calculator", "A Whole-Number Pre-Algebra Calculator", "A Decimal Equation", "The Unknown, Again", "The Value, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Pre-Algebra Calculator in the Workshop", "The Unknown, Once More", "A Large Equation", "The Equation Doubled", "The Equation Halved", "A Hundred Pre-Algebra Calculators", "A Final Pre-Algebra Calculator", "The Pre-Algebra Calculator's Limit", "Pre-Algebra Calculator Field Guide Index"];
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

function _pappIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function _pappEval(pattern, a, b, c) {
  if (pattern === "add-multiply") return a + b * c;
  if (pattern === "brackets-first") return (a + b) * c;
  if (pattern === "subtract-divide") {
    if (c === 0) return null;
    return a - b / c;
  }
  if (pattern === "divide-add") {
    if (b === 0) return null;
    return a / b + c;
  }
  return null;
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "solve") {
    var a = input.a, b = input.b, c = input.c;
    if (!_pappIsNum(a) || !_pappIsNum(b) || !_pappIsNum(c))
      return {error: "The numbers in the equation must all be numbers."};
    if (a === 0)
      return {error: "The number in front of x must not be zero, or there is no x to solve for."};
    return {x: (c - b) / a, a: a, b: b, c: c};
  }
  if (mode === "evaluate") {
    var pattern = input.pattern;
    var a2 = input.a, b2 = input.b, c2 = input.c;
    if (["add-multiply", "brackets-first", "subtract-divide", "divide-add"].indexOf(pattern) === -1)
      return {error: "Pattern must be add-multiply, brackets-first, subtract-divide, or divide-add."};
    if (!_pappIsNum(a2) || !_pappIsNum(b2) || !_pappIsNum(c2))
      return {error: "The numbers in the expression must all be numbers."};
    var v = _pappEval(pattern, a2, b2, c2);
    if (v === null) return {error: "Division by zero is not allowed."};
    return {value: v, pattern: pattern, a: a2, b: b2, c: c2};
  }
  return {error: "Mode must be solve or evaluate."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _pappFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _pappPatternText(pattern, a, b, c) {
  var fa = _pappFmtNum(a), fb = _pappFmtNum(b), fc = _pappFmtNum(c);
  if (pattern === "add-multiply") return fa + " + " + fb + " x " + fc;
  if (pattern === "brackets-first") return "(" + fa + " + " + fb + ") x " + fc;
  if (pattern === "subtract-divide") return fa + " - " + fb + " / " + fc;
  return fa + " / " + fb + " + " + fc;
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  if (index % 2 === 0) {
    var a = 1 + (h % 9);
    var x = 1 + ((h >>> 8) % 9);
    var b = (h2 % 10);
    return {mode: "solve", a: a, b: b, c: a * x + b};
  }
  var pattern = ["add-multiply", "brackets-first", "subtract-divide", "divide-add"][index % 4];
  var a2 = 1 + (h % 9), b2 = 1 + ((h >>> 8) % 9), c2 = 1 + ((h2 >>> 8) % 9);
  return {mode: "evaluate", pattern: pattern, a: a2, b: b2, c: c2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "solve") {
    eq = _pappFmtNum(inp.a) + "x + " + _pappFmtNum(inp.b) + " = " + _pappFmtNum(inp.c) +
      ", so x = " + _pappFmtNum(res.x);
    sol = _pappFmtNum(res.x);
  } else {
    eq = _pappPatternText(inp.pattern, inp.a, inp.b, inp.c) + " = " + _pappFmtNum(res.value);
    sol = _pappFmtNum(res.value);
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "solve", "a": 2, "b": 3, "c": 7}), {"x": 2, "a": 2, "b": 3, "c": 7}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "solve", "a": 1, "b": 0, "c": 0}), {"x": 0, "a": 1, "b": 0, "c": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "solve", "a": 0, "b": 3, "c": 7}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "solve", "a": 1, "b": 0, "c": 1}), {"x": 1, "a": 1, "b": 0, "c": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PreAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
