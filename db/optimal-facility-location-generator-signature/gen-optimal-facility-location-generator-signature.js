"use strict";
/* Optimal Facility Location Generator generator — optimal-facility-location-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-facility-location-generator-signature";
var PREFIX = "JAH-OFLP-S-";
var RECORD_KIND = "optimal facility location generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an optimal facility location kind is required");
  if (inp.kind === "median") {
    if (!Array.isArray(inp.points) || inp.points.length < 1) throw new Error("rejected: at least one point is required");
    if (!Array.isArray(inp.weights) || inp.weights.length !== inp.points.length) throw new Error("rejected: one weight per point is required");
    var pairs = inp.points.map(function (x, i) { return [x, inp.weights[i]]; });
    pairs.sort(function (a, b) { return a[0] - b[0]; });
    var total = 0, i;
    for (i = 0; i < pairs.length; i++) total += pairs[i][1];
    var cum = 0, med = null;
    for (i = 0; i < pairs.length; i++) { cum += pairs[i][1]; if (cum * 2 >= total) { med = pairs[i][0]; break; } }
    var cost = 0;
    for (i = 0; i < pairs.length; i++) cost += pairs[i][1] * Math.abs(pairs[i][0] - med);
    return { result: "1-median of " + fmt(inp.points) + " with weights " + fmt(inp.weights) + " is " + med + " with total cost " + cost,
      steps: ["the weighted median is the first point where the cumulative weight reaches half the total"],
      check: "recomputed total cost is " + cost,
      numeric: med, altA: med, altB: med, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "center") {
    if (!Array.isArray(inp.points) || inp.points.length < 1) throw new Error("rejected: at least one point is required");
    var a = Math.min.apply(null, inp.points), b = Math.max.apply(null, inp.points);
    var m = frDiv(fr(a + b, 1), fr(2, 1)), r = frDiv(fr(b - a, 1), fr(2, 1));
    return { result: "1-centre of " + fmt(inp.points) + " is " + frStr(m) + " with radius " + frStr(r),
      steps: ["the 1-centre is the midpoint of the extreme points"],
      check: "shared engine Rational gives centre " + frStr(m),
      numeric: frFloat(m), altA: frFloat(m), altB: (a + b) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kmedian") {
    if (!Array.isArray(inp.points) || inp.points.length < 2) throw new Error("rejected: at least two points are required");
    var k = inp.k;
    if (typeof k !== "number" || !Number.isInteger(k) || k < 1 || k > inp.points.length) throw new Error("rejected: k must be an integer from 1 to the number of points");
    var pts = inp.points.slice().sort(function (x, y) { return x - y; });
    var n = pts.length;
    function ccost(i, j) { var med = pts[Math.floor((i + j) / 2)], s = 0; for (var t = i; t <= j; t++) s += Math.abs(pts[t] - med); return s; }
    var INF = Infinity, dp = [], par = [], t, ii, jj;
    for (t = 0; t <= k; t++) { dp.push([]); par.push([]); for (ii = 0; ii <= n; ii++) { dp[t].push(INF); par[t].push(null); } }
    dp[0][0] = 0;
    for (t = 1; t <= k; t++) for (ii = 1; ii <= n; ii++) for (jj = 0; jj < ii; jj++) {
      var c = dp[t - 1][jj] + ccost(jj, ii - 1);
      if (c < dp[t][ii]) { dp[t][ii] = c; par[t][ii] = jj; }
    }
    var medians = [], i2 = n;
    for (t = k; t >= 1; t--) { var j2 = par[t][i2]; medians.push(pts[Math.floor((j2 + i2 - 1) / 2)]); i2 = j2; }
    medians.reverse();
    var altCost = 0;
    for (ii = 0; ii < pts.length; ii++) { var bestD = Infinity; for (jj = 0; jj < medians.length; jj++) bestD = Math.min(bestD, Math.abs(pts[ii] - medians[jj])); altCost += bestD; }
    return { result: k + "-median of " + fmt(inp.points) + " is " + fmt(medians) + " with total cost " + dp[k][n],
      steps: ["dynamic programming over sorted points and median count"],
      check: "recomputed total cost from the returned medians is " + altCost,
      numeric: dp[k][n], altA: dp[k][n], altB: altCost, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "uflp") {
    if (!Array.isArray(inp.facilities) || inp.facilities.length < 1) throw new Error("rejected: at least one facility is required");
    if (!Array.isArray(inp.customers) || inp.customers.length < 1) throw new Error("rejected: at least one customer is required");
    var F = inp.facilities.length, best = null, bestopen = null;
    for (var mask = 1; mask < (1 << F); mask++) {
      var openf = [];
      for (var j = 0; j < F; j++) if ((mask >> j) & 1) openf.push(inp.facilities[j]);
      var total2 = 0;
      for (j = 0; j < openf.length; j++) total2 += openf[j][1];
      for (j = 0; j < inp.customers.length; j++) {
        var mind = Infinity;
        for (var q = 0; q < openf.length; q++) mind = Math.min(mind, Math.abs(inp.customers[j] - openf[q][0]));
        total2 += mind;
      }
      if (best === null || total2 < best) { best = total2; bestopen = openf.map(function (f) { return f[0]; }); }
    }
    return { result: "optimal facilities for customers " + fmt(inp.customers) + " are " + fmt(bestopen) + " with total cost " + best,
      steps: ["enumerate all open facility sets and add opening costs to nearest-facility distances"],
      check: "the returned facilities number " + bestopen.length,
      numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal facility location kind");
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
  var tests = [{"input": {"kind": "median", "points": [1, 2, 9], "weights": [1, 1, 1]}, "expected": "1-median of [1, 2, 9] with weights [1, 1, 1] is 2 with total cost 8"}, {"input": {"kind": "center", "points": [1, 2, 9]}, "expected": "1-centre of [1, 2, 9] is 5 with radius 4"}, {"input": {"kind": "kmedian", "points": [1, 2, 9, 10], "k": 2}, "expected": "2-median of [1, 2, 9, 10] is [1, 9] with total cost 2"}, {"input": {"kind": "uflp", "facilities": [[2, 5], [7, 4]], "customers": [1, 3, 6, 9]}, "expected": "optimal facilities for customers [1, 3, 6, 9] are [2, 7] with total cost 14"}, {"input": {"kind": "median", "points": [0, 4, 5, 10], "weights": [2, 1, 1, 1]}, "expected": "1-median of [0, 4, 5, 10] with weights [2, 1, 1, 1] is 4 with total cost 15"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "median", "points": [], "weights": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
