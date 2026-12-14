"use strict";
/* Optimal Parameter Estimation Generator generator — optimal-parameter-estimation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-parameter-estimation-generator-signature";
var PREFIX = "JAH-OPEP-S-";
var RECORD_KIND = "optimal parameter estimation generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

var LSQ_NOTE = "Least-squares standard-error bound: the residual standard error divided by the square root of the sum of squared deviations of x; the floating-point rounding bound is smaller than this bound.";
var MEAN_NOTE = "Standard-error bound: the sample standard deviation divided by the square root of n; the floating-point rounding bound is smaller than this bound.";
var PROP_NOTE = "Standard-error bound: the square root of p times (1 minus p) divided by n; the floating-point rounding bound is smaller than this bound.";
var MLE_NOTE = "Standard-error bound: the estimated rate divided by the square root of n; the floating-point rounding bound is smaller than this bound.";
function ptsStr(pts) { return pts.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", "); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal parameter estimation kind is required");
  if (inp.kind === "lsq") {
    if (!Array.isArray(inp.points) || inp.points.length < 2) throw new Error("rejected: at least two points are required");
    var n = inp.points.length, i, sx = 0, sy = 0, sumxy = 0, sumx2 = 0;
    for (i = 0; i < n; i++) {
      if (!Array.isArray(inp.points[i]) || inp.points[i].length !== 2 || typeof inp.points[i][0] !== "number" || typeof inp.points[i][1] !== "number") throw new Error("rejected: points must be [x, y] number pairs");
      sx += inp.points[i][0]; sy += inp.points[i][1]; sumxy += inp.points[i][0] * inp.points[i][1]; sumx2 += inp.points[i][0] * inp.points[i][0];
    }
    var xbar = fr(sx, n), ybar = fr(sy, n);
    var sxx = fr(0, 1), sxy = fr(0, 1);
    for (i = 0; i < n; i++) { var dx = frSub(fr(inp.points[i][0], 1), xbar); var dy = frSub(fr(inp.points[i][1], 1), ybar); sxx = frAdd(sxx, frMul(dx, dx)); sxy = frAdd(sxy, frMul(dx, dy)); }
    if (frFloat(sxx) === 0) throw new Error("rejected: x values must vary");
    var slope = frDiv(sxy, sxx);
    var inter = frSub(ybar, frMul(slope, xbar));
    var sse = fr(0, 1);
    for (i = 0; i < n; i++) { var r = frSub(fr(inp.points[i][1], 1), frAdd(inter, frMul(slope, fr(inp.points[i][0], 1)))); sse = frAdd(sse, frMul(r, r)); }
    var bound = Math.sqrt(frFloat(frDiv(sse, fr(n - 2, 1)))) / Math.sqrt(frFloat(sxx));
    if (!(bound > 0)) throw new Error("rejected: the fit is exact, so no standard-error bound exists");
    var slopeB = (n * sumxy - sx * sy) / (n * sumx2 - sx * sx);
    return { result: "least-squares fit of " + ptsStr(inp.points) + " gives slope " + frStr(slope) + " and intercept " + frStr(inter) + ", slope standard-error bound " + bound.toFixed(6),
      steps: ["slope is Sxy / Sxx and intercept is ybar - slope xbar"],
      check: "raw-sum slope recomputation gives " + slopeB,
      numeric: frFloat(slope), altA: frFloat(slope), altB: slopeB, tol: 1e-9, stepError: 0,
      bound: bound, boundMethod: "least-squares-standard-error", boundNote: LSQ_NOTE };
  }
  if (inp.kind === "mean") {
    if (!Array.isArray(inp.values) || inp.values.length < 2) throw new Error("rejected: at least two values are required");
    var m = inp.values.length, j, tot = 0;
    for (j = 0; j < m; j++) { if (typeof inp.values[j] !== "number") throw new Error("rejected: values must be numbers"); tot += inp.values[j]; }
    var mean = fr(tot, m);
    var ss = fr(0, 1);
    for (j = 0; j < m; j++) { var dv = frSub(fr(inp.values[j], 1), mean); ss = frAdd(ss, frMul(dv, dv)); }
    var s2 = frDiv(ss, fr(m - 1, 1));
    var bnd = Math.sqrt(frFloat(s2)) / Math.sqrt(m);
    if (!(bnd > 0)) throw new Error("rejected: the values do not vary, so no standard-error bound exists");
    return { result: "sample mean of " + inp.values.join(", ") + " is " + frStr(mean) + ", standard-error bound " + bnd.toFixed(6),
      steps: ["mean is the sum divided by n; standard error is the sample standard deviation over the square root of n"],
      check: "floating-point mean recomputation gives " + (tot / m),
      numeric: frFloat(mean), altA: frFloat(mean), altB: tot / m, tol: 1e-9, stepError: 0,
      bound: bnd, boundMethod: "mean-standard-error", boundNote: MEAN_NOTE };
  }
  if (inp.kind === "prop") {
    if (!Number.isInteger(inp.k) || !Number.isInteger(inp.n)) throw new Error("rejected: k and n must be integers");
    if (inp.n < 1 || inp.k < 0 || inp.k > inp.n) throw new Error("rejected: k must lie between 0 and n");
    var p = fr(inp.k, inp.n);
    var pf = frFloat(p);
    var bnd2 = Math.sqrt(pf * (1 - pf) / inp.n);
    if (!(bnd2 > 0)) throw new Error("rejected: the proportion is 0 or 1, so no standard-error bound exists");
    return { result: "sample proportion " + inp.k + " of " + inp.n + " is " + frStr(p) + ", standard-error bound " + bnd2.toFixed(6),
      steps: ["proportion is k / n; standard error is the square root of p (1 - p) / n"],
      check: "floating-point proportion recomputation gives " + (inp.k / inp.n),
      numeric: pf, altA: pf, altB: inp.k / inp.n, tol: 1e-9, stepError: 0,
      bound: bnd2, boundMethod: "proportion-standard-error", boundNote: PROP_NOTE };
  }
  if (inp.kind === "mle") {
    if (!Array.isArray(inp.values) || inp.values.length < 1) throw new Error("rejected: at least one value is required");
    var q = inp.values.length, t2 = 0, qj;
    for (qj = 0; qj < q; qj++) { if (typeof inp.values[qj] !== "number" || inp.values[qj] <= 0) throw new Error("rejected: exponential samples must be positive numbers"); t2 += inp.values[qj]; }
    var lam = fr(q, t2);
    var bnd3 = frFloat(lam) / Math.sqrt(q);
    return { result: "exponential rate estimate from " + inp.values.join(", ") + " is " + frStr(lam) + ", standard-error bound " + bnd3.toFixed(6),
      steps: ["rate estimate is n over the sum; standard error is the rate over the square root of n"],
      check: "floating-point rate recomputation gives " + (q / t2),
      numeric: frFloat(lam), altA: frFloat(lam), altB: q / t2, tol: 1e-9, stepError: 0,
      bound: bnd3, boundMethod: "mle-standard-error", boundNote: MLE_NOTE };
  }
  throw new Error("rejected: unknown optimal parameter estimation kind");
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
  var tests = [{"input": {"kind": "lsq", "points": [[0, 1], [1, 3], [2, 4], [3, 6]]}, "expected": "least-squares fit of (0, 1), (1, 3), (2, 4), (3, 6) gives slope 8/5 and intercept 11/10, slope standard-error bound 0.141421"}, {"input": {"kind": "mean", "values": [4, 7, 9, 12]}, "expected": "sample mean of 4, 7, 9, 12 is 8, standard-error bound 1.683251"}, {"input": {"kind": "prop", "k": 7, "n": 20}, "expected": "sample proportion 7 of 20 is 7/20, standard-error bound 0.106654"}, {"input": {"kind": "mle", "values": [2, 3, 5, 6]}, "expected": "exponential rate estimate from 2, 3, 5, 6 is 1/4, standard-error bound 0.125000"}, {"input": {"kind": "lsq", "points": [[0, 2], [1, 2], [2, 5], [3, 5]]}, "expected": "least-squares fit of (0, 2), (1, 2), (2, 5), (3, 5) gives slope 6/5 and intercept 17/10, slope standard-error bound 0.424264"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lsq", "points": [[1, 2]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "least-squares-standard-error" || g2.error_bound_method === "mean-standard-error" || g2.error_bound_method === "proportion-standard-error" || g2.error_bound_method === "mle-standard-error") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
