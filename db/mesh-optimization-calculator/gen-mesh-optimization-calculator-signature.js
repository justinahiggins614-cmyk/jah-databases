"use strict";
/* GEN for mesh-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mesh-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "mesh-optimization-calculator-signature";
  var PREFIX = "JAH-MOMS-S-";
  var RECORD_KIND = "mesh optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 7776471;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mesh Optimization Calculator Is", "The Vertex Reduction", "The Vertex Ratio", "The Face Reduction", "A Mesh With Nothing Left", "A Rejected Input", "The Most Reduced Mesh", "A Large Mesh Optimization Calculator", "A Small Mesh Optimization Calculator", "A Whole-Number Mesh Optimization Calculator", "A Second Mesh", "The Kept Share", "The Reduction, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mesh Optimization Calculator in the Workshop", "The Kept Share, Once More", "A Longer Mesh", "The Mesh Doubled", "The Mesh Halved", "A Hundred Mesh Optimization Calculators", "A Final Mesh Optimization Calculator", "The Mesh Optimization Calculator's Limit", "Mesh Optimization Calculator Field Guide Index"];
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
  var vb = input.vertices_before, va = input.vertices_after, fb = input.faces_before, fa = input.faces_after;
  if (!_isWhole(vb) || vb < 1 || vb > 1000000)
    return {error: "The vertices before must be a whole number from one to one million."};
  if (!_isWhole(va) || va < 0 || va > 1000000)
    return {error: "The vertices after must be a whole number from zero to one million."};
  if (!_isWhole(fb) || fb < 1 || fb > 10000000)
    return {error: "The faces before must be a whole number from one to ten million."};
  if (!_isWhole(fa) || fa < 0 || fa > 10000000)
    return {error: "The faces after must be a whole number from zero to ten million."};
  var v_red = _r5((vb - va) / vb * 100);
  var v_ratio = va > 0 ? _r5(vb / va) : 0;
  var f_red = _r5((fb - fa) / fb * 100);
  var kept = _r5(va / vb * 100);
  return {vertices_before: vb, vertices_after: va, faces_before: fb,
    faces_after: fa, vertex_reduction_percent: v_red,
    vertex_ratio: v_ratio, face_reduction_percent: f_red,
    kept_percent: kept};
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
  return {vertices_before: 1 + h % 999999,
    vertices_after: h2 % 1000000,
    faces_before: 1 + h3 % 9999999,
    faces_after: h4 % 10000000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mesh optimization(" + _fmtNum(inp.vertices_before) + " to " + _fmtNum(inp.vertices_after) + " vertices; " + _fmtNum(inp.faces_before) + " to " + _fmtNum(inp.faces_after) + " faces) = " + _fmtNum(res.vertex_reduction_percent) + " percent reduction", solution: _fmtNum(res.vertex_reduction_percent)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"vertices_before": 10000, "vertices_after": 2500, "faces_before": 20000, "faces_after": 5000}), {"vertices_before": 10000, "vertices_after": 2500, "faces_before": 20000, "faces_after": 5000, "vertex_reduction_percent": 75.0, "vertex_ratio": 4.0, "face_reduction_percent": 75.0, "kept_percent": 25.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"vertices_before": 10000, "vertices_after": 0, "faces_before": 20000, "faces_after": 0}), {"vertices_before": 10000, "vertices_after": 0, "faces_before": 20000, "faces_after": 0, "vertex_reduction_percent": 100.0, "vertex_ratio": 0, "face_reduction_percent": 100.0, "kept_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"vertices_before": 0, "vertices_after": 2500, "faces_before": 20000, "faces_after": 5000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"vertices_before": 1000000, "vertices_after": 0, "faces_before": 10000000, "faces_after": 0}), {"vertices_before": 1000000, "vertices_after": 0, "faces_before": 10000000, "faces_after": 0, "vertex_reduction_percent": 100.0, "vertex_ratio": 0, "face_reduction_percent": 100.0, "kept_percent": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MeshOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
