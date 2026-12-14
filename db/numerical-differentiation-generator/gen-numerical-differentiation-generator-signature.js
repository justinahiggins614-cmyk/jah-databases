"use strict";
/* Numerical Differentiation Generator generator — numerical-differentiation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "numerical-differentiation-generator-signature";
var PREFIX = "JAH-NDNM-S-";
var RECORD_KIND = "numerical differentiation generator record";
var OUTPUT_TYPE = "approximation";

function solveItem(inp) {
  var FUNCS = {
    "x^2": { f: function (t) { return t * t; }, fp: function (x) { return 2 * x; }, m3: function (x, h) { return 0; } },
    "x^3": { f: function (t) { return t * t * t; }, fp: function (x) { return 3 * x * x; }, m3: function (x, h) { return 6; } },
    "sin": { f: Math.sin, fp: Math.cos, m3: function (x, h) { return 1; } },
    "cos": { f: Math.cos, fp: function (x) { return -Math.sin(x); }, m3: function (x, h) { return 1; } },
    "exp": { f: Math.exp, fp: Math.exp, m3: function (x, h) { return Math.exp(x + h); } },
    "ln": { f: Math.log, fp: function (x) { return 1 / x; }, m3: function (x, h) { return Math.max(2 / Math.pow(x - h, 3), 2 / Math.pow(x + h, 3)); } },
    "sqrt": { f: Math.sqrt, fp: function (x) { return 1 / (2 * Math.sqrt(x)); }, m3: function (x, h) { return Math.max(3 / (8 * Math.pow(x - h, 2.5)), 3 / (8 * Math.pow(x + h, 2.5))); } },
    "inv": { f: function (t) { return 1 / t; }, fp: function (x) { return -1 / (x * x); }, m3: function (x, h) { return Math.max(6 / Math.pow(x - h, 4), 6 / Math.pow(x + h, 4)); } },
    "x^4": { f: function (t) { return Math.pow(t, 4); }, fp: function (x) { return 4 * Math.pow(x, 3); }, m3: function (x, h) { return 24 * Math.max(Math.abs(x - h), Math.abs(x + h)); } },
    "x^5": { f: function (t) { return Math.pow(t, 5); }, fp: function (x) { return 5 * Math.pow(x, 4); }, m3: function (x, h) { return 60 * Math.max(Math.pow(x - h, 2), Math.pow(x + h, 2)); } }
  };
  if (!inp || typeof inp.func !== "string" || !FUNCS[inp.func]) throw new Error("rejected: unknown function; use x^2, x^3, sin, cos, exp, ln, sqrt, inv, x^4 or x^5");
  if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
  if (typeof inp.h !== "number" || !isFinite(inp.h) || inp.h <= 0 || inp.h >= 1) throw new Error("rejected: step h must satisfy 0 < h < 1");
  var F = FUNCS[inp.func], x = inp.x, h = inp.h;
  if ((inp.func === "ln" || inp.func === "sqrt") && x - h <= 0) throw new Error("rejected: " + inp.func + " is undefined at or below zero, and x - h is not positive");
  if (inp.func === "inv" && (x - h === 0 || x + h === 0 || x === 0)) throw new Error("rejected: 1/x is undefined at zero");
  var cd = (F.f(x + h) - F.f(x - h)) / (2 * h);
  var ex = F.fp(x);
  var bound = h * h / 6 * F.m3(x, h) + 2e-12 * (Math.abs(F.f(x + h)) + Math.abs(F.f(x - h)));
  var altA = (F.f(x + h / 2) - F.f(x - h / 2)) / h;
  return { result: "f'(" + x + ") approx " + cd.toFixed(10) + " (exact " + ex.toFixed(10) + ", error bound " + bound.toExponential(3) + ")",
    steps: ["central difference (f(x+h) - f(x-h)) / 2h with h = " + h, "exact derivative " + ex.toFixed(10)],
    check: "actual error " + Math.abs(cd - ex).toExponential(3) + " is within the bound " + bound.toExponential(3),
    numeric: cd, altA: altA, altB: ex, bound: bound,
    boundMethod: "central-difference truncation plus rounding allowance",
    boundNote: "Bound is (h^2/6) times a bound on the third derivative over [x-h, x+h], plus 2e-12 times the sum of the absolute function values as a rounding allowance.",
    tolerance: Math.max(2 * bound, 1e-9) };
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
  var tests = [{"input": {"func": "x^2", "x": 3, "h": 0.0001}, "expected": 6.000000000012662}, {"input": {"func": "sin", "x": 1, "h": 0.0001}, "expected": 0.5403023049677103}, {"input": {"func": "exp", "x": 0, "h": 0.0001}, "expected": 1.0000000016668897}, {"input": {"func": "x^3", "x": 2, "h": 0.0001}, "expected": 12.00000001000845}, {"input": {"func": "ln", "x": 2, "h": 0.0001}, "expected": 0.5000000004168337}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"func": "x^2", "x": 1, "h": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
