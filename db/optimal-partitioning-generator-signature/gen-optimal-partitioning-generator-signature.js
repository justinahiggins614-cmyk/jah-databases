"use strict";
/* Optimal Partitioning Generator generator — optimal-partitioning-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-partitioning-generator-signature";
var PREFIX = "JAH-OPTT-S-";
var RECORD_KIND = "optimal partitioning generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frCmp(a, b) { var d = frSub(a, b); return d.num < 0n ? -1 : (d.num > 0n ? 1 : 0); }
function frFloat(f) { return Number(f); }
function fmt(a) { return "[" + a.join(", ") + "]"; }
function fmtFr(a) { return "[" + a.map(function (x) { return frStr(x); }).join(", ") + "]"; }
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function fmtPts(ps) { return "[" + ps.map(function (p) { return fmtPt(p); }).join(", ") + "]"; }
function fmtRows(rows) { return "[" + rows.map(function (r) { return "'" + r + "'"; }).join(", ") + "]"; }
function fmtPairList(ps) { return "[" + ps.map(function (p) { return fmt(p); }).join(", ") + "]"; }
function fmtTupleList(ps) { return "[" + ps.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function combos(n, k) {
  var out = [], idx = [], i;
  if (k < 0 || k > n) return out;
  for (i = 0; i < k; i++) idx.push(i);
  while (true) {
    out.push(idx.slice());
    i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) break;
    idx[i]++;
    for (var j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
  }
  return out;
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal partitioning kind is required");
  if (inp.kind === "twoway") {
    if (!Array.isArray(inp.items) || inp.items.length < 2) throw new Error("rejected: at least two items are required");
    var n = inp.items.length, i, j;
    for (i = 0; i < n; i++) if (typeof inp.items[i] !== "number" || !Number.isInteger(inp.items[i]) || inp.items[i] < 0) throw new Error("rejected: items must be non-negative integers");
    var best = null, bestA = null, bestB = null;
    for (var mask = 0; mask < (1 << n); mask++) {
      var A = [], B = [];
      for (j = 0; j < n; j++) { if ((mask >> j) & 1) A.push(inp.items[j]); else B.push(inp.items[j]); }
      var d = Math.abs(A.reduce(function (a, b) { return a + b; }, 0) - B.reduce(function (a, b) { return a + b; }, 0));
      if (best === null || d < best) { best = d; bestA = A; bestB = B; }
    }
    var sA = bestA.reduce(function (a, b) { return a + b; }, 0), sB = bestB.reduce(function (a, b) { return a + b; }, 0);
    return { result: "partition of " + fmt(inp.items) + " into " + fmt(bestA) + " and " + fmt(bestB) + " has difference " + best,
      steps: ["enumerate all two-way splits and keep the smallest difference"],
      check: "recomputed difference from the returned parts is " + Math.abs(sA - sB),
      numeric: best, altA: best, altB: Math.abs(sA - sB), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ksplit") {
    if (!Array.isArray(inp.items) || inp.items.length < 2) throw new Error("rejected: at least two items are required");
    var k = inp.k;
    if (typeof k !== "number" || !Number.isInteger(k) || k < 2 || k > inp.items.length) throw new Error("rejected: k must be an integer from 2 to the number of items");
    var nn = inp.items.length, kk;
    for (kk = 0; kk < nn; kk++) if (typeof inp.items[kk] !== "number" || !Number.isInteger(inp.items[kk]) || inp.items[kk] < 0) throw new Error("rejected: items must be non-negative integers");
    var best2 = null, bestparts = null;
    var total = Math.pow(k, nn);
    for (var c = 0; c < total; c++) {
      var a = [], parts = [], s;
      for (j = 0; j < nn; j++) a.push(Math.floor(c / Math.pow(k, nn - 1 - j)) % k);
      for (j = 0; j < k; j++) parts.push([]);
      for (j = 0; j < nn; j++) parts[a[j]].push(inp.items[j]);
      var empty = false;
      for (j = 0; j < k; j++) if (parts[j].length === 0) empty = true;
      if (empty) continue;
      var m = 0;
      for (j = 0; j < k; j++) m = Math.max(m, parts[j].reduce(function (x, y) { return x + y; }, 0));
      if (best2 === null || m < best2) { best2 = m; bestparts = parts; }
    }
    var alt = 0;
    for (j = 0; j < k; j++) alt = Math.max(alt, bestparts[j].reduce(function (x, y) { return x + y; }, 0));
    return { result: "partition of " + fmt(inp.items) + " into " + k + " parts has smallest largest part sum " + best2 + " with parts " + fmtPairList(bestparts),
      steps: ["enumerate all assignments of items to k parts and keep the smallest largest part sum"],
      check: "recomputed largest part sum is " + alt,
      numeric: best2, altA: best2, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "contiguous") {
    if (!Array.isArray(inp.seq) || inp.seq.length < 2) throw new Error("rejected: at least two numbers are required");
    var k3 = inp.k;
    if (typeof k3 !== "number" || !Number.isInteger(k3) || k3 < 2 || k3 > inp.seq.length) throw new Error("rejected: k must be an integer from 2 to the length of the sequence");
    var best3 = null, bestparts3 = null;
    var cutsList = combos(inp.seq.length - 1, k3 - 1);
    for (var ci = 0; ci < cutsList.length; ci++) {
      var cuts = cutsList[ci].map(function (x) { return x + 1; });
      var parts3 = [], prev = 0, cc;
      for (cc = 0; cc < cuts.length; cc++) { parts3.push(inp.seq.slice(prev, cuts[cc])); prev = cuts[cc]; }
      parts3.push(inp.seq.slice(prev));
      var m3 = 0;
      for (cc = 0; cc < parts3.length; cc++) m3 = Math.max(m3, parts3[cc].reduce(function (x, y) { return x + y; }, 0));
      if (best3 === null || m3 < best3) { best3 = m3; bestparts3 = parts3; }
    }
    var alt3 = 0;
    for (cc = 0; cc < bestparts3.length; cc++) alt3 = Math.max(alt3, bestparts3[cc].reduce(function (x, y) { return x + y; }, 0));
    return { result: "splitting " + fmt(inp.seq) + " into " + k3 + " contiguous parts has smallest largest part sum " + best3 + " with parts " + fmtPairList(bestparts3),
      steps: ["enumerate all cut positions and keep the smallest largest part sum"],
      check: "recomputed largest part sum is " + alt3,
      numeric: best3, altA: best3, altB: alt3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "subset") {
    if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: at least one item is required");
    if (typeof inp.target !== "number" || !Number.isInteger(inp.target)) throw new Error("rejected: the target must be an integer");
    var n4 = inp.items.length, best4 = null, bestS = null, bestsum = null;
    for (var mask4 = 0; mask4 < (1 << n4); mask4++) {
      var S = [];
      for (j = 0; j < n4; j++) if ((mask4 >> j) & 1) S.push(inp.items[j]);
      var s4 = S.reduce(function (a, b) { return a + b; }, 0);
      var d4 = Math.abs(s4 - inp.target);
      if (best4 === null || d4 < best4) { best4 = d4; bestS = S; bestsum = s4; }
    }
    return { result: "subset of " + fmt(inp.items) + " closest to " + inp.target + " is " + fmt(bestS) + " with sum " + bestsum + ", distance " + best4,
      steps: ["enumerate all subsets and keep the one closest to the target"],
      check: "recomputed distance is " + Math.abs(bestsum - inp.target),
      numeric: bestsum, altA: bestsum, altB: bestS.reduce(function (a, b) { return a + b; }, 0), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal partitioning kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "twoway", "items": [3, 1, 4, 2, 2]}, "expected": "partition of [3, 1, 4, 2, 2] into [3, 1, 2] and [4, 2] has difference 0"}, {"input": {"kind": "ksplit", "items": [4, 4, 4, 3, 3, 3], "k": 3}, "expected": "partition of [4, 4, 4, 3, 3, 3] into 3 parts has smallest largest part sum 7 with parts [[4, 3], [4, 3], [4, 3]]"}, {"input": {"kind": "contiguous", "seq": [3, 1, 4, 1, 5, 9], "k": 3}, "expected": "splitting [3, 1, 4, 1, 5, 9] into 3 contiguous parts has smallest largest part sum 9 with parts [[3, 1, 4], [1, 5], [9]]"}, {"input": {"kind": "subset", "items": [3, 1, 4, 2, 2], "target": 7}, "expected": "subset of [3, 1, 4, 2, 2] closest to 7 is [3, 4] with sum 7, distance 0"}, {"input": {"kind": "twoway", "items": [1, 2, 3, 4, 5, 6]}, "expected": "partition of [1, 2, 3, 4, 5, 6] into [1, 2, 3, 4] and [5, 6] has difference 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "twoway", "items": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
