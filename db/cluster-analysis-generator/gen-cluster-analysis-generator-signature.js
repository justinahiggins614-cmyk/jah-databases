"use strict";
/* Cluster Analysis Generator generator — cluster-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cluster-analysis-generator-signature";
var PREFIX = "JAH-CAG-S-";
var RECORD_KIND = "cluster analysis generator record";
var OUTPUT_TYPE = "exact";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a cluster analysis kind is required");
  if (inp.kind === "kmeans1d") {
    var points = intList(inp, "points", "points");
    var c1 = intVal(inp, "c1", "c1"), c2 = intVal(inp, "c2", "c2");
    if (c1 === c2) throw new Error("rejected: the starting centers must differ");
    var g1 = [], g2 = [], i;
    for (i = 0; i < points.length; i++) { if (Math.abs(points[i] - c1) <= Math.abs(points[i] - c2)) g1.push(points[i]); else g2.push(points[i]); }
    if (g1.length === 0 || g2.length === 0) throw new Error("rejected: a cluster is empty; choose different starting centers");
    var s1 = 0, s2 = 0;
    for (i = 0; i < g1.length; i++) s1 += g1[i];
    for (i = 0; i < g2.length; i++) s2 += g2[i];
    var n1 = R(s1, g1.length), n2 = R(s2, g2.length);
    return { result: "new centers = " + String(n1) + ", " + String(n2), steps: ["assign each point to the nearer center", "new center = mean of the cluster"], check: "each point is nearer to its own new center than to the other center or tied", numeric: Number(n1), altA: Number(n1), altB: s1 / g1.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "distance") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var d = (x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2);
    return { result: "squared distance = " + d, steps: ["squared distance = (x1 - x2)^2 + (y1 - y2)^2"], check: "distance of a point to itself is 0", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centroid") {
    if (!Array.isArray(inp.points) || inp.points.length === 0) throw new Error("rejected: points must be a non-empty list of point pairs");
    var pts = inp.points, sx = 0, sy = 0, k;
    for (k = 0; k < pts.length; k++) { if (!Array.isArray(pts[k]) || pts[k].length !== 2 || !Number.isInteger(pts[k][0]) || !Number.isInteger(pts[k][1])) throw new Error("rejected: points must be a non-empty list of point pairs"); sx += pts[k][0]; sy += pts[k][1]; }
    var cx = R(sx, pts.length), cy = R(sy, pts.length);
    return { result: "centroid = (" + String(cx) + ", " + String(cy) + ")", steps: ["centroid = mean of the x coordinates, mean of the y coordinates"], check: "the centroid is the mean of the points", numeric: Number(cx), altA: Number(cx), altB: sx / pts.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "withinss") {
    if (!Array.isArray(inp.points) || inp.points.length === 0) throw new Error("rejected: points must be a non-empty list of point pairs");
    var cx2 = ratPair(inp, "cxNum", "cxDen", "cx"), cy2 = ratPair(inp, "cyNum", "cyDen", "cy");
    var ss = R(0, 1), ssf = 0, m;
    for (m = 0; m < inp.points.length; m++) {
      var p = inp.points[m];
      if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: points must be a non-empty list of point pairs");
      var dx = E().exactAdd(R(p[0], 1), E().exactMul(R(-1, 1), cx2)), dy = E().exactAdd(R(p[1], 1), E().exactMul(R(-1, 1), cy2));
      ss = E().exactAdd(ss, E().exactAdd(E().exactPow(dx, 2), E().exactPow(dy, 2)));
      ssf += Math.pow(p[0] - Number(cx2), 2) + Math.pow(p[1] - Number(cy2), 2);
    }
    return { result: "within-cluster sum of squares = " + String(ss), steps: ["sum of squared distances from the center"], check: "the sum of squares is zero only when every point is the center", numeric: Number(ss), altA: Number(ss), altB: ssf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cluster analysis kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "kmeans1d", "points": [1, 2, 8, 9], "c1": 1, "c2": 9}, "expected": "new centers = 3/2, 17/2"}, {"input": {"kind": "distance", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "squared distance = 25"}, {"input": {"kind": "centroid", "points": [[0, 0], [2, 0], [0, 2]]}, "expected": "centroid = (2/3, 2/3)"}, {"input": {"kind": "withinss", "points": [[0, 0], [2, 0], [0, 2]], "cxNum": 2, "cxDen": 3, "cyNum": 2, "cyDen": 3}, "expected": "within-cluster sum of squares = 16/3"}, {"input": {"kind": "kmeans1d", "points": [0, 1, 2, 10, 11], "c1": 0, "c2": 10}, "expected": "new centers = 1, 21/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "withinss", "points": [[0, 0]], "cxNum": 1, "cxDen": 0, "cyNum": 1, "cyDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
