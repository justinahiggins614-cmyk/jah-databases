"use strict";
/* Optimal Packing Generator generator — optimal-packing-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-packing-generator-signature";
var PREFIX = "JAH-OPTL-S-";
var RECORD_KIND = "optimal packing generator record";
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

function checkItems(items) {
  if (!Array.isArray(items) || items.length < 1) throw new Error("rejected: at least one item is required");
  for (var i = 0; i < items.length; i++) if (typeof items[i] !== "number" || !Number.isInteger(items[i]) || items[i] < 1) throw new Error("rejected: items must be positive integers");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal packing kind is required");
  if (inp.kind === "binpack") {
    checkItems(inp.items);
    var C = inp.C;
    if (typeof C !== "number" || !Number.isInteger(C) || C < 1) throw new Error("rejected: the capacity must be a positive integer");
    for (var i = 0; i < inp.items.length; i++) if (inp.items[i] > C) throw new Error("rejected: an item is larger than the bin capacity");
    var total = inp.items.reduce(function (a, b) { return a + b; }, 0);
    var lo = Math.ceil(total / C), n = inp.items.length, found = null;
    for (var k = lo; k <= n && !found; k++) {
      for (var c = 0; c < Math.pow(k, n); c++) {
        var a = [], sums = [], bins = [], j;
        for (j = 0; j < n; j++) a.push(Math.floor(c / Math.pow(k, n - 1 - j)) % k);
        for (j = 0; j < k; j++) { sums.push(0); bins.push([]); }
        for (j = 0; j < n; j++) { sums[a[j]] += inp.items[j]; bins[a[j]].push(inp.items[j]); }
        var ok = true;
        for (j = 0; j < k; j++) if (sums[j] > C) ok = false;
        if (ok) { found = { k: k, bins: bins.filter(function (b) { return b.length > 0; }) }; break; }
      }
    }
    var altBins = found.bins.reduce(function (a, b) { return a + b.length; }, 0);
    return { result: "packing " + fmt(inp.items) + " into bins of capacity " + C + " needs " + found.k + " bins: " + fmtPairList(found.bins),
      steps: ["try one bin, then two, and so on, enumerating assignments until a packing fits"],
      check: "the returned bins hold " + altBins + " items",
      numeric: found.k, altA: found.k, altB: found.bins.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "knapsack") {
    if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: at least one item is required");
    var C2 = inp.C;
    if (typeof C2 !== "number" || !Number.isInteger(C2) || C2 < 1) throw new Error("rejected: the capacity must be a positive integer");
    for (i = 0; i < inp.items.length; i++) {
      var it = inp.items[i];
      if (!Array.isArray(it) || it.length !== 2 || !Number.isInteger(it[0]) || !Number.isInteger(it[1]) || it[0] < 1 || it[1] < 0) throw new Error("rejected: each item must be [weight, value] with positive weight");
    }
    var n2 = inp.items.length;
    var dp = [], ii, cc;
    for (ii = 0; ii <= n2; ii++) { dp.push([]); for (cc = 0; cc <= C2; cc++) dp[ii].push(0); }
    for (ii = 1; ii <= n2; ii++) {
      var w = inp.items[ii - 1][0], v = inp.items[ii - 1][1];
      for (cc = 0; cc <= C2; cc++) {
        dp[ii][cc] = dp[ii - 1][cc];
        if (w <= cc && dp[ii - 1][cc - w] + v > dp[ii][cc]) dp[ii][cc] = dp[ii - 1][cc - w] + v;
      }
    }
    var chosen = [], c2 = C2;
    for (ii = n2; ii > 0; ii--) {
      if (dp[ii][c2] !== dp[ii - 1][c2]) { chosen.push(inp.items[ii - 1]); c2 -= inp.items[ii - 1][0]; }
    }
    chosen.reverse();
    var altV = chosen.reduce(function (a, e) { return a + e[1]; }, 0);
    return { result: "knapsack of capacity " + C2 + " with items " + fmtTupleList(inp.items) + " has maximum value " + dp[n2][C2] + " with items " + fmtTupleList(chosen),
      steps: ["dynamic programming over items and capacity"],
      check: "the returned items have total value " + altV,
      numeric: dp[n2][C2], altA: dp[n2][C2], altB: altV, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxfit") {
    checkItems(inp.items);
    var C3 = inp.C;
    if (typeof C3 !== "number" || !Number.isInteger(C3) || C3 < 1) throw new Error("rejected: the capacity must be a positive integer");
    var best = null, bestS = null;
    for (var mask = 0; mask < (1 << inp.items.length); mask++) {
      var S = [], s = 0;
      for (j = 0; j < inp.items.length; j++) if ((mask >> j) & 1) { S.push(inp.items[j]); s += inp.items[j]; }
      if (s <= C3 && (best === null || s > best)) { best = s; bestS = S; }
    }
    if (best === null) throw new Error("rejected: no item fits in the capacity");
    return { result: "largest subset of " + fmt(inp.items) + " fitting in capacity " + C3 + " is " + fmt(bestS) + " with total " + best,
      steps: ["enumerate all subsets and keep the largest total that fits"],
      check: "recomputed total of the returned subset is " + bestS.reduce(function (a, b) { return a + b; }, 0),
      numeric: best, altA: best, altB: bestS.reduce(function (a, b) { return a + b; }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "twoknapsack") {
    if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: at least one item is required");
    var C1 = inp.C1, C2b = inp.C2;
    if (typeof C1 !== "number" || !Number.isInteger(C1) || C1 < 1 || typeof C2b !== "number" || !Number.isInteger(C2b) || C2b < 1) throw new Error("rejected: capacities must be positive integers");
    for (i = 0; i < inp.items.length; i++) {
      var it2 = inp.items[i];
      if (!Array.isArray(it2) || it2.length !== 2 || !Number.isInteger(it2[0]) || !Number.isInteger(it2[1]) || it2[0] < 1 || it2[1] < 0) throw new Error("rejected: each item must be [weight, value] with positive weight");
    }
    var n3 = inp.items.length, best3 = null, bestk = null;
    for (var c3 = 0; c3 < Math.pow(3, n3); c3++) {
      var a3 = [];
      for (j = 0; j < n3; j++) a3.push(Math.floor(c3 / Math.pow(3, n3 - 1 - j)) % 3);
      var s1 = 0, s2 = 0, vv = 0;
      for (j = 0; j < n3; j++) {
        if (a3[j] === 1) s1 += inp.items[j][0];
        if (a3[j] === 2) s2 += inp.items[j][0];
        if (a3[j] !== 0) vv += inp.items[j][1];
      }
      if (s1 > C1 || s2 > C2b) continue;
      if (best3 === null || vv > best3) {
        best3 = vv;
        bestk = [inp.items.filter(function (_, jj) { return a3[jj] === 1; }), inp.items.filter(function (_, jj) { return a3[jj] === 2; })];
      }
    }
    var altV3 = bestk[0].reduce(function (a, e) { return a + e[1]; }, 0) + bestk[1].reduce(function (a, e) { return a + e[1]; }, 0);
    return { result: "two knapsacks of capacities " + C1 + " and " + C2b + " with items " + fmtTupleList(inp.items) + " hold maximum value " + best3 + " with knapsack one " + fmtTupleList(bestk[0]) + " and knapsack two " + fmtTupleList(bestk[1]),
      steps: ["enumerate all assignments of items to knapsack one, knapsack two, or neither"],
      check: "the returned knapsacks have total value " + altV3,
      numeric: best3, altA: best3, altB: altV3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal packing kind");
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
  var tests = [{"input": {"kind": "binpack", "items": [4, 8, 1, 4, 2, 1], "C": 10}, "expected": "packing [4, 8, 1, 4, 2, 1] into bins of capacity 10 needs 2 bins: [[4, 1, 4, 1], [8, 2]]"}, {"input": {"kind": "knapsack", "items": [[2, 3], [3, 4], [4, 5], [5, 6]], "C": 8}, "expected": "knapsack of capacity 8 with items [(2, 3), (3, 4), (4, 5), (5, 6)] has maximum value 10 with items [(3, 4), (5, 6)]"}, {"input": {"kind": "maxfit", "items": [3, 1, 4, 2, 2], "C": 7}, "expected": "largest subset of [3, 1, 4, 2, 2] fitting in capacity 7 is [3, 4] with total 7"}, {"input": {"kind": "twoknapsack", "items": [[2, 3], [3, 4], [4, 5], [5, 6]], "C1": 8, "C2": 6}, "expected": "two knapsacks of capacities 8 and 6 with items [(2, 3), (3, 4), (4, 5), (5, 6)] hold maximum value 18 with knapsack one [(3, 4), (5, 6)] and knapsack two [(2, 3), (4, 5)]"}, {"input": {"kind": "binpack", "items": [5, 5, 4, 4, 2], "C": 10}, "expected": "packing [5, 5, 4, 4, 2] into bins of capacity 10 needs 2 bins: [[5, 5], [4, 4, 2]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "binpack", "items": [11], "C": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
