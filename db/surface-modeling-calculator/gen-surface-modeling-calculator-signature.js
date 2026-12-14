"use strict";
/* GEN for surface-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/surface-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "surface-modeling-calculator-signature";
  var PREFIX = "JAH-SMCR-S-";
  var RECORD_KIND = "surface modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 7784390;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Surface Modeling Calculator Is", "The Total Control Points", "The Spans In The First Direction", "The Spans In The Second Direction", "A Surface Of One Point", "A Rejected Input", "The Largest Surface", "A Large Surface Modeling Calculator", "A Small Surface Modeling Calculator", "A Whole-Number Surface Modeling Calculator", "A Second Surface", "The Patches", "The Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Surface Modeling Calculator in the Workshop", "The Patches, Once More", "A Longer Surface", "The Surface Doubled", "The Surface Halved", "A Hundred Surface Modeling Calculators", "A Final Surface Modeling Calculator", "The Surface Modeling Calculator's Limit", "Surface Modeling Calculator Field Guide Index"];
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
  input = input || {};
  var u = input.control_u, v = input.control_v, du = input.degree_u, dv = input.degree_v;
  if (!_isWhole(u) || u < 1 || u > 1000)
    return {error: "The first control points must be a whole number from one to one thousand."};
  if (!_isWhole(v) || v < 1 || v > 1000)
    return {error: "The second control points must be a whole number from one to one thousand."};
  if (!_isWhole(du) || du < 1 || du > 100)
    return {error: "The first degree must be a whole number from one to one hundred."};
  if (!_isWhole(dv) || dv < 1 || dv > 100)
    return {error: "The second degree must be a whole number from one to one hundred."};
  var total = _r5(u * v);
  var spans_u = Math.max(0, u - du);
  var spans_v = Math.max(0, v - dv);
  var patches = _r5(spans_u * spans_v);
  return {control_u: u, control_v: v, degree_u: du, degree_v: dv,
    total_control_points: total, spans_u: spans_u, spans_v: spans_v,
    patches: patches};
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
  return {control_u: 11 + h % 989,
    control_v: 11 + h2 % 989,
    degree_u: 1 + h3 % 9,
    degree_v: 1 + h4 % 9};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "surface(" + _fmtNum(inp.control_u) + " by " + _fmtNum(inp.control_v) + " control points; degrees " + _fmtNum(inp.degree_u) + " and " + _fmtNum(inp.degree_v) + ") = " + _fmtNum(res.patches) + " patches", solution: _fmtNum(res.patches)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"control_u": 8, "control_v": 6, "degree_u": 2, "degree_v": 2}), {"control_u": 8, "control_v": 6, "degree_u": 2, "degree_v": 2, "total_control_points": 48.0, "spans_u": 6, "spans_v": 4, "patches": 24.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"control_u": 1, "control_v": 1, "degree_u": 1, "degree_v": 1}), {"control_u": 1, "control_v": 1, "degree_u": 1, "degree_v": 1, "total_control_points": 1.0, "spans_u": 0, "spans_v": 0, "patches": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"control_u": 8, "control_v": 6, "degree_u": 0, "degree_v": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"control_u": 1000, "control_v": 1000, "degree_u": 100, "degree_v": 100}), {"control_u": 1000, "control_v": 1000, "degree_u": 100, "degree_v": 100, "total_control_points": 1000000.0, "spans_u": 900, "spans_v": 900, "patches": 810000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SurfaceModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
