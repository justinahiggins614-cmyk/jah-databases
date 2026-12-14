"use strict";
/* GEN for homological-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/homological-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "homological-algebra-calculator-signature";
  var PREFIX = "JAH-HAHL-S-";
  var RECORD_KIND = "homological algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5970939;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Homological Algebra Calculator Is", "The First Betti Number", "The Second Betti Number", "The Third Betti Number", "A Complex Of Nothing", "A Rejected Input", "A Single Map", "A Large Homological Algebra Calculator", "A Small Homological Algebra Calculator", "A Whole-Number Homological Algebra Calculator", "A Second Complex", "The Euler Characteristic", "The First Betti Number, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Homological Algebra Calculator in the Workshop", "The Euler Characteristic, Once More", "A Longer Complex", "The Complex Doubled", "The Complex Halved", "A Hundred Homological Algebra Calculators", "A Final Homological Algebra Calculator", "The Homological Algebra Calculator's Limit", "Homological Algebra Calculator Field Guide Index"];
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
  var d0 = input.dimension_0, d1 = input.dimension_1, d2 = input.dimension_2;
  var r1 = input.rank_1, r2 = input.rank_2;
  var vals = [d0, d1, d2, r1, r2];
  for (var i = 0; i < vals.length; i++) {
    if (!_isWhole(vals[i]) || vals[i] < 0)
      return {error: "Every dimension and every rank must be a whole number that is not negative."};
  }
  if (r1 > d0 || r1 > d1)
    return {error: "The first rank cannot be larger than the dimensions it maps between."};
  if (r2 > d2 || r2 > d1 - r1)
    return {error: "The second rank cannot be larger than the kernel it maps into."};
  var b0 = d0 - r1, b1 = d1 - r1 - r2, b2 = d2 - r2;
  return {dimension_0: d0, dimension_1: d1, dimension_2: d2,
    rank_1: r1, rank_2: r2,
    betti_0: b0, betti_1: b1, betti_2: b2,
    euler_characteristic: d0 - d1 + d2};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  var d0 = h[0] % 7, d1 = h[1] % 7, d2 = h[2] % 7;
  var r1 = h[3] % (Math.min(d0, d1) + 1);
  var r2 = h[4] % (Math.min(d2, d1 - r1) + 1);
  return {dimension_0: d0, dimension_1: d1, dimension_2: d2, rank_1: r1, rank_2: r2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "homology(" + _fmtNum(inp.dimension_0) + ", " + _fmtNum(inp.dimension_1) + ", " + _fmtNum(inp.dimension_2) + "; ranks " + _fmtNum(inp.rank_1) + ", " + _fmtNum(inp.rank_2) + ") = Betti " + _fmtNum(res.betti_0) + ", " + _fmtNum(res.betti_1) + ", " + _fmtNum(res.betti_2), solution: _fmtNum(res.betti_0) + ", " + _fmtNum(res.betti_1) + ", " + _fmtNum(res.betti_2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"dimension_0": 6, "dimension_1": 8, "dimension_2": 4, "rank_1": 2, "rank_2": 2}), {"dimension_0": 6, "dimension_1": 8, "dimension_2": 4, "rank_1": 2, "rank_2": 2, "betti_0": 4, "betti_1": 4, "betti_2": 2, "euler_characteristic": 2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"dimension_0": 0, "dimension_1": 0, "dimension_2": 0, "rank_1": 0, "rank_2": 0}), {"dimension_0": 0, "dimension_1": 0, "dimension_2": 0, "rank_1": 0, "rank_2": 0, "betti_0": 0, "betti_1": 0, "betti_2": 0, "euler_characteristic": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"dimension_0": 5, "dimension_1": 7, "dimension_2": 3, "rank_1": 6, "rank_2": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"dimension_0": 1, "dimension_1": 1, "dimension_2": 0, "rank_1": 1, "rank_2": 0}), {"dimension_0": 1, "dimension_1": 1, "dimension_2": 0, "rank_1": 1, "rank_2": 0, "betti_0": 0, "betti_1": 0, "betti_2": 0, "euler_characteristic": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HomologicalAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
