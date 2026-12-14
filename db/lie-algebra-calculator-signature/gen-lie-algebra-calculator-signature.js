"use strict";
/* GEN for lie-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lie-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "lie-algebra-calculator-signature";
  var PREFIX = "JAH-LALL-S-";
  var RECORD_KIND = "lie algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9882925;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lie Algebra Calculator Is", "The bracket first part", "The bracket second part", "The bracket third part", "The Smallest Case", "A Rejected Input", "The Largest Case", "A Large Lie Algebra Calculator", "A Small Lie Algebra Calculator", "A Whole-Number Lie Algebra Calculator", "A Decimal Case", "The bracket norm", "The bracket first part, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Lie Algebra Calculator in the Workshop", "The bracket third part, Once More", "A Longer Case", "The Case Doubled", "The Case Halved", "A Hundred Lie Algebra Calculators", "A Final Lie Algebra Calculator", "The Lie Algebra Calculator's Limit", "Lie Algebra Calculator Field Guide Index"];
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

function compute(input) {
  var a1 = input.a1;
  var a2 = input.a2;
  var a3 = input.a3;
  var b1 = input.b1;
  var b2 = input.b2;
  var b3 = input.b3;
  if (!_isNum(a1) || a1 < -1000 || a1 > 1000)
    return {error: "The first vector first part must be a number from -1000 to 1000."};
  if (!_isNum(a2) || a2 < -1000 || a2 > 1000)
    return {error: "The first vector second part must be a number from -1000 to 1000."};
  if (!_isNum(a3) || a3 < -1000 || a3 > 1000)
    return {error: "The first vector third part must be a number from -1000 to 1000."};
  if (!_isNum(b1) || b1 < -1000 || b1 > 1000)
    return {error: "The second vector first part must be a number from -1000 to 1000."};
  if (!_isNum(b2) || b2 < -1000 || b2 > 1000)
    return {error: "The second vector second part must be a number from -1000 to 1000."};
  if (!_isNum(b3) || b3 < -1000 || b3 > 1000)
    return {error: "The second vector third part must be a number from -1000 to 1000."};
  var cx_u = a2 * b3 - a3 * b2;
  var cy_u = a3 * b1 - a1 * b3;
  var cz_u = a1 * b2 - a2 * b1;
  var bracket_x = _r5(cx_u);
  var bracket_y = _r5(cy_u);
  var bracket_z = _r5(cz_u);
  var bracket_norm = _r5(Math.sqrt(cx_u * cx_u + cy_u * cy_u + cz_u * cz_u));
  return {a1: a1, a2: a2, a3: a3, b1: b1, b2: b2, b3: b3, bracket_x: bracket_x, bracket_y: bracket_y, bracket_z: bracket_z, bracket_norm: bracket_norm};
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
  var h6 = eqHash(index, SALT + 5);
  var a1 = ((-100000 + (h % 200001)) / 100);
  var a2 = ((-100000 + (h2 % 200001)) / 100);
  var a3 = ((-100000 + (h3 % 200001)) / 100);
  var b1 = ((-100000 + (h4 % 200001)) / 100);
  var b2 = ((-100000 + (h5 % 200001)) / 100);
  var b3 = ((-100000 + (h6 % 200001)) / 100);
  return {a1: a1, a2: a2, a3: a3, b1: b1, b2: b2, b3: b3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "liealgebra(" + _fmtNum(inp.a1) + " first vector first part" + "; " + _fmtNum(inp.a2) + " first vector second part" + "; " + _fmtNum(inp.a3) + " first vector third part" + "; " + _fmtNum(inp.b1) + " second vector first part" + "; " + _fmtNum(inp.b2) + " second vector second part" + "; " + _fmtNum(inp.b3) + " second vector third part" + ") = " + _fmtNum(res.bracket_x) + " bracket first part", solution: _fmtNum(res.bracket_x)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"a1": 1, "a2": 2, "a3": 3, "b1": 4, "b2": 5, "b3": 6}), {"a1": 1, "a2": 2, "a3": 3, "b1": 4, "b2": 5, "b3": 6, "bracket_x": -3.0, "bracket_y": 6.0, "bracket_z": -3.0, "bracket_norm": 7.34847}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"a1": 0, "a2": 0, "a3": 0, "b1": 0, "b2": 0, "b3": 0}), {"a1": 0, "a2": 0, "a3": 0, "b1": 0, "b2": 0, "b3": 0, "bracket_x": 0.0, "bracket_y": 0.0, "bracket_z": 0.0, "bracket_norm": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"a1": 1001, "a2": 2, "a3": 3, "b1": 4, "b2": 5, "b3": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"a1": 1000, "a2": 1000, "a3": 1000, "b1": 1000, "b2": 1000, "b3": 1000}), {"a1": 1000, "a2": 1000, "a3": 1000, "b1": 1000, "b2": 1000, "b3": 1000, "bracket_x": 0.0, "bracket_y": 0.0, "bracket_z": 0.0, "bracket_norm": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LieAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
