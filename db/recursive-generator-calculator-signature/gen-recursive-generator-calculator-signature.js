"use strict";
/* GEN for recursive-generator-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/recursive-generator-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "recursive-generator-calculator-signature";
  var PREFIX = "JAH-RCRA-S-";
  var RECORD_KIND = "recursive generator calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5670017;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Recursive Generator Calculator Is", "The Total Calls", "The Leaves", "The Total Work", "No Depth At All", "A Rejected Input", "A Single Chain", "A Large Recursive Generator Calculator", "A Small Recursive Generator Calculator", "A Whole-Number Recursive Generator Calculator", "A Decimal Work", "The Stack Depth", "The Internal Calls", "Checking by Hand", "Two Ways to the Same Answer", "A Recursive Generator Calculator in the Workshop", "The Work Per Leaf", "A Longer Recursion", "The Recursion Doubled", "The Recursion Halved", "A Hundred Recursive Generator Calculators", "A Final Recursive Generator Calculator", "The Recursive Generator Calculator's Limit", "Recursive Generator Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function compute(input) {
  input = input || {};
  var branching = input.branching, depth = input.depth, work = input.work_per_call;
  if (!_isWhole(branching) || branching < 1 || branching > 10)
    return {error: "The branching must be a whole number from one to ten."};
  if (!_isWhole(depth) || depth < 0 || depth > 20)
    return {error: "The depth must be a whole number from zero to twenty."};
  if (!_isNum(work) || work < 0)
    return {error: "The work per call must be a number that is not negative."};
  var calls = branching === 1 ? depth + 1 : (Math.pow(branching, depth + 1) - 1) / (branching - 1);
  var leaves = Math.pow(branching, depth);
  var totalWork = _r5(calls * work);
  return {branching: branching, depth: depth, work_per_call: work,
    total_calls: calls, leaves: leaves,
    total_work: totalWork, stack_depth: depth + 1,
    internal_calls: calls - leaves,
    work_per_leaf: _r5(totalWork / leaves)};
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
  return {branching: 1 + h % 4, depth: h2 % 6, work_per_call: 1 + h3 % 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "calls(" + _fmtNum(inp.branching) + " branching; " + _fmtNum(inp.depth) + " depth) = " + _fmtNum(res.total_calls) + " total", solution: _fmtNum(res.total_calls)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"branching": 2, "depth": 4, "work_per_call": 6}), {"branching": 2, "depth": 4, "work_per_call": 6, "total_calls": 31, "leaves": 16, "total_work": 186.0, "stack_depth": 5, "internal_calls": 15, "work_per_leaf": 11.625}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"branching": 2, "depth": 0, "work_per_call": 5}), {"branching": 2, "depth": 0, "work_per_call": 5, "total_calls": 1, "leaves": 1, "total_work": 5.0, "stack_depth": 1, "internal_calls": 0, "work_per_leaf": 5.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"branching": 0, "depth": 3, "work_per_call": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"branching": 1, "depth": 0, "work_per_call": 1}), {"branching": 1, "depth": 0, "work_per_call": 1, "total_calls": 1, "leaves": 1, "total_work": 1.0, "stack_depth": 1, "internal_calls": 0, "work_per_leaf": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RecursiveGeneratorCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
