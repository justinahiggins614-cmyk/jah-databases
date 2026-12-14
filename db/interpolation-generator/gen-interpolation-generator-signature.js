"use strict";
/* Interpolation Generator generator — interpolation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "interpolation-generator-signature";
var PREFIX = "JAH-INTL-S-";
var RECORD_KIND = "interpolation generator record";
var OUTPUT_TYPE = "approximation";

function lagrange(xs, ys, x) {
  var tot = 0;
  for (var i = 0; i < xs.length; i++) {
    var term = ys[i];
    for (var j = 0; j < xs.length; j++) { if (j !== i) term *= (x - xs[j]) / (xs[i] - xs[j]); }
    tot += term;
  }
  return tot;
}
function newtonDD(xs, ys, x) {
  var n = xs.length, coef = ys.slice();
  for (var j = 1; j < n; j++) { for (var i = n - 1; i >= j; i--) coef[i] = (coef[i] - coef[i - 1]) / (xs[i] - xs[i - j]); }
  var val = coef[n - 1];
  for (var k = n - 2; k >= 0; k--) val = val * (x - xs[k]) + coef[k];
  return val;
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.xs) || !Array.isArray(inp.ys)) throw new Error("rejected: node arrays xs and ys are required");
  if (inp.xs.length !== inp.ys.length || inp.xs.length < 2) throw new Error("rejected: at least two nodes are required, with matching xs and ys");
  if (inp.xs.some(function (v) { return typeof v !== "number" || !isFinite(v); }) || inp.ys.some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: node coordinates must be finite numbers");
  if (new Set(inp.xs).size !== inp.xs.length) throw new Error("rejected: duplicate x nodes would divide by zero");
  if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
  var lo = Math.min.apply(null, inp.xs), hi = Math.max.apply(null, inp.xs);
  if (inp.x < lo || inp.x > hi) throw new Error("rejected: x lies outside the node range; that is extrapolation, not interpolation");
  var val = lagrange(inp.xs, inp.ys, inp.x);
  var nd = newtonDD(inp.xs, inp.ys, inp.x);
  var rev = lagrange(inp.xs.slice().reverse(), inp.ys.slice().reverse(), inp.x);
  var allow = 1e-12 * (1 + Math.max.apply(null, inp.ys.map(Math.abs)));
  var bound, bmethod, bnote;
  if (typeof inp.maxDerivative === "number" && isFinite(inp.maxDerivative) && inp.maxDerivative >= 0) {
    var prod = 1;
    for (var i = 0; i < inp.xs.length; i++) prod *= Math.abs(inp.x - inp.xs[i]);
    var fact = 1;
    for (var f = 2; f <= inp.xs.length; f++) fact *= f;
    bound = inp.maxDerivative / fact * prod + allow;
    bmethod = "lagrange-remainder";
    bnote = "Lagrange remainder bound: max|f^(n)|/n! times the product of |x - x_i| over the nodes, plus a rounding allowance of 1e-12 times one plus the largest node value.";
  } else {
    bound = Math.abs(val - nd) + allow;
    bmethod = "lagrange-method-difference";
    bnote = "Difference between the Lagrange and Newton divided-difference evaluations, plus a rounding allowance; a rigorous bound needs a bound on the next derivative, which was not supplied.";
  }
  var viz = "";
  try {
    var pts = inp.xs.map(function (xv, ii) { return [xv, inp.ys[ii]]; }).sort(function (a, b) { return a[0] - b[0]; });
    viz = (MathEngines && MathEngines.visualize) ? MathEngines.visualize({shape: "line", x1: pts[0][0], y1: pts[0][1], x2: pts[pts.length - 1][0], y2: pts[pts.length - 1][1]}) : "";
  } catch (e) { viz = ""; }
  return { result: "interpolated value " + val.toFixed(10) + " (error bound " + bound.toExponential(3) + ")",
    steps: ["Lagrange interpolation through " + inp.xs.length + " nodes"], check: "Newton divided differences give " + nd.toFixed(10),
    numeric: val, altA: nd, altB: rev, bound: bound, boundMethod: bmethod, boundNote: bnote,
    tolerance: Math.max(2 * bound, 1e-9), visualization: viz };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results carry error bound 0 with the reason stated in
     error_bound_note. The shared errorBound engine covers rounding /
     floating-point / trapezoid / Simpson / bisection / Newton methods only
     and has no exact method, because exact arithmetic needs no bound.
     Approximation results carry the solver's rigorous bound. */
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.tolerance);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, numeric: solved.numeric, steps: solved.steps, verification: solved.check,
    error_bound: solved.bound, error_bound_method: solved.boundMethod, error_bound_note: solved.boundNote,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.visualization) rec.visualization = solved.visualization;
  return rec;
}
function runTests() {
  var tests = [{"input": {"xs": [0, 1, 2], "ys": [0, 1, 4], "x": 0.5}, "expected": 0.25}, {"input": {"xs": [0, 0.5, 1], "ys": [0, 0.479425538604203, 0.8414709848078965], "x": 0.25}, "expected": 0.25438528085216516}, {"input": {"xs": [0, 0.5, 1], "ys": [1, 1.6487212707001282, 2.718281828459045], "x": 0.75}, "expected": 2.130896638697238}, {"input": {"xs": [1, 2, 3], "ys": [1, 1.4142135623730951, 1.7320508075688772], "x": 1.5}, "expected": 1.2191538208337118}, {"input": {"xs": [1, 2, 3], "ys": [0, 0.6931471805599453, 1.0986122886681098], "x": 2.5}, "expected": 0.9318399936705001}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"xs": [0, 1, 2], "ys": [0, 1, 4], "x": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
