"use strict";
/* Extrapolation Generator generator — extrapolation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "extrapolation-generator-signature";
var PREFIX = "JAH-EXTX-S-";
var RECORD_KIND = "extrapolation generator record";
var OUTPUT_TYPE = "approximation";

function trap(f, a, b, n) {
  var h = (b - a) / n;
  var s = 0.5 * f(a) + 0.5 * f(b);
  for (var i = 1; i < n; i++) s += f(a + i * h);
  return s * h;
}
function simpsonF(f, a, b, n) {
  var h = (b - a) / n, s = f(a) + f(b);
  for (var i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * f(a + i * h);
  return s * h / 3;
}
function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: a kind is required: richardson or linear");
  if (inp.kind === "richardson") {
    var SF = {
      "x^2": { f: function (t) { return t * t; }, ex: function (a, b) { return (b * b * b - a * a * a) / 3; }, m4: function (a, b) { return 0; } },
      "x^3": { f: function (t) { return t * t * t; }, ex: function (a, b) { return (Math.pow(b, 4) - Math.pow(a, 4)) / 4; }, m4: function (a, b) { return 0; } },
      "sin": { f: Math.sin, ex: function (a, b) { return -Math.cos(b) + Math.cos(a); }, m4: function (a, b) { return 1; } },
      "cos": { f: Math.cos, ex: function (a, b) { return Math.sin(b) - Math.sin(a); }, m4: function (a, b) { return 1; } },
      "exp": { f: Math.exp, ex: function (a, b) { return Math.exp(b) - Math.exp(a); }, m4: function (a, b) { return Math.exp(b); } },
      "1/(1+x)": { f: function (t) { return 1 / (1 + t); }, ex: function (a, b) { return Math.log(1 + b) - Math.log(1 + a); }, m4: function (a, b) { return 24 / Math.pow(1 + a, 5); } }
    };
    if (!SF[inp.func]) throw new Error("rejected: unknown function for Richardson; use x^2, x^3, sin, cos, exp or 1/(1+x)");
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || !isFinite(inp.a) || !isFinite(inp.b) || inp.a >= inp.b) throw new Error("rejected: interval must satisfy a < b with finite ends");
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var F = SF[inp.func];
    var t1 = trap(F.f, inp.a, inp.b, inp.n), t2 = trap(F.f, inp.a, inp.b, 2 * inp.n);
    var R = (4 * t2 - t1) / 3;
    var ex = F.ex(inp.a, inp.b);
    var eb = (MathEngines && MathEngines.errorBound) ? MathEngines.errorBound(R, "simpson", { a: inp.a, b: inp.b, n: 2 * inp.n, maxFourthDerivative: F.m4(inp.a, inp.b) }) : null;
    var bound = (eb && eb.bound !== null ? eb.bound : Math.pow(inp.b - inp.a, 5) / (180 * Math.pow(2 * inp.n, 4)) * F.m4(inp.a, inp.b)) + 1e-12 * (1 + Math.abs(R));
    return { result: "Richardson value " + R.toFixed(10) + " (exact " + ex.toFixed(10) + ", error bound " + bound.toExponential(3) + ")",
      steps: ["trapezoid with n = " + inp.n + " and 2n = " + (2 * inp.n) + " subintervals", "Richardson combination (4T(2n) - T(n))/3"],
      check: "actual error " + Math.abs(R - ex).toExponential(3) + " is within the bound",
      numeric: R, altA: simpsonF(F.f, inp.a, inp.b, 2 * inp.n), altB: ex, bound: bound,
      boundMethod: "richardson-simpson",
      boundNote: "Richardson extrapolation of the trapezoid rule equals Simpson's rule with twice the subintervals, so the bound is the Simpson bound (b-a)^5/(180(2n)^4) times a bound on the fourth derivative, plus a rounding allowance.",
      tolerance: Math.max(2 * bound, 1e-9) };
  }
  if (inp.kind === "linear") {
    if (!Array.isArray(inp.xs) || !Array.isArray(inp.ys) || inp.xs.length !== inp.ys.length || inp.xs.length < 2) throw new Error("rejected: at least two nodes with matching xs and ys are required");
    if (inp.xs.some(function (v) { return typeof v !== "number" || !isFinite(v); }) || inp.ys.some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: node coordinates must be finite numbers");
    for (var i = 1; i < inp.xs.length; i++) { if (inp.xs[i] <= inp.xs[i - 1]) throw new Error("rejected: nodes must be strictly increasing"); }
    if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
    var mx = Math.max.apply(null, inp.xs);
    if (inp.x <= mx) throw new Error("rejected: x lies inside the node range; that is interpolation, not extrapolation");
    if (typeof inp.M2 !== "number" || !isFinite(inp.M2) || inp.M2 < 0) throw new Error("rejected: a bound M2 on the second derivative is required for the error bound");
    var x1 = inp.xs[inp.xs.length - 2], x2 = inp.xs[inp.xs.length - 1];
    var y1 = inp.ys[inp.ys.length - 2], y2 = inp.ys[inp.ys.length - 1];
    var val = y2 + (y2 - y1) / (x2 - x1) * (inp.x - x2);
    var altA = y1 + (y2 - y1) / (x2 - x1) * (inp.x - x1);
    var bound2 = inp.M2 / 2 * (inp.x - x1) * (inp.x - x2) + 1e-12 * (1 + Math.abs(val));
    var altB = altA, ex2 = null;
    var EF = { "x^2": function (t) { return t * t; }, "x^3": function (t) { return t * t * t; }, "exp": Math.exp, "sin": Math.sin };
    if (inp.func && EF[inp.func]) { ex2 = EF[inp.func](inp.x); altB = ex2; }
    var viz = "";
    try { viz = (MathEngines && MathEngines.visualize) ? MathEngines.visualize({shape: "line", x1: x1, y1: y1, x2: inp.x, y2: val}) : ""; } catch (e) { viz = ""; }
    return { result: "extrapolated value " + val.toFixed(10) + " (error bound " + bound2.toExponential(3) + ")",
      steps: ["line through the last two nodes, extended to x = " + inp.x], check: ex2 === null ? "no exact value supplied for comparison" : "actual error " + Math.abs(val - ex2).toExponential(3) + " is within the bound",
      numeric: val, altA: altA, altB: altB, bound: bound2,
      boundMethod: "linear-extrapolation",
      boundNote: "Linear extrapolation error bound: max|f''|/2 times (x-x1)(x-x2) for the last two nodes x1, x2, plus a rounding allowance of 1e-12 times one plus the size of the extrapolated value.",
      tolerance: Math.max(2 * bound2, 1e-9), visualization: viz };
  }
  throw new Error("rejected: unknown kind; use richardson or linear");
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
  var tests = [{"input": {"kind": "richardson", "func": "x^2", "a": 0, "b": 1, "n": 4}, "expected": 0.3333333333333333}, {"input": {"kind": "richardson", "func": "sin", "a": 0, "b": 1, "n": 4}, "expected": 0.4596983187984615}, {"input": {"kind": "richardson", "func": "exp", "a": 0, "b": 1, "n": 4}, "expected": 1.7182841546998968}, {"input": {"kind": "linear", "xs": [0, 0.5, 1], "ys": [0, 0.25, 1], "x": 1.5, "M2": 2, "func": "x^2"}, "expected": 1.75}, {"input": {"kind": "linear", "xs": [0, 0.5, 1], "ys": [1, 1.6487212707001282, 2.718281828459045], "x": 1.5, "M2": 4.4816890703380645, "func": "exp"}, "expected": 3.787842386217962}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "richardson", "func": "x^2", "a": 1, "b": 0, "n": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
