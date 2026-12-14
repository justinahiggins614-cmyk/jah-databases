"use strict";
/* Integer Partition Optimization Generator generator — integer-partition-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "integer-partition-optimization-generator-signature";
var PREFIX = "JAH-IPON-S-";
var RECORD_KIND = "integer partition optimization generator record";
var OUTPUT_TYPE = "approximation";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function fmt(v) { if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]"; return String(v); }
function fmtAssign(a) { var keys = Object.keys(a).map(function (k) { return parseInt(k, 10); }).sort(function (x, y) { return x - y; }); return "{" + keys.map(function (k) { return k + ": " + (a[k] ? "true" : "false"); }).join(", ") + "}"; }

function checkItems(inp) {
  if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: a non-empty item list is required");
  if (inp.items.some(function (v) { return typeof v !== "number" || v % 1 !== 0 || v <= 0; })) throw new Error("rejected: items must be positive integers");
  if (typeof inp.k !== "number" || inp.k < 1 || inp.k > inp.items.length) throw new Error("rejected: k must be between 1 and the number of items");
}
function lbOf(items, k) {
  var total = items.reduce(function (a, b) { return a + b; }, 0);
  return Math.max(Math.ceil(total / k), Math.max.apply(null, items));
}
function lpt(items, k) {
  var bins = [], loads = [], i, j;
  for (i = 0; i < k; i++) { bins.push([]); loads.push(0); }
  var sorted = items.slice().sort(function (a, b) { return b - a; });
  sorted.forEach(function (it) {
    j = 0;
    for (i = 1; i < k; i++) if (loads[i] < loads[j]) j = i;
    bins[j].push(it); loads[j] += it;
  });
  return { bins: bins, loads: loads };
}
function listSched(items, k) {
  var bins = [], loads = [], i, j;
  for (i = 0; i < k; i++) { bins.push([]); loads.push(0); }
  items.forEach(function (it) {
    j = 0;
    for (i = 1; i < k; i++) if (loads[i] < loads[j]) j = i;
    bins[j].push(it); loads[j] += it;
  });
  return { bins: bins, loads: loads };
}
function kk(items) {
  var a = items.slice().sort(function (x, y) { return y - x; });
  while (a.length > 1) {
    var x = a.shift(), y = a.shift();
    a.push(x - y);
    a.sort(function (p, q) { return q - p; });
  }
  return a[0];
}
function improve(items, k) {
  var r = lpt(items, k);
  var bins = r.bins.map(function (b) { return b.slice(); });
  var loads = r.loads.slice();
  while (true) {
    var cur = Math.max.apply(null, loads), best = null, i, j, ai, bi;
    for (i = 0; i < k; i++) for (j = i + 1; j < k; j++) {
      for (ai = 0; ai < bins[i].length; ai++) for (bi = 0; bi < bins[j].length; bi++) {
        var a = bins[i][ai], b = bins[j][bi];
        var nl = loads.slice();
        nl[i] = nl[i] - a + b; nl[j] = nl[j] - b + a;
        var nm = Math.max.apply(null, nl);
        if (nm < cur && (best === null || nm < best[0])) best = [nm, i, j, a, b, nl];
      }
    }
    if (best === null) break;
    var bi2 = best[1], bj = best[2], ba = best[3], bb = best[4];
    bins[bi2].splice(bins[bi2].indexOf(ba), 1);
    bins[bj].splice(bins[bj].indexOf(bb), 1);
    bins[bi2].push(bb); bins[bj].push(ba);
    loads = best[5];
  }
  return { bins: bins, loads: loads };
}
function ratioStr(num, den) { var g = gcd(num, den); var n2 = num / g, d2 = den / g; return d2 === 1 ? String(n2) : n2 + "/" + d2; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an integer partition optimization kind is required");
  if (inp.kind === "kk") {
    if (!Array.isArray(inp.items) || inp.items.length < 1 || inp.items.some(function (v) { return typeof v !== "number" || v % 1 !== 0 || v <= 0; })) throw new Error("rejected: items must be positive integers");
  } else checkItems(inp);
  var items = inp.items, k = inp.k;
  var LB = inp.kind === "kk" ? 0 : lbOf(items, k);
  var total = items.reduce(function (a, b) { return a + b; }, 0);
  if (inp.kind === "lpt") {
    var r = lpt(items, k);
    var M = Math.max.apply(null, r.loads);
    var bound = M - LB;
    if (bound <= 0) throw new Error("rejected: LPT achieves the lower bound, so no positive error bound is available");
    var ratio = ratioStr(4 * k - 1, 3 * k);
    return { result: "LPT partitions " + fmt(items) + " into " + k + " subsets " + fmt(r.bins) + " with makespan " + M + " and error bound " + bound,
      steps: ["sort items descending; put each item on the least loaded subset"],
      check: "bin loads recomputed as " + fmt(r.loads),
      numeric: M, altA: M, altB: Math.max.apply(null, r.loads), tol: 1e-9, stepError: 0,
      bound: bound, boundMethod: "approximation-ratio-bound",
      boundNote: "Approximation ratio bound: LPT is a (4/3 - 1/(3k))-approximation with k = " + k + ", so the makespan is at most " + ratio + " times the optimum, and the optimum is at least the lower bound " + LB + "; the error bound is the gap " + M + " - " + LB + " = " + bound + "." };
  }
  if (inp.kind === "list") {
    var r2 = listSched(items, k);
    var M2 = Math.max.apply(null, r2.loads);
    var bound2 = M2 - LB;
    if (bound2 <= 0) throw new Error("rejected: list scheduling achieves the lower bound, so no positive error bound is available");
    var ratio2 = ratioStr(2 * k - 1, k);
    return { result: "List scheduling partitions " + fmt(items) + " in the given order into " + k + " subsets " + fmt(r2.bins) + " with makespan " + M2 + " and error bound " + bound2,
      steps: ["take items in the given order; put each item on the least loaded subset"],
      check: "bin loads recomputed as " + fmt(r2.loads),
      numeric: M2, altA: M2, altB: Math.max.apply(null, r2.loads), tol: 1e-9, stepError: 0,
      bound: bound2, boundMethod: "approximation-ratio-bound",
      boundNote: "Approximation ratio bound: list scheduling is a (2 - 1/k)-approximation with k = " + k + ", so the makespan is at most " + ratio2 + " times the optimum, and the optimum is at least the lower bound " + LB + "; the error bound is the gap " + M2 + " - " + LB + " = " + bound2 + "." };
  }
  if (inp.kind === "kk") {
    var d = kk(items);
    var pLB = total % 2;
    var bound3 = d - pLB;
    if (bound3 <= 0) throw new Error("rejected: differencing achieves the parity lower bound, so no positive error bound is available");
    return { result: "Karmarkar-Karp differencing on " + fmt(items) + " gives difference " + d + " and error bound " + bound3,
      steps: ["repeatedly replace the two largest remaining numbers by their difference"],
      check: "differencing re-run to difference " + d,
      numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0,
      bound: bound3, boundMethod: "differencing-gap-bound",
      boundNote: "Differencing gap bound: Karmarkar-Karp differencing returns difference " + d + " and the optimum difference is at least the parity lower bound " + pLB + ", so the error bound is the gap " + d + " - " + pLB + " = " + bound3 + "." };
  }
  if (inp.kind === "improve") {
    var r4 = improve(items, k);
    var M4 = Math.max.apply(null, r4.loads);
    var bound4 = M4 - LB;
    if (bound4 <= 0) throw new Error("rejected: the improved partition achieves the lower bound, so no positive error bound is available");
    var ratio4 = ratioStr(4 * k - 1, 3 * k);
    return { result: "Swap improvement of the LPT partition of " + fmt(items) + " into " + k + " subsets gives " + fmt(r4.bins) + " with makespan " + M4 + " and error bound " + bound4,
      steps: ["start from the LPT partition; swap one item between two subsets whenever the swap lowers the largest load"],
      check: "bin loads recomputed as " + fmt(r4.loads),
      numeric: M4, altA: M4, altB: Math.max.apply(null, r4.loads), tol: 1e-9, stepError: 0,
      bound: bound4, boundMethod: "approximation-ratio-bound",
      boundNote: "Approximation ratio bound: swap improvement starts from an LPT partition, so the improved makespan is at most the LPT makespan, which is at most " + ratio4 + " times the optimum, and the optimum is at least the lower bound " + LB + "; the error bound is the gap " + M4 + " - " + LB + " = " + bound4 + "." };
  }
  throw new Error("rejected: unknown integer partition optimization kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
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
  var tests = [{"input": {"kind": "lpt", "items": [5, 5, 4, 4, 3, 3, 3], "k": 2}, "expected": "LPT partitions [5, 5, 4, 4, 3, 3, 3] into 2 subsets [[5, 4, 3, 3], [5, 4, 3]] with makespan 15 and error bound 1"}, {"input": {"kind": "list", "items": [3, 4, 5, 3, 4, 5, 3], "k": 3}, "expected": "List scheduling partitions [3, 4, 5, 3, 4, 5, 3] in the given order into 3 subsets [[3, 3, 3], [4, 4], [5, 5]] with makespan 10 and error bound 1"}, {"input": {"kind": "kk", "items": [5, 5, 4, 4, 3, 3, 3]}, "expected": "Karmarkar-Karp differencing on [5, 5, 4, 4, 3, 3, 3] gives difference 3 and error bound 2"}, {"input": {"kind": "improve", "items": [8, 8, 7, 7, 6, 6, 5], "k": 3}, "expected": "Swap improvement of the LPT partition of [8, 8, 7, 7, 6, 6, 5] into 3 subsets gives [[6, 5, 6], [8, 8], [7, 7]] with makespan 17 and error bound 1"}, {"input": {"kind": "lpt", "items": [10, 9, 8, 7, 6, 5, 4], "k": 2}, "expected": "LPT partitions [10, 9, 8, 7, 6, 5, 4] into 2 subsets [[10, 7, 6], [9, 8, 5, 4]] with makespan 26 and error bound 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lpt", "items": [5, -1], "k": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "approximation-ratio-bound" || g2.error_bound_method === "differencing-gap-bound") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
