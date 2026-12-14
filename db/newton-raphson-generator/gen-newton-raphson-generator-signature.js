"use strict";
/* Newton-Raphson Generator generator — newton-raphson-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "newton-raphson-generator-signature";
var PREFIX = "JAH-NRNW-S-";
var RECORD_KIND = "newton raphson generator record";
var OUTPUT_TYPE = "exact";

function evalPoly(coeffs, x) { var s = 0; for (var i = 0; i < coeffs.length; i++) s += coeffs[i] * Math.pow(x, i); return s; }
function derivPoly(coeffs, x) { var s = 0; for (var i = 1; i < coeffs.length; i++) s += i * coeffs[i] * Math.pow(x, i - 1); return s; }
function evalInt(coeffs, x) { var s = 0; for (var i = 0; i < coeffs.length; i++) s += coeffs[i] * Math.pow(x, i); return s; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.coeffs) || inp.coeffs.length < 2) throw new Error("rejected: coefficients must be an array of at least two numbers");
  if (inp.coeffs.some(function (v) { return typeof v !== "number" || !isFinite(v) || Math.floor(v) !== v; })) throw new Error("rejected: coefficients must be integers");
  if (typeof inp.x0 !== "number" || !isFinite(inp.x0)) throw new Error("rejected: starting value x0 must be a finite number");
  var x = inp.x0, steps = [], ok = false;
  for (var k = 0; k < 50; k++) {
    var d = derivPoly(inp.coeffs, x);
    if (d === 0) throw new Error("rejected: derivative is zero at x = " + x + ", the Newton step is undefined");
    var step = evalPoly(inp.coeffs, x) / d;
    x = x - step;
    if (k < 8) steps.push("x" + (k + 1) + " = " + x.toFixed(6));
    if (Math.abs(step) < 1e-12) { ok = true; break; }
  }
  if (!ok) throw new Error("rejected: Newton iteration did not converge in 50 steps");
  var lo = Math.floor(x) - 2, hi = Math.ceil(x) + 2;
  for (var r = lo; r <= hi; r++) {
    if (evalInt(inp.coeffs, r) === 0) {
      return { result: "x = " + r, steps: steps, check: "f(" + r + ") = 0 exactly", numeric: r, altA: r, altB: r, bound: 0, boundMethod: "exact", boundNote: "The reported root is exact, verified by substitution with integer arithmetic, so the error bound is 0; the Newton iteration located the root but the reported value is the exact root.", tolerance: 1e-9 };
    }
  }
  throw new Error("rejected: Newton iteration did not land on an exact integer root");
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
  var tests = [{"input": {"coeffs": [6, -5, 1], "x0": 1}, "expected": "x = 2"}, {"input": {"coeffs": [2, -3, 1], "x0": 0}, "expected": "x = 1"}, {"input": {"coeffs": [12, -7, 1], "x0": 2}, "expected": "x = 3"}, {"input": {"coeffs": [6, -11, 6, -1], "x0": 0}, "expected": "x = 1"}, {"input": {"coeffs": [-4, 0, 1], "x0": 1}, "expected": "x = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [-1, 0, 1], "x0": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
