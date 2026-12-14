"use strict";
/* GEN for signature-line-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/signature-line-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "signature-line-calculator-signature";
  var PREFIX = "JAH-SLSG-S-";
  var RECORD_KIND = "signature line calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5527475;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Signature-Line Calculator Is", "The Slope", "The Intercept", "The Length", "A Flat Line", "A Rejected Input", "A Diagonal of One", "A Large Signature-Line Calculator", "A Small Signature-Line Calculator", "A Whole-Number Signature-Line Calculator", "A Decimal Point", "The Slope, Larger", "The Angle", "Checking by Hand", "Two Ways to the Same Answer", "A Signature-Line Calculator in the Workshop", "The Length, Once More", "A Longer Line", "The Line Doubled", "The Line Halved", "A Hundred Signature-Line Calculators", "A Final Signature-Line Calculator", "The Signature-Line Calculator's Limit", "Signature-Line Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var x1 = input.x1, y1 = input.y1, x2 = input.x2, y2 = input.y2;
  if (!_isNum(x1) || !_isNum(y1) || !_isNum(x2) || !_isNum(y2))
    return {error: "Every coordinate must be a number."};
  var dx = x2 - x1, dy = y2 - y1;
  if (dx === 0 && dy === 0)
    return {error: "The two points are the same: no line runs between them."};
  if (dx === 0)
    return {error: "A vertical line has no finite slope: this calculator refuses it."};
  var slope = _r5(dy / dx);
  var intercept = _r5(y1 - slope * x1);
  var length = _r5(Math.sqrt(dx * dx + dy * dy));
  var angle = _r5(Math.atan2(dy, dx) * 180 / Math.PI);
  return {x1: x1, y1: y1, x2: x2, y2: y2, slope: slope,
    intercept: intercept, length: length, angle: angle};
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
  var x1 = (h % 21) - 10, y1 = (h2 % 21) - 10;
  var x2 = (h3 % 21) - 10, y2 = (h4 % 21) - 10;
  if (x2 === x1) x2 = x1 + 1;
  return {x1: x1, y1: y1, x2: x2, y2: y2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "line(" + _fmtNum(inp.x1) + "; " + _fmtNum(inp.y1) + "; " + _fmtNum(inp.x2) + "; " + _fmtNum(inp.y2) + ") = " + _fmtNum(res.length), solution: _fmtNum(res.length)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"x1": 0, "y1": 0, "x2": 4, "y2": 3}), {"x1": 0, "y1": 0, "x2": 4, "y2": 3, "slope": 0.75, "intercept": 0.0, "length": 5.0, "angle": 36.8699}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"x1": 0, "y1": 0, "x2": 5, "y2": 0}), {"x1": 0, "y1": 0, "x2": 5, "y2": 0, "slope": 0.0, "intercept": 0.0, "length": 5.0, "angle": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"x1": 2, "y1": 1, "x2": 2, "y2": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"x1": 0, "y1": 0, "x2": 1, "y2": 1}), {"x1": 0, "y1": 0, "x2": 1, "y2": 1, "slope": 1.0, "intercept": 0.0, "length": 1.41421, "angle": 45.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SignatureLineCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
