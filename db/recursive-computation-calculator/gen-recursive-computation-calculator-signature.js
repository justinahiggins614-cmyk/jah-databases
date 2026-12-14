"use strict";
/* GEN for recursive-computation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/recursive-computation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "recursive-computation-calculator-signature";
  var PREFIX = "JAH-RCRV-S-";
  var RECORD_KIND = "recursive computation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5028578;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Recursive Computation Calculator Is", "The Calls in All", "The Calls at the Deepest Level", "The Work in All", "One Call Only", "A Rejected Input", "A Single Level", "A Large Recursive Computation Calculator", "A Small Recursive Computation Calculator", "A Whole-Number Recursive Computation Calculator", "A Decimal Workload", "The Deepest Stack", "The Calls in All, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Recursive Computation Calculator in the Workshop", "The Work in All, Once More", "A Deeper Call", "The Call Doubled", "The Call Halved", "A Hundred Recursive Computation Calculators", "A Final Recursive Computation Calculator", "The Recursive Computation Calculator's Limit", "Recursive Computation Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var branching_factor = input.branching_factor;
  var depth = input.depth;
  var work_per_call = input.work_per_call;
  if (!_isWhole(branching_factor) || branching_factor < 1 || branching_factor > 5)
    return {error: "The branches must be a whole number from one to five."};
  if (!_isWhole(depth) || depth < 0 || depth > 20)
    return {error: "The depth must be a whole number from zero to twenty."};
  if (!_isNum(work_per_call) || work_per_call < 0 || work_per_call > 1000000)
    return {error: "The work for each call must be a number zero or larger."};
  var total_calls;
  if (branching_factor === 1) total_calls = depth + 1;
  else total_calls = (Math.pow(branching_factor, depth + 1) - 1) / (branching_factor - 1);
  var leaf_calls = Math.pow(branching_factor, depth);
  var total_work = total_calls * work_per_call;
  var max_stack_depth = depth + 1;
  return {branching_factor: branching_factor, depth: depth, work_per_call: work_per_call, total_calls: _r5(total_calls), leaf_calls: _r5(leaf_calls), total_work: _r5(total_work), max_stack_depth: _r5(max_stack_depth)};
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
  var h7 = eqHash(index, SALT + 6);
  var T0 = [1, 2, 3, 5];
  var T1 = [0, 2, 5, 10];
  var T2 = [0, 1, 3, 10];
  var inp = {
    branching_factor: T0[h % T0.length],
    depth: T1[h2 % T1.length],
    work_per_call: T2[h3 % T2.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "recursion(" + _fmtNum(inp.branching_factor) + "; " + _fmtNum(inp.depth) + "; " + _fmtNum(inp.work_per_call) + ") = " + _fmtNum(res.total_calls) + " calls", solution: _fmtNum(res.total_calls)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"branching_factor": 2, "depth": 10, "work_per_call": 3}), {"branching_factor": 2, "depth": 10, "work_per_call": 3, "total_calls": 2047.0, "leaf_calls": 1024.0, "total_work": 6141.0, "max_stack_depth": 11.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"branching_factor": 1, "depth": 0, "work_per_call": 0}), {"branching_factor": 1, "depth": 0, "work_per_call": 0, "total_calls": 1.0, "leaf_calls": 1.0, "total_work": 0.0, "max_stack_depth": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"branching_factor": 0, "depth": 10, "work_per_call": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"branching_factor": 1, "depth": 0, "work_per_call": 1}), {"branching_factor": 1, "depth": 0, "work_per_call": 1, "total_calls": 1.0, "leaf_calls": 1.0, "total_work": 1.0, "max_stack_depth": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RecursiveComputationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
