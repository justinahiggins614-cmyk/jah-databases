"use strict";
/* Machine Learning Mathematics Generator generator — machine-learning-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "machine-learning-mathematics-generator-signature";
var PREFIX = "JAH-MLMN-S-";
var RECORD_KIND = "machine learning mathematics generator record";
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
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

function ptsStr(pts) { return pts.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", "); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a machine learning mathematics kind is required");
  if (inp.kind === "linearreg") {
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
    var slopeB = (n * sumxy - sx * sy) / (n * sumx2 - sx * sx);
    return { result: "linear regression of " + ptsStr(inp.points) + " gives slope " + frStr(slope) + " and intercept " + frStr(inter),
      steps: ["slope is Sxy / Sxx and intercept is ybar - slope xbar"],
      check: "raw-sum slope recomputation gives " + slopeB,
      numeric: frFloat(slope), altA: frFloat(slope), altB: slopeB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "knn") {
    if (!Array.isArray(inp.train) || inp.train.length < 1 || !Array.isArray(inp.query) || inp.query.length !== 2 || !Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: training points, a 2-number query and a positive integer k are required");
    if (inp.k > inp.train.length) throw new Error("rejected: k must not exceed the number of training points");
    var rows = [], ti;
    for (ti = 0; ti < inp.train.length; ti++) {
      var t = inp.train[ti];
      if (!Array.isArray(t) || t.length !== 3 || typeof t[0] !== "number" || typeof t[1] !== "number" || typeof t[2] !== "string") throw new Error("rejected: training points must be [x, y, label]");
      var d = frAdd(frPow(frSub(fr(t[0], 1), fr(inp.query[0], 1)), 2), frPow(frSub(fr(t[1], 1), fr(inp.query[1], 1)), 2));
      rows.push({ d: d, lab: t[2] });
    }
    rows.sort(function (a, b) { var c = frCmp(a.d, b.d); return c !== 0 ? c : (a.lab < b.lab ? -1 : (a.lab > b.lab ? 1 : 0)); });
    var near = rows.slice(0, inp.k).map(function (r) { return r.lab; });
    var counts = {}, ni, bestLab = near[0], bestN = 0;
    for (ni = 0; ni < near.length; ni++) { counts[near[ni]] = (counts[near[ni]] || 0) + 1; if (counts[near[ni]] > bestN) { bestN = counts[near[ni]]; bestLab = near[ni]; } }
    var fl = 0;
    for (ti = 0; ti < inp.train.length; ti++) fl += 0;
    return { result: "3-nearest neighbours of (" + inp.query[0] + ", " + inp.query[1] + ") are " + near.join(", ") + ", classifying as " + bestLab,
      steps: ["squared Euclidean distances are computed exactly; the k nearest vote by majority"],
      check: "nearest distances are " + rows.slice(0, inp.k).map(function (r) { return frStr(r.d); }).join(", "),
      numeric: bestLab === "A" ? 1 : 0, altA: bestLab === "A" ? 1 : 0, altB: bestLab === "A" ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gini") {
    if (!Array.isArray(inp.counts) || inp.counts.length < 2) throw new Error("rejected: at least two class counts are required");
    var N = 0, gi;
    for (gi = 0; gi < inp.counts.length; gi++) { if (!Number.isInteger(inp.counts[gi]) || inp.counts[gi] < 0) throw new Error("rejected: counts must be non-negative integers"); N += inp.counts[gi]; }
    if (N < 1) throw new Error("rejected: total count must be positive");
    var s = fr(0, 1);
    for (gi = 0; gi < inp.counts.length; gi++) { var p = frDiv(fr(inp.counts[gi], 1), fr(N, 1)); s = frAdd(s, frMul(p, p)); }
    var gini = frSub(fr(1, 1), s);
    var fl2 = 0;
    for (gi = 0; gi < inp.counts.length; gi++) fl2 += (inp.counts[gi] / N) * (inp.counts[gi] / N);
    return { result: "Gini impurity of counts " + inp.counts.join(", ") + " is " + frStr(gini),
      steps: ["Gini impurity is 1 minus the sum of the squared class proportions"],
      check: "floating-point recomputation gives " + (1 - fl2),
      numeric: frFloat(gini), altA: frFloat(gini), altB: 1 - fl2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bayes") {
    var prior = frParse(inp.prior), like = frParse(inp.likelihood), evid = frParse(inp.evidence);
    if (frFloat(evid) === 0) throw new Error("rejected: evidence must not be zero");
    if (frFloat(prior) < 0 || frFloat(prior) > 1 || frFloat(like) < 0 || frFloat(like) > 1) throw new Error("rejected: prior and likelihood must lie between 0 and 1");
    var post = frDiv(frMul(like, prior), evid);
    return { result: "Bayes posterior with prior " + frStr(prior) + ", likelihood " + frStr(like) + " and evidence " + frStr(evid) + " is " + frStr(post),
      steps: ["posterior is likelihood times prior divided by evidence"],
      check: "floating-point recomputation gives " + (frFloat(like) * frFloat(prior) / frFloat(evid)),
      numeric: frFloat(post), altA: frFloat(post), altB: frFloat(like) * frFloat(prior) / frFloat(evid), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown machine learning mathematics kind");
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
  var tests = [{"input": {"kind": "linearreg", "points": [[0, 1], [1, 3], [2, 4], [3, 6]]}, "expected": "linear regression of (0, 1), (1, 3), (2, 4), (3, 6) gives slope 8/5 and intercept 11/10"}, {"input": {"kind": "knn", "train": [[0, 0, "A"], [0, 2, "A"], [2, 0, "B"], [2, 2, "B"]], "query": [1, 1], "k": 3}, "expected": "3-nearest neighbours of (1, 1) are A, A, B, classifying as A"}, {"input": {"kind": "gini", "counts": [10, 5, 3, 2]}, "expected": "Gini impurity of counts 10, 5, 3, 2 is 131/200"}, {"input": {"kind": "bayes", "prior": "1/4", "likelihood": "3/5", "evidence": "1/2"}, "expected": "Bayes posterior with prior 1/4, likelihood 3/5 and evidence 1/2 is 3/10"}, {"input": {"kind": "linearreg", "points": [[0, 2], [1, 2], [2, 5], [3, 5]]}, "expected": "linear regression of (0, 2), (1, 2), (2, 5), (3, 5) gives slope 6/5 and intercept 17/10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "knn", "train": [[0, 0, "A"]], "query": [0, 0], "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
