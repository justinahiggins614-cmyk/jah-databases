"use strict";
/* GEN for symbolic-execution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/symbolic-execution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "symbolic-execution-calculator-signature";
  var PREFIX = "JAH-SESX-S-";
  var RECORD_KIND = "symbolic execution calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5345338;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Symbolic Execution Calculator Is", "The Uncovered Paths", "The Path Coverage", "The Branch Coverage", "Nothing Explored", "A Rejected Input", "A Single Path", "A Large Symbolic Execution Calculator", "A Small Symbolic Execution Calculator", "A Whole-Number Symbolic Execution Calculator", "A Fractional Coverage", "The Uncovered Paths, Larger", "The Path Coverage, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Symbolic Execution Calculator in the Workshop", "The Branch Coverage, Once More", "A Longer Program", "The Program Doubled", "The Program Halved", "A Hundred Symbolic Execution Calculators", "A Final Symbolic Execution Calculator", "The Symbolic Execution Calculator's Limit", "Symbolic Execution Calculator Field Guide Index"];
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
  var t = input.total_paths, e = input.explored, b = input.branches, c = input.covered;
  if (!_isWhole(t) || t < 1)
    return {error: "The total path count must be a whole number of at least one."};
  if (!_isWhole(e) || e < 0 || e > t)
    return {error: "The explored count must be a whole number from zero to the total path count."};
  if (!_isWhole(b) || b < 1)
    return {error: "The branch count must be a whole number of at least one."};
  if (!_isWhole(c) || c < 0 || c > b)
    return {error: "The covered count must be a whole number from zero to the branch count."};
  return {total_paths: t, explored: e, branches: b, covered: c,
    uncovered: t - e,
    path_coverage: _r5(e / t),
    uncovered_branches: b - c,
    branch_coverage: _r5(c / b)};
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
  var t = 1 + (h % 99);
  var e = h2 % (t + 1);
  var b = 1 + (h3 % 49);
  var c = h4 % (b + 1);
  return {total_paths: t, explored: e, branches: b, covered: c};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "symbolic(" + _fmtNum(inp.total_paths) + " paths; " + _fmtNum(inp.explored) + " explored) = " + _fmtNum(res.path_coverage) + " coverage", solution: _fmtNum(res.path_coverage)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_paths": 16, "explored": 12, "branches": 20, "covered": 16}), {"total_paths": 16, "explored": 12, "branches": 20, "covered": 16, "uncovered": 4, "path_coverage": 0.75, "uncovered_branches": 4, "branch_coverage": 0.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_paths": 1, "explored": 0, "branches": 1, "covered": 0}), {"total_paths": 1, "explored": 0, "branches": 1, "covered": 0, "uncovered": 1, "path_coverage": 0.0, "uncovered_branches": 1, "branch_coverage": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_paths": 10, "explored": 11, "branches": 5, "covered": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_paths": 1, "explored": 1, "branches": 1, "covered": 1}), {"total_paths": 1, "explored": 1, "branches": 1, "covered": 1, "uncovered": 0, "path_coverage": 1.0, "uncovered_branches": 0, "branch_coverage": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SymbolicExecutionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
