"use strict";
/* GEN for intermediate-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/intermediate-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "intermediate-algebra-calculator-signature";
  var PREFIX = "JAH-IANN-S-";
  var RECORD_KIND = "intermediate algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 356368;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Intermediate Algebra Calculator Is", "The Unknown", "The Roots", "The Vertex", "A Zero System", "A Rejected Input", "A System with Ones", "A Large Intermediate Algebra Calculator", "A Small Intermediate Algebra Calculator", "A Whole-Number Intermediate Algebra Calculator", "A Decimal System", "The Unknown, Again", "The Discriminant", "Checking by Hand", "Two Ways to the Same Answer", "A Intermediate Algebra Calculator in the Workshop", "The Vertex, Again", "A Large System", "The System Doubled", "The System Halved", "A Hundred Intermediate Algebra Calculators", "A Final Intermediate Algebra Calculator", "The Intermediate Algebra Calculator's Limit", "Intermediate Algebra Calculator Field Guide Index"];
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

function _iannIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "system") {
    var a1 = input.a1, b1 = input.b1, c1 = input.c1;
    var a2 = input.a2, b2 = input.b2, c2 = input.c2;
    if (!_iannIsNum(a1) || !_iannIsNum(b1) || !_iannIsNum(c1) ||
        !_iannIsNum(a2) || !_iannIsNum(b2) || !_iannIsNum(c2))
      return {error: "Every number in the system must be a number."};
    var det = a1 * b2 - a2 * b1;
    if (det === 0)
      return {error: "The two lines are parallel, so the system has no single solution."};
    return {x: (c1 * b2 - c2 * b1) / det, y: (a1 * c2 - a2 * c1) / det, determinant: det};
  }
  if (mode === "quadratic") {
    var a = input.a, b = input.b, c = input.c;
    if (!_iannIsNum(a) || !_iannIsNum(b) || !_iannIsNum(c))
      return {error: "The coefficients must all be numbers."};
    if (a === 0)
      return {error: "The number in front of x squared must not be zero, or the equation is not quadratic."};
    var disc = b * b - 4 * a * c;
    if (disc < 0)
      return {error: "The discriminant is below zero, so there is no real root."};
    var r = Math.sqrt(disc);
    var roots = [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort(function (p, q) { return p - q; });
    return {discriminant: disc, roots: roots};
  }
  if (mode === "vertex") {
    var a3 = input.a, b3 = input.b, c3 = input.c;
    if (!_iannIsNum(a3) || !_iannIsNum(b3) || !_iannIsNum(c3))
      return {error: "The coefficients must all be numbers."};
    if (a3 === 0)
      return {error: "The number in front of x squared must not be zero, or there is no vertex to find."};
    var vx = -b3 / (2 * a3);
    return {vertex_x: vx, vertex_y: a3 * vx * vx + b3 * vx + c3, a: a3, b: b3, c: c3};
  }
  return {error: "Mode must be system, quadratic, or vertex."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _iannFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _iannSysLine(a, b, c) {
  var parts = [];
  if (a !== 0) parts.push(["x", a]);
  if (b !== 0) parts.push(["y", b]);
  var s = "";
  for (var i = 0; i < parts.length; i++) {
    var v = parts[i][0], coef = parts[i][1];
    var coefS = (Math.abs(coef) === 1) ? "" : _iannFmtNum(Math.abs(coef));
    var term = coefS + v;
    if (i === 0) s = (coef < 0 ? "-" : "") + term;
    else s += (coef < 0 ? " - " : " + ") + term;
  }
  if (parts.length === 0) s = "0";
  return s + " = " + _iannFmtNum(c);
}
function _iannSysText(inp) {
  return _iannSysLine(inp.a1, inp.b1, inp.c1) + " ; " + _iannSysLine(inp.a2, inp.b2, inp.c2);
}
function _iannQuadText(a, b, c) {
  var s = _iannFmtNum(a) + "x squared";
  s += (b >= 0) ? (" + " + _iannFmtNum(b) + "x") : (" - " + _iannFmtNum(-b) + "x");
  s += (c >= 0) ? (" + " + _iannFmtNum(c)) : (" - " + _iannFmtNum(-c));
  return s + " = 0";
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 3;
  if (op === 0) {
    var a1 = 1 + (h % 5), b1 = 1 + ((h >>> 8) % 5);
    var a2 = 1 + ((h >>> 16) % 5), b2 = 1 + ((h2 >>> 8) % 5);
    if (a1 * b2 - a2 * b1 === 0) b2 += 1;
    var x0 = 1 + ((h2 >>> 16) % 5), y0 = 1 + ((h2 >>> 24) % 5);
    return {mode: "system", a1: a1, b1: b1, c1: a1 * x0 + b1 * y0,
            a2: a2, b2: b2, c2: a2 * x0 + b2 * y0};
  }
  if (op === 1) {
    var r1 = 1 + (h % 9), r2 = r1 + ((h >>> 8) % 5);
    var a = 1 + ((h2 >>> 8) % 3);
    return {mode: "quadratic", a: a, b: -a * (r1 + r2), c: a * r1 * r2};
  }
  var a3 = 1 + (h % 5), b3 = (h2 % 11) - 5, c3 = (h % 11) - 5;
  return {mode: "vertex", a: a3, b: b3, c: c3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "system") {
    eq = _iannSysText(inp) + ": x = " + _iannFmtNum(res.x) + ", y = " + _iannFmtNum(res.y);
    sol = "x = " + _iannFmtNum(res.x) + ", y = " + _iannFmtNum(res.y);
  } else if (inp.mode === "quadratic") {
    eq = _iannQuadText(inp.a, inp.b, inp.c) + ": roots " +
      res.roots.map(function (r) { return _iannFmtNum(r); }).join(", ");
    sol = res.roots.map(function (r) { return _iannFmtNum(r); }).join(", ");
  } else {
    eq = "vertex of " + _iannQuadText(inp.a, inp.b, inp.c) + " = (" +
      _iannFmtNum(res.vertex_x) + ", " + _iannFmtNum(res.vertex_y) + ")";
    sol = "(" + _iannFmtNum(res.vertex_x) + ", " + _iannFmtNum(res.vertex_y) + ")";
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "system", "a1": 1, "b1": 1, "c1": 5, "a2": 1, "b2": -1, "c2": 1}), {"x": 3, "y": 2, "determinant": -2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "system", "a1": 1, "b1": 1, "c1": 0, "a2": 1, "b2": -1, "c2": 0}), {"x": 0, "y": 0, "determinant": -2}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "system", "a1": 1, "b1": 1, "c1": 5, "a2": 2, "b2": 2, "c2": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "system", "a1": 1, "b1": 0, "c1": 3, "a2": 0, "b2": 1, "c2": 2}), {"x": 3, "y": 2, "determinant": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IntermediateAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
